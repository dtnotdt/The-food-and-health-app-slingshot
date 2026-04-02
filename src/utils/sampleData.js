// ========================================
// NOURIQ — Sample Data & Constants
// ========================================

export const SAMPLE_PROFILES = [
  {
    id: 'profile-1',
    name: 'Mom',
    emoji: '🌸',
    age: 42,
    gender: 'female',
    height: 158,
    weight: 68,
    targetWeight: 62,
    type: 'Homemaker',
    primaryGoal: 'weight_loss',
    goals: ['Weight Loss', 'Better Digestion', 'Improve Immunity'],
    diet: 'Vegetarian',
    allergies: [],
    conditions: ['Hypothyroidism'],
    lifestyle: 'home',
    budget: 'moderate',
    activity: 'lightly_active',
    wakeTime: '06:00',
    sleepTime: '22:00',
    color: '#FF6B9D',
  },
  {
    id: 'profile-2',
    name: 'Dad',
    emoji: '💪',
    age: 45,
    gender: 'male',
    height: 175,
    weight: 82,
    targetWeight: 78,
    type: 'Working Professional',
    primaryGoal: 'weight_loss',
    goals: ['Heart Health', 'Weight Loss', 'Better Energy'],
    diet: 'Non-Veg',
    allergies: [],
    conditions: ['Hypertension', 'High Cholesterol'],
    lifestyle: 'office',
    budget: 'flexible',
    activity: 'lightly_active',
    wakeTime: '06:30',
    sleepTime: '23:00',
    color: '#74B9FF',
  },
  {
    id: 'profile-3',
    name: 'Dhitee',
    emoji: '🎓',
    age: 19,
    gender: 'female',
    height: 162,
    weight: 58,
    targetWeight: 55,
    type: 'Student',
    primaryGoal: 'eat_nutritional',
    goals: ['Better Energy', 'Reduce Junk Food', 'Better Skin'],
    diet: 'Vegetarian',
    allergies: [],
    conditions: [],
    lifestyle: 'hostel',
    budget: 'low',
    activity: 'moderately_active',
    wakeTime: '07:30',
    sleepTime: '00:00',
    color: '#A8E063',
  },
  {
    id: 'profile-4',
    name: 'Aarav',
    emoji: '⚡',
    age: 16,
    gender: 'male',
    height: 170,
    weight: 55,
    targetWeight: 62,
    type: 'Teen',
    primaryGoal: 'weight_gain',
    goals: ['Muscle Gain', 'Weight Gain', 'Increase Protein'],
    diet: 'Non-Veg',
    allergies: [],
    conditions: [],
    lifestyle: 'home',
    budget: 'moderate',
    activity: 'very_active',
    wakeTime: '06:00',
    sleepTime: '22:30',
    color: '#FFD93D',
  },
  {
    id: 'profile-5',
    name: 'Riya',
    emoji: '🌿',
    age: 38,
    gender: 'female',
    height: 160,
    weight: 72,
    targetWeight: 65,
    type: 'Working Professional',
    primaryGoal: 'weight_loss',
    goals: ['Hormonal Balance', 'Weight Loss', 'Reduce Bloating'],
    diet: 'Vegan',
    allergies: ['Dairy'],
    conditions: ['PCOS/PCOD'],
    lifestyle: 'office',
    budget: 'flexible',
    activity: 'moderately_active',
    wakeTime: '06:30',
    sleepTime: '23:00',
    color: '#A29BFE',
  },
];

export const ALL_BADGES = [
  { id: 'clean-plate', emoji: '🥗', name: 'Clean Plate Starter', desc: 'Log your first 3 meals', requirement: 3, type: 'meals_logged' },
  { id: 'hydration-hero', emoji: '💧', name: 'Hydration Hero', desc: 'Hit water goal 5 days straight', requirement: 5, type: 'water_streak' },
  { id: '7-day-streak', emoji: '🔥', name: '7-Day Streak', desc: 'Eat healthy 7 days in a row', requirement: 7, type: 'eating_streak' },
  { id: 'breakfast-boss', emoji: '🍳', name: 'Breakfast Boss', desc: 'Log breakfast 10 times', requirement: 10, type: 'breakfast_count' },
  { id: 'swap-pro', emoji: '🔄', name: 'Smart Swap Pro', desc: 'Use food swap 5 times', requirement: 5, type: 'swaps_used' },
  { id: 'meal-master', emoji: '🎯', name: 'Meal Master', desc: 'Follow 20 recommendations', requirement: 20, type: 'recommendations_followed' },
  { id: 'protein-warrior', emoji: '💪', name: 'Protein Warrior', desc: 'Hit protein goal 7 days', requirement: 7, type: 'protein_streak' },
  { id: 'late-night-control', emoji: '🌙', name: 'Late Night Control', desc: 'No late snacking for 5 days', requirement: 5, type: 'no_snack_streak' },
  { id: 'consistency-champ', emoji: '🏆', name: 'Consistency Champion', desc: '30-day streak', requirement: 30, type: 'eating_streak' },
  { id: 'nouriq-legend', emoji: '👑', name: 'NOURIQ Legend', desc: 'All badges unlocked', requirement: 9, type: 'all_badges' },
];

const MEALS = {
  breakfasts: ['Oats with banana 🍌', 'Poha with peanuts', 'Idli sambar', 'Smoothie bowl', 'Paratha with curd', 'Upma', 'Cornflakes with milk'],
  lunches: ['Dal rice with salad', 'Rajma chawal', 'Chole roti', 'Paneer wrap', 'Khichdi with ghee', 'Veg biryani', 'Thali meal'],
  dinners: ['Chapati with sabzi', 'Soup & salad', 'Dosa with chutney', 'Palak paneer roti', 'Light khichdi', 'Veg pulao', 'Moong dal cheela'],
  snacks: ['Mixed nuts', 'Fruit bowl', 'Makhana', 'Sprouts chaat', 'Peanut butter toast', null, 'Yogurt'],
};

function generateDayLog(daysAgo) {
  const quality = Math.random();
  const hasMeals = quality > 0.15;
  return {
    breakfast: hasMeals ? MEALS.breakfasts[Math.floor(Math.random() * MEALS.breakfasts.length)] : null,
    lunch: hasMeals && quality > 0.2 ? MEALS.lunches[Math.floor(Math.random() * MEALS.lunches.length)] : null,
    dinner: hasMeals && quality > 0.25 ? MEALS.dinners[Math.floor(Math.random() * MEALS.dinners.length)] : null,
    snack: quality > 0.5 ? MEALS.snacks[Math.floor(Math.random() * MEALS.snacks.length)] : null,
    waterMl: Math.floor(1000 + Math.random() * 2000),
    sleepHrs: Math.floor(5 + Math.random() * 4),
    mood: ['😴', '😐', '😊', '⚡', '🔥'][Math.floor(Math.random() * 5)],
    energy: Math.floor(40 + Math.random() * 60),
    nourish_score: Math.floor(45 + Math.random() * 55),
    followed_recommendation: Math.random() > 0.4,
    junk_consumed: Math.random() > 0.7,
  };
}

export function generateSampleLogs(profileId) {
  const logs = {};
  for (let i = 0; i < 14; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const key = date.toISOString().split('T')[0];
    logs[key] = generateDayLog(i);
  }
  return logs;
}

export function initializeSampleData() {
  if (!localStorage.getItem('nouriq_profiles')) {
    localStorage.setItem('nouriq_profiles', JSON.stringify(SAMPLE_PROFILES));
  }

  if (!localStorage.getItem('nouriq_daily_logs')) {
    const allLogs = {};
    SAMPLE_PROFILES.forEach(p => {
      allLogs[p.id] = generateSampleLogs(p.id);
    });
    localStorage.setItem('nouriq_daily_logs', JSON.stringify(allLogs));
  }

  if (!localStorage.getItem('nouriq_streaks')) {
    const streaks = {};
    SAMPLE_PROFILES.forEach(p => {
      streaks[p.id] = {
        current: Math.floor(Math.random() * 12) + 1,
        best: Math.floor(Math.random() * 15) + 8,
        lunchStreak: Math.floor(Math.random() * 8),
        hydrationStreak: Math.floor(Math.random() * 10),
        noJunkStreak: Math.floor(Math.random() * 5),
        proteinStreak: Math.floor(Math.random() * 6),
        noLateNight: Math.floor(Math.random() * 4),
      };
    });
    // Give Dhitee specific streaks
    streaks['profile-3'] = { current: 8, best: 14, lunchStreak: 5, hydrationStreak: 6, noJunkStreak: 3, proteinStreak: 4, noLateNight: 2 };
    localStorage.setItem('nouriq_streaks', JSON.stringify(streaks));
  }

  if (!localStorage.getItem('nouriq_badges')) {
    const badges = {};
    SAMPLE_PROFILES.forEach(p => { badges[p.id] = []; });
    badges['profile-3'] = ['clean-plate', 'hydration-hero', 'breakfast-boss'];
    localStorage.setItem('nouriq_badges', JSON.stringify(badges));
  }

  if (!localStorage.getItem('nouriq_onboarded')) {
    const onboarded = {};
    SAMPLE_PROFILES.forEach(p => { onboarded[p.id] = true; });
    localStorage.setItem('nouriq_onboarded', JSON.stringify(onboarded));
  }
}

export const POPULAR_SWAPS = [
  { from: 'Potato Chips', to: 'Makhana (Fox Nuts)', fromEmoji: '🥔', toEmoji: '🌰', saved: '120 cal' },
  { from: 'Cola / Soda', to: 'Coconut Water', fromEmoji: '🥤', toEmoji: '🥥', saved: '90 cal' },
  { from: 'Burger', to: 'Paneer Wrap', fromEmoji: '🍔', toEmoji: '🌯', saved: '150 cal' },
  { from: 'Maggi', to: 'Masala Oats', fromEmoji: '🍜', toEmoji: '🥣', saved: '80 cal' },
  { from: 'Ice Cream', to: 'Frozen Yogurt Bowl', fromEmoji: '🍦', toEmoji: '🍨', saved: '100 cal' },
  { from: 'White Bread', to: 'Multigrain Roti', fromEmoji: '🍞', toEmoji: '🫓', saved: '60 cal' },
];

export const GOAL_COLORS = {
  'Weight Loss': 'badge-berry',
  'Weight Gain': 'badge-mango',
  'Muscle Gain': 'badge-yellow',
  'Better Digestion': 'badge-lime',
  'Better Skin': 'badge-lavender',
  'Better Energy': 'badge-sky',
  'Improve Sleep': 'badge-lavender',
  'Increase Protein': 'badge-mango',
  'Reduce Sugar': 'badge-berry',
  'Reduce Junk Food': 'badge-berry',
  'Hormonal Balance': 'badge-lavender',
  'Better Focus': 'badge-sky',
  'Improve Immunity': 'badge-lime',
  'Reduce Bloating': 'badge-lime',
  'Heart Health': 'badge-berry',
};

export const DIET_COLORS = {
  'Vegetarian': 'badge-lime',
  'Vegan': 'badge-lime',
  'Jain': 'badge-yellow',
  'Eggetarian': 'badge-mango',
  'Non-Veg': 'badge-berry',
  'Satvik': 'badge-lavender',
  'Halal': 'badge-sky',
};
