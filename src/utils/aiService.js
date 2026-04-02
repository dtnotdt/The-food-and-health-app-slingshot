// ========================================
// NOURIQ — Centralized AI Service
// Single source of truth for all Claude API calls
// ========================================

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const DEFAULT_MODEL = 'claude-3-5-sonnet-20241022';

/**
 * Get the API key from environment or localStorage fallback
 */
function getApiKey() {
  // Priority: env var → localStorage
  const envKey = import.meta.env.VITE_CLAUDE_API_KEY;
  if (envKey) return envKey;
  return localStorage.getItem('nouriq_claude_key') || '';
}

export async function callClaude({ systemPrompt, messages, maxTokens = 1000, model = DEFAULT_MODEL }) {
  // If running locally dev, you might still want to pass local fallback, but API handles env directly
  const localFallbackKey = localStorage.getItem('nouriq_claude_key') || '';
  
  // Hit our own backend API proxy instead of direct to Anthropic 
  // (which solves the dangerous-direct-browser-access warning and secures the key)
  const proxyUrl = import.meta.env.MODE === 'development' 
    ? 'http://localhost:8080/api/claude' // Assuming server.js runs on 8080 locally
    : '/api/claude';

  const response = await fetch(proxyUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(localFallbackKey ? { 'x-fallback-api-key': localFallbackKey } : {})
    },
    body: JSON.stringify({
      model,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: messages.map(m => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      })),
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Unknown Network Error' }));
    throw new Error(errorData.error || `Proxy error ${response.status}`);
  }

  const data = await response.json();
  return data.content?.[0]?.text || '';
}

/**
 * Parse JSON from Claude response (handles markdown code blocks)
 */
export function parseJsonResponse(text) {
  // Try direct parse first
  try { return JSON.parse(text); } catch {}
  // Try extracting from markdown code blocks
  const codeMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeMatch) {
    try { return JSON.parse(codeMatch[1].trim()); } catch {}
  }
  // Try finding JSON object
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try { return JSON.parse(jsonMatch[0]); } catch {}
  }
  return null;
}

/**
 * Generate a variation seed to force diversity in recommendations
 */
export function getVariationSeed() {
  const now = new Date();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const seasons = ['Winter', 'Spring', 'Summer', 'Monsoon'];
  const month = now.getMonth();
  const season = month <= 1 || month === 11 ? seasons[0] : month <= 4 ? seasons[1] : month <= 7 ? seasons[2] : seasons[3];
  
  return {
    dayOfWeek: dayNames[now.getDay()],
    season,
    timeSlot: now.getHours() < 6 ? 'early_morning' : now.getHours() < 10 ? 'morning' : now.getHours() < 14 ? 'midday' : now.getHours() < 17 ? 'afternoon' : now.getHours() < 20 ? 'evening' : 'night',
    randomSeed: Math.floor(Math.random() * 10000),
    timestamp: now.toISOString(),
  };
}

/**
 * Calculate BMR using Mifflin-St Jeor equation
 */
export function calculateBMR(profile) {
  const weight = profile.weight || 60;
  const height = profile.height || 165;
  const age = profile.age || 25;
  const gender = profile.gender || 'female';

  if (gender === 'male') {
    return Math.round(10 * weight + 6.25 * height - 5 * age + 5);
  }
  return Math.round(10 * weight + 6.25 * height - 5 * age - 161);
}

/**
 * Calculate TDEE (Total Daily Energy Expenditure)
 */
export function calculateTDEE(profile) {
  const bmr = calculateBMR(profile);
  const multipliers = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
  };
  const activity = profile.activity || 'moderately_active';
  return Math.round(bmr * (multipliers[activity] || 1.55));
}

/**
 * Get daily calorie target based on goal
 */
export function getDailyCalorieTarget(profile) {
  const tdee = calculateTDEE(profile);
  const goal = profile.primaryGoal || 'eat_nutritional';
  
  switch (goal) {
    case 'weight_loss': return Math.round(tdee - 400); // ~400 cal deficit
    case 'weight_gain': return Math.round(tdee + 350); // ~350 cal surplus
    default: return tdee; // maintenance
  }
}

/**
 * Get daily protein target
 */
export function getDailyProteinTarget(profile) {
  const weight = profile.weight || 60;
  const goal = profile.primaryGoal || 'eat_nutritional';
  
  switch (goal) {
    case 'weight_loss': return Math.round(weight * 1.6); // higher protein for satiety
    case 'weight_gain': return Math.round(weight * 1.8); // muscle building
    default: return Math.round(weight * 1.2); // general health
  }
}

/**
 * Derive primary goal mode from profile goals array
 */
export function derivePrimaryGoal(profile) {
  if (profile.primaryGoal) return profile.primaryGoal;
  const goals = profile.goals || [];
  if (goals.some(g => ['Weight Loss', 'Reduce Sugar', 'Reduce Junk Food', 'Reduce Bloating'].includes(g))) return 'weight_loss';
  if (goals.some(g => ['Weight Gain', 'Muscle Gain', 'Increase Protein'].includes(g))) return 'weight_gain';
  return 'eat_nutritional';
}
