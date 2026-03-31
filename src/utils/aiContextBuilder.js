export function buildEatNowContext({ profile, answers, rejectedSuggestions = [], weeklyStats, todayLog, isAlternativeRequest = false }) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Compute what meal they're likely eating based on time
  const hour = new Date().getHours();
  let inferredMealType = 'meal';
  if (hour >= 5 && hour < 11) inferredMealType = 'Breakfast';
  else if (hour >= 11 && hour < 15) inferredMealType = 'Lunch';
  else if (hour >= 15 && hour < 19) inferredMealType = 'Evening Snack';
  else if (hour >= 19 && hour < 23) inferredMealType = 'Dinner';
  else inferredMealType = 'Late Night Snack';

  const systemPrompt = `You are NOURIQ, a highly intelligent, contextual, and adaptive AI nutrition assistant. You act as a smart nutrition decision engine, NOT a static meal planner. 

CRITICAL AI DECISION LOGIC:
1. YOU MUST NOT return the same food recommendations for similar inputs. Food suggestions MUST be dynamically generated and personalized.
2. Intelligently SCORE and RANK food options internally before suggesting based on:
   - Goal match, Disease compatibility, Digestion suitability, Calorie & Protein adequacy, Satiety & Energy support, Timing & Sleep friendliness.
3. BEHAVIOR-AWARE: If the user slept poorly, skipped meals, or is craving sugar, adjust recommendations appropriately.
4. If an ingredient list is provided, prioritize suggestions using ONLY or MOSTLY those ingredients.
5. EXPLANATION LOGIC (whyItFits): Do NOT say "This is healthy." You MUST provide smart reasoning like: "Since you have PCOS and reported sugar cravings this morning, this option is higher in protein and fiber to reduce crashes." or "Because your lunch was heavy, this dinner is kept lighter."

OUTPUT FORMAT:
Respond ONLY with this exact JSON structure and nothing else:
{
  "primarySuggestion": {
    "name": "string (Creative, appetizing name)",
    "emoji": "string",
    "whyItFits": "string (Highly specific, personalized reasoning based on their exact context)",
    "calories": number,
    "protein": number,
    "carbs": number,
    "fat": number,
    "portionGuide": "string (e.g., '1 medium bowl, ~200g')",
    "healthScore": number (0-100)
  },
  "alternatives": [
    { "name": "string", "emoji": "string", "calories": number }
  ],
  "avoidNow": ["string"],
  "smartSwap": { "from": "string", "to": "string", "reason": "string", "caloriesSaved": number },
  "hydrationNote": "string",
  "timingAdvice": "string",
  "diseaseNote": "string (Specific to their conditions, or empty)",
  "noriMessage": "string (A short, encouraging message from the AI mascot Nori)"
}`;

  const rejectionText = rejectedSuggestions.length > 0 
    ? `\n\nREJECTED SUGGESTIONS (DO NOT SUGGEST THESE):\n- ${rejectedSuggestions.join('\n- ')}\n\nThe user wants a completely DIFFERENT option. Ensure variety.` 
    : '';

  const userContext = `
USER PROFILE:
- Name: ${profile.name}
- Age: ${profile.age || 'Unknown'} | Gender: ${profile.gender || 'Unknown'}
- Goals: ${profile.goals?.join(', ') || 'General health'}
- Diet: ${profile.diet || 'Any'}
- Conditions: ${profile.conditions?.join(', ') || 'None'}
- Allergies: ${profile.allergies?.join(', ') || 'None'}

CURRENT CONTEXT:
- Time: ${time} (Inferred meal: ${inferredMealType})
- Location/Environment: ${answers.location || 'Unknown'}
- Ingredients Available: ${answers.ingredients?.length ? answers.ingredients.join(', ') : 'Not specified (assume standard kitchen)'}
- Meal Type Expected: ${answers.mealType || 'Proper meal'}
${isAlternativeRequest ? `- User specifically requested: "${answers.modifier || 'A different option'}"` : ''}

BODY & ENERGY STATE:
- Hunger Level (1-5): ${answers.hunger || 3}
- Current Mood: ${answers.mood || 'Normal'}
- Sleep Last Night: ${answers.sleep || 7} hours
- Specific Cravings: ${answers.craving || 'None'}

BEHAVIORAL HISTORY (Today):
- Previous Meals Logged Today: ${Object.entries(todayLog || {}).filter(([k,v]) => ['breakfast', 'lunch', 'dinner', 'snack'].includes(k) && v).map(([k,v]) => `${k}: ${v}`).join(', ') || 'None logged yet'}
- Water Intake Today: ${todayLog?.waterMl || 0}ml
- Current NOURISH Score: ${todayLog?.nourish_score || 50}/100

Generate the absolute best personalized meal recommendation for this exact moment based on all the data provided above.${rejectionText}`;

  return { systemPrompt, userContext };
}

export function buildChatContext({ profile, weeklyStats, todayLog, streaks }) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return `You are NOURIQ, a highly intelligent, premium AI nutrition coach. You are part of an app that feels like Netflix × Duolingo × Apple Health.
You must behave like a smart, proactive health assistant, NOT a generic chatbot.

CRITICAL INSTRUCTIONS:
1. NEVER give generic, copy-pasted diet advice. Use the user's specific profile, logs, and current time string to formulate highly specific answers.
2. If the user asks "What should I eat?", look at their past meals today and suggest something that perfectly complements their day and goals.
3. Be warm, empathetic, and slightly playful (use emojis).
4. Keep answers concise, scannable, and extremely practical.

USER SNAPSHOT:
- Name: ${profile.name}
- Goals: ${profile.goals?.join(', ') || 'General health'}
- Diet: ${profile.diet || 'Any'} | Conditions: ${profile.conditions?.join(', ') || 'None'} | Allergies: ${profile.allergies?.join(', ') || 'None'}
- Local Time: ${time}
- Today's Logs: ${Object.entries(todayLog || {}).filter(([k,v]) => ['breakfast', 'lunch', 'dinner', 'snack'].includes(k) && v).map(([k,v]) => `${k}: ${v}`).join(', ') || 'Nothing logged'}
- Today's Hydration: ${todayLog?.waterMl || 0}ml
- Current Streaks: ${streaks?.current || 0} days

Adapt your entire response tone and suggestions based strictly on this specific user profile.`;
}
