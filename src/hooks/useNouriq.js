// ========================================
// NOURIQ — Custom Hook: useNouriq
// ========================================

import { useState, useCallback, useEffect } from 'react';

const getJSON = (key, fallback = null) => {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch { return fallback; }
};

const setJSON = (key, val) => localStorage.setItem(key, JSON.stringify(val));

export function useNouriq() {
  const [profiles, setProfilesState] = useState(() => getJSON('nouriq_profiles', []));
  const [selectedId, setSelectedIdState] = useState(() => localStorage.getItem('nouriq_selected') || null);
  const [dailyLogs, setDailyLogsState] = useState(() => getJSON('nouriq_daily_logs', {}));
  const [streaks, setStreaksState] = useState(() => getJSON('nouriq_streaks', {}));
  const [badges, setBadgesState] = useState(() => getJSON('nouriq_badges', {}));
  const [onboarded, setOnboardedState] = useState(() => getJSON('nouriq_onboarded', {}));

  const selectedProfile = profiles.find(p => p.id === selectedId) || null;

  const reloadAll = useCallback(() => {
    setProfilesState(getJSON('nouriq_profiles', []));
    setSelectedIdState(localStorage.getItem('nouriq_selected') || null);
    setDailyLogsState(getJSON('nouriq_daily_logs', {}));
    setStreaksState(getJSON('nouriq_streaks', {}));
    setBadgesState(getJSON('nouriq_badges', {}));
    setOnboardedState(getJSON('nouriq_onboarded', {}));
  }, []);

  const selectProfile = useCallback((id) => {
    localStorage.setItem('nouriq_selected', id);
    setSelectedIdState(id);
  }, []);

  const addProfile = useCallback((profile) => {
    const updated = [...getJSON('nouriq_profiles', []), profile];
    setJSON('nouriq_profiles', updated);
    setProfilesState(updated);

    const allLogs = getJSON('nouriq_daily_logs', {});
    allLogs[profile.id] = {};
    setJSON('nouriq_daily_logs', allLogs);
    setDailyLogsState(allLogs);

    const allStreaks = getJSON('nouriq_streaks', {});
    allStreaks[profile.id] = { current: 0, best: 0, lunchStreak: 0, hydrationStreak: 0, noJunkStreak: 0, proteinStreak: 0, noLateNight: 0 };
    setJSON('nouriq_streaks', allStreaks);
    setStreaksState(allStreaks);

    const allBadges = getJSON('nouriq_badges', {});
    allBadges[profile.id] = [];
    setJSON('nouriq_badges', allBadges);
    setBadgesState(allBadges);

    const allOnboarded = getJSON('nouriq_onboarded', {});
    allOnboarded[profile.id] = true;
    setJSON('nouriq_onboarded', allOnboarded);
    setOnboardedState(allOnboarded);
  }, []);

  const updateProfile = useCallback((profileId, updates) => {
    const all = getJSON('nouriq_profiles', []);
    const idx = all.findIndex(p => p.id === profileId);
    if (idx >= 0) {
      all[idx] = { ...all[idx], ...updates };
      setJSON('nouriq_profiles', all);
      setProfilesState([...all]);
    }
  }, []);

  const get30DayPlan = useCallback((profileId) => {
    const plans = getJSON('nouriq_plans', {});
    return plans[profileId || selectedId] || null;
  }, [selectedId]);

  const save30DayPlan = useCallback((plan, profileId) => {
    const plans = getJSON('nouriq_plans', {});
    plans[profileId || selectedId] = { ...plan, generatedAt: new Date().toISOString() };
    setJSON('nouriq_plans', plans);
  }, [selectedId]);

  const today = new Date().toISOString().split('T')[0];

  const todayLog = selectedId && dailyLogs[selectedId] ? dailyLogs[selectedId][today] || null : null;

  const logMeal = useCallback((mealType, value) => {
    if (!selectedId) return;
    const all = getJSON('nouriq_daily_logs', {});
    if (!all[selectedId]) all[selectedId] = {};
    if (!all[selectedId][today]) {
      all[selectedId][today] = { breakfast: null, lunch: null, dinner: null, snack: null, waterMl: 0, sleepHrs: 0, mood: '😊', energy: 50, nourish_score: 50, followed_recommendation: false, junk_consumed: false };
    }
    all[selectedId][today][mealType] = value;
    // Recalculate nourish score
    const dayLog = all[selectedId][today];
    const mealsLogged = [dayLog.breakfast, dayLog.lunch, dayLog.dinner, dayLog.snack].filter(Boolean).length;
    const waterScore = Math.min((dayLog.waterMl || 0) / 2500, 1) * 25;
    const mealScore = (mealsLogged / 4) * 50;
    const junkPenalty = dayLog.junk_consumed ? -10 : 0;
    dayLog.nourish_score = Math.round(Math.min(mealScore + waterScore + 25 + junkPenalty, 100));

    setJSON('nouriq_daily_logs', all);
    setDailyLogsState({ ...all });
  }, [selectedId, today]);

  const addWater = useCallback((ml = 250) => {
    if (!selectedId) return;
    const all = getJSON('nouriq_daily_logs', {});
    if (!all[selectedId]) all[selectedId] = {};
    if (!all[selectedId][today]) {
      all[selectedId][today] = { breakfast: null, lunch: null, dinner: null, snack: null, waterMl: 0, sleepHrs: 0, mood: '😊', energy: 50, nourish_score: 50, followed_recommendation: false, junk_consumed: false };
    }
    all[selectedId][today].waterMl = (all[selectedId][today].waterMl || 0) + ml;
    setJSON('nouriq_daily_logs', all);
    setDailyLogsState({ ...all });
  }, [selectedId, today]);

  const getProfileLogs = useCallback((profileId) => {
    return dailyLogs[profileId || selectedId] || {};
  }, [dailyLogs, selectedId]);

  const getProfileStreaks = useCallback((profileId) => {
    return streaks[profileId || selectedId] || { current: 0, best: 0 };
  }, [streaks, selectedId]);

  const getProfileBadges = useCallback((profileId) => {
    return badges[profileId || selectedId] || [];
  }, [badges, selectedId]);

  const earnBadge = useCallback((badgeId) => {
    if (!selectedId) return;
    const all = getJSON('nouriq_badges', {});
    if (!all[selectedId]) all[selectedId] = [];
    if (!all[selectedId].includes(badgeId)) {
      all[selectedId].push(badgeId);
      setJSON('nouriq_badges', all);
      setBadgesState({ ...all });
    }
  }, [selectedId]);

  const isOnboarded = useCallback((profileId) => {
    return onboarded[profileId || selectedId] || false;
  }, [onboarded, selectedId]);

  const computeNourishScore = useCallback(() => {
    if (!todayLog) return 0;
    return todayLog.nourish_score || 0;
  }, [todayLog]);

  const getWeeklyStats = useCallback(() => {
    if (!selectedId || !dailyLogs[selectedId]) return { avgScore: 0, proteinDays: 0, waterDays: 0, junkDays: 0, scores: [] };
    const logs = dailyLogs[selectedId];
    let scores = [];
    let proteinDays = 0, waterDays = 0, junkDays = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const log = logs[key];
      if (log) {
        scores.push(log.nourish_score || 0);
        if ((log.waterMl || 0) >= 2000) waterDays++;
        if (log.junk_consumed) junkDays++;
        if (log.followed_recommendation) proteinDays++;
      } else {
        scores.push(0);
      }
    }
    return {
      avgScore: Math.round(scores.reduce((a, b) => a + b, 0) / Math.max(scores.filter(s => s > 0).length, 1)),
      proteinDays, waterDays, junkDays,
      scores: scores.reverse(),
    };
  }, [selectedId, dailyLogs]);

  return {
    profiles,
    selectedId,
    selectedProfile,
    todayLog,
    selectProfile,
    addProfile,
    updateProfile,
    logMeal,
    addWater,
    getProfileLogs,
    getProfileStreaks,
    getProfileBadges,
    earnBadge,
    isOnboarded,
    computeNourishScore,
    getWeeklyStats,
    reloadAll,
    get30DayPlan,
    save30DayPlan,
  };
}
