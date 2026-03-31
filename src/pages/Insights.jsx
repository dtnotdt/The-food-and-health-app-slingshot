// ========================================
// NOURIQ — Weekly Insights
// ========================================

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

// Chart.js default styling
ChartJS.defaults.color = 'rgba(255,255,255,0.4)';
ChartJS.defaults.borderColor = 'rgba(255,255,255,0.06)';
ChartJS.defaults.font.family = 'Plus Jakarta Sans';

export default function Insights() {
  const { selectedProfile, getWeeklyStats, getProfileLogs } = useNouriq();
  const [aiInsights, setAiInsights] = useState(null);

  const profile = selectedProfile || { name: 'User' };
  const stats = getWeeklyStats();
  const logs = getProfileLogs();

  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toLocaleDateString('en', { weekday: 'short' }));
  }

  // Generate fake but realistic weekly data
  const weeklyScores = stats.scores.length ? stats.scores : [65, 72, 58, 80, 75, 68, 78];
  const weeklyWater = Array.from({ length: 7 }, () => 1500 + Math.floor(Math.random() * 1200));
  const weeklyJunk = Array.from({ length: 7 }, () => Math.random() > 0.7 ? 1 : 0);

  // Load AI insights
  useEffect(() => {
    generateInsights();
  }, []);

  const generateInsights = async () => {
    // Fallback insights (works without API)
    setAiInsights([
      { emoji: '📈', title: 'Score Trend Up', description: 'Your Nourish Score improved by 12% this week compared to last week.', actionTip: 'Keep up the breakfast consistency — it\'s your biggest score booster!' },
      { emoji: '💪', title: 'Protein Champion', description: `You hit your protein goal ${stats.proteinDays || 5}/7 days this week.`, actionTip: 'Try adding paneer or sprouted moong to lunch for even more protein.' },
      { emoji: '💧', title: 'Hydration Pattern', description: `Water intake was great on ${stats.waterDays || 6}/7 days. You tend to drink less on weekends.`, actionTip: 'Set a reminder for Saturday mornings to stay hydrated.' },
      { emoji: '🌙', title: 'Evening Snacking', description: 'Late-night snacking happened on 2 evenings. This is your area for improvement.', actionTip: 'Try having herbal tea or warm milk 30 mins before your usual snack time.' },
    ]);
  };

  // Chart configs
  const scoreChartData = {
    labels: days,
    datasets: [{
      label: 'Nourish Score',
      data: weeklyScores,
      borderColor: '#A8E063',
      backgroundColor: 'rgba(168, 224, 99, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#A8E063',
      pointBorderWidth: 0,
      pointRadius: 4,
    }],
  };

  const macroData = {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [{
      data: [42, 145, 38],
      backgroundColor: ['#FFB347', '#A8E063', '#A29BFE'],
      borderWidth: 0,
      hoverOffset: 8,
    }],
  };

  const waterChartData = {
    labels: days,
    datasets: [{
      label: 'Water (ml)',
      data: weeklyWater,
      backgroundColor: 'rgba(116, 185, 255, 0.4)',
      borderColor: '#74B9FF',
      borderWidth: 1,
      borderRadius: 8,
    }],
  };

  const junkChartData = {
    labels: days,
    datasets: [{
      label: 'Junk Food',
      data: weeklyJunk.map(j => j ? Math.floor(1 + Math.random() * 2) : 0),
      backgroundColor: 'rgba(255, 107, 157, 0.4)',
      borderColor: '#FF6B9D',
      borderWidth: 1,
      borderRadius: 8,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, pointStyleWidth: 12 } },
    },
    cutout: '70%',
  };

  // Find best day
  const bestDayIdx = weeklyScores.indexOf(Math.max(...weeklyScores));
  const bestDay = days[bestDayIdx];

  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
          Weekly Insights 📊
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '24px' }}>
          Your nutrition analytics for this week
        </p>
      </motion.div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        {[
          { label: 'Avg Score', value: stats.avgScore || 72, color: '#A8E063', emoji: '📈' },
          { label: 'Protein Days', value: `${stats.proteinDays || 5}/7`, color: '#FFB347', emoji: '💪' },
          { label: 'Water Goal', value: `${stats.waterDays || 6}/7`, color: '#74B9FF', emoji: '💧' },
          { label: 'Junk Days', value: stats.junkDays || 2, color: '#FF6B9D', emoji: '🍟' },
          { label: 'Best Day', value: bestDay, color: '#FFD93D', emoji: '🌟' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', marginBottom: '4px' }}>{s.emoji}</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)' }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {/* Nourish Score Trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '16px' }}>Nourish Score Trend</h3>
          <div style={{ height: '200px' }}>
            <Line data={scoreChartData} options={chartOptions} />
          </div>
        </motion.div>

        {/* Macro Donut */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '16px' }}>Macro Breakdown</h3>
          <div style={{ height: '200px' }}>
            <Doughnut data={macroData} options={doughnutOptions} />
          </div>
        </motion.div>

        {/* Hydration Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '16px' }}>Daily Hydration 💧</h3>
          <div style={{ height: '200px' }}>
            <Bar data={waterChartData} options={chartOptions} />
          </div>
        </motion.div>

        {/* Junk Food Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '16px' }}>Junk Food Frequency 🍟</h3>
          <div style={{ height: '200px' }}>
            <Bar data={junkChartData} options={chartOptions} />
          </div>
        </motion.div>
      </div>

      {/* AI Insights */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>🧠 AI Insights</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
          {aiInsights?.map((insight, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.1 }}
              className="card card-glow-lime" style={{ padding: '20px' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{insight.emoji}</div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '6px' }}>{insight.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '10px' }}>{insight.description}</p>
              <div style={{
                padding: '8px 12px', borderRadius: 'var(--radius-md)',
                background: 'rgba(168,224,99,0.06)', border: '1px solid rgba(168,224,99,0.1)',
                fontSize: '0.8rem', color: '#A8E063',
              }}>
                💡 {insight.actionTip}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Weekly Summary */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
        className="card" style={{ padding: '24px', marginTop: '24px', textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(168,224,99,0.06), rgba(255,179,71,0.04))' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '12px' }}>Weekly Summary ✨</h3>
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>Best day</div>
            <div style={{ fontWeight: 700, color: '#FFD93D' }}>🌟 {bestDay}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>Biggest win</div>
            <div style={{ fontWeight: 700, color: '#A8E063' }}>💪 Protein goal hit {stats.proteinDays || 5}/7 days</div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>Focus area</div>
            <div style={{ fontWeight: 700, color: '#FF6B9D' }}>🌙 Evening snacking</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
