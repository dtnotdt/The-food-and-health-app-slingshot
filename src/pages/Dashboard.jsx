// ========================================
// NOURIQ — Main Dashboard (Goal-Themed)
// ========================================

import { useState, useEffect } from 'react';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { derivePrimaryGoal, getDailyCalorieTarget, getDailyProteinTarget, calculateTDEE } from '../utils/aiService';
import { buildTransformationData } from '../utils/aiContextBuilder';
import ProgressRing from '../components/ProgressRing';
import NoriMascot from '../components/NoriMascot';

const GOAL_THEME = {
  weight_loss: { icon: '🔥', label: 'Weight Loss', color: '#FF6B9D', statLabel: 'Calories Left', ctaMsg: 'Stay in deficit today!' },
  weight_gain: { icon: '💪', label: 'Weight Gain', color: '#FFB347', statLabel: 'Calories to Add', ctaMsg: 'Fuel your growth today!' },
  eat_nutritional: { icon: '🌿', label: 'Nutritional', color: '#A8E063', statLabel: 'Quality Score', ctaMsg: 'Nourish your body today!' },
};

function Sidebar({ active }) {
  const items = [
    { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/eat-now', icon: '🍽️', label: 'Eat Now' },
    { path: '/plan', icon: '📋', label: 'My Plan' },
    { path: '/streaks', icon: '📅', label: 'Calendar' },
    { path: '/chat', icon: '💬', label: 'Ask NOURIQ' },
    { path: '/swap', icon: '🔄', label: 'Food Swap' },
    { path: '/badges', icon: '🏆', label: 'Badges' },
    { path: '/insights', icon: '📊', label: 'Insights' },
  ];
  return (
    <>
      <nav style={{ position:'fixed',left:0,top:0,bottom:0,width:'72px',background:'rgba(10,10,15,0.95)',borderRight:'1px solid rgba(255,255,255,0.06)',display:'flex',flexDirection:'column',alignItems:'center',paddingTop:'20px',gap:'4px',zIndex:100 }} className="desktop-sidebar">
        <Link to="/profiles" style={{marginBottom:'20px'}}><span className="gradient-text" style={{fontWeight:800,fontSize:'0.7rem',letterSpacing:'1px'}}>NQ</span></Link>
        {items.map(item=>(
          <Link key={item.path} to={item.path} style={{width:'52px',height:'52px',borderRadius:'14px',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'2px',fontSize:'1.2rem',textDecoration:'none',background:active===item.path?'rgba(168,224,99,0.12)':'transparent',transition:'all 0.2s ease'}}>
            <span>{item.icon}</span>
            <span style={{fontSize:'0.55rem',color:active===item.path?'#A8E063':'rgba(255,255,255,0.3)'}}>{item.label}</span>
          </Link>
        ))}
      </nav>
      <nav style={{position:'fixed',bottom:0,left:0,right:0,height:'70px',background:'rgba(10,10,15,0.97)',backdropFilter:'blur(20px)',borderTop:'1px solid rgba(255,255,255,0.06)',display:'flex',alignItems:'center',justifyContent:'space-around',zIndex:100,padding:'0 8px'}} className="mobile-nav">
        {items.slice(0,5).map(item=>(
          <Link key={item.path} to={item.path} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'2px',textDecoration:'none',padding:'6px'}}>
            <span style={{fontSize:'1.2rem'}}>{item.icon}</span>
            <span style={{fontSize:'0.6rem',color:active===item.path?'#A8E063':'rgba(255,255,255,0.3)'}}>{item.label}</span>
          </Link>
        ))}
      </nav>
      <style>{`@media(max-width:768px){.desktop-sidebar{display:none!important}.mobile-nav{display:flex!important}}@media(min-width:769px){.desktop-sidebar{display:flex!important}.mobile-nav{display:none!important}}`}</style>
    </>
  );
}

export function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem('nouriq_auth')) navigate('/login');
    if (!localStorage.getItem('nouriq_selected')) navigate('/profiles');
  }, []);
  return (
    <div style={{minHeight:'100vh',background:'var(--dark-bg)'}}>
      <Sidebar active={location.pathname} />
      <div style={{marginLeft:'72px',paddingBottom:'20px'}} className="dashboard-content">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:0.25}}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>
      <NoriMascot />
      <style>{`@media(max-width:768px){.dashboard-content{margin-left:0!important;padding-bottom:90px!important}}`}</style>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { selectedProfile, todayLog, getProfileStreaks, computeNourishScore, logMeal, addWater } = useNouriq();
  const [showLogModal, setShowLogModal] = useState(false);
  const [logType, setLogType] = useState(null);
  const [logValue, setLogValue] = useState('');

  const streaks = getProfileStreaks();
  const score = computeNourishScore();
  const profile = selectedProfile || { name:'User',emoji:'🌿',color:'#A8E063' };
  const goal = derivePrimaryGoal(profile);
  const theme = GOAL_THEME[goal] || GOAL_THEME.eat_nutritional;
  const calorieTarget = getDailyCalorieTarget(profile);
  const proteinTarget = getDailyProteinTarget(profile);
  const tdee = calculateTDEE(profile);
  const hour = new Date().getHours();
  const greeting = hour<12?'Good morning':hour<17?'Good afternoon':'Good evening';

  const meals = [
    {key:'breakfast',emoji:'🍳',label:'Breakfast'},
    {key:'lunch',emoji:'🥗',label:'Lunch'},
    {key:'dinner',emoji:'🍛',label:'Dinner'},
    {key:'snack',emoji:'🍎',label:'Snack'},
  ];
  const mealsLogged = meals.filter(m=>todayLog?.[m.key]).length;
  const estimatedCal = mealsLogged*420;
  const calRemaining = Math.max(0,calorieTarget-estimatedCal);
  const waterProgress = Math.min(((todayLog?.waterMl||0)/2500)*100,100);
  const transformData = buildTransformationData(profile);

  const handleLog = () => {
    if (logType && logValue.trim()) { logMeal(logType,logValue); setShowLogModal(false); setLogValue(''); }
  };

  return (
    <div style={{padding:'24px',maxWidth:'1050px',margin:'0 auto'}}>
      {/* Greeting */}
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="card" style={{padding:'28px',marginBottom:'20px',background:`linear-gradient(135deg,${theme.color}15,rgba(255,179,71,0.06))`}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'16px'}}>
          <div>
            <h1 style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'4px'}}>{greeting}, {profile.name}! {profile.emoji}</h1>
            <p style={{color:'rgba(255,255,255,0.5)',fontSize:'0.95rem'}}>{mealsLogged===4?'Perfect day! All meals logged 🌟':`${4-mealsLogged} meals away from a perfect day!`}</p>
            <div style={{display:'flex',gap:'8px',marginTop:'8px',flexWrap:'wrap'}}>
              <span className="badge badge-mango">🔥 {streaks.current}-Day Streak</span>
              <span className="badge" style={{background:`${theme.color}20`,color:theme.color}}>{theme.icon} {theme.label}</span>
            </div>
          </div>
          <ProgressRing radius={48} stroke={6} progress={score} color={theme.color}>
            <span style={{fontSize:'1.2rem',fontWeight:800}}>{score}</span>
            <span style={{fontSize:'0.5rem',color:'rgba(255,255,255,0.4)'}}>Score</span>
          </ProgressRing>
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'16px',marginBottom:'20px'}}>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="card card-glow-lime">
          <h3 style={{fontSize:'0.85rem',color:'rgba(255,255,255,0.4)',marginBottom:'12px'}}>{goal==='weight_loss'?'🔥 Calories Remaining':goal==='weight_gain'?'💪 Calories to Reach':'🌿 Calories Today'}</h3>
          <div style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'8px'}}>
            {goal==='weight_loss'?<><span style={{color:calRemaining>400?'#A8E063':'#FFD93D'}}>{calRemaining}</span> <span style={{fontSize:'0.9rem',color:'rgba(255,255,255,0.4)'}}>kcal left</span></>:<>{estimatedCal} <span style={{fontSize:'0.9rem',color:'rgba(255,255,255,0.4)'}}>/ {calorieTarget} kcal</span></>}
          </div>
          <div style={{height:'6px',borderRadius:'3px',background:'rgba(255,255,255,0.06)',overflow:'hidden'}}>
            <div style={{height:'100%',width:`${Math.min((estimatedCal/calorieTarget)*100,100)}%`,borderRadius:'3px',background:`linear-gradient(90deg,${theme.color},${theme.color}80)`,transition:'width 1s ease'}} />
          </div>
          <div style={{display:'flex',gap:'12px',marginTop:'8px',fontSize:'0.75rem',color:'rgba(255,255,255,0.4)'}}>
            <span>P: {mealsLogged*12}g/{proteinTarget}g</span><span>TDEE: {tdee}</span>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="card card-glow-sky">
          <h3 style={{fontSize:'0.85rem',color:'rgba(255,255,255,0.4)',marginBottom:'12px'}}>Hydration 💧</h3>
          <div style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'8px'}}>{((todayLog?.waterMl||0)/1000).toFixed(1)}L <span style={{fontSize:'0.9rem',color:'rgba(255,255,255,0.4)'}}>/ 2.5L</span></div>
          <div style={{height:'6px',borderRadius:'3px',background:'rgba(255,255,255,0.06)',overflow:'hidden',marginBottom:'12px'}}>
            <motion.div animate={{width:`${waterProgress}%`}} style={{height:'100%',borderRadius:'3px',background:'var(--gradient-sky)'}} />
          </div>
          <button className="btn btn-secondary" style={{padding:'6px 16px',fontSize:'0.8rem'}} onClick={()=>addWater(250)}>+ 250ml</button>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="card card-glow-mango">
          <h3 style={{fontSize:'0.85rem',color:'rgba(255,255,255,0.4)',marginBottom:'12px'}}>Streak 🔥</h3>
          <div style={{fontSize:'1.8rem',fontWeight:800,marginBottom:'8px',color:'#FFB347'}}>{streaks.current} days</div>
          <div style={{display:'flex',gap:'6px'}}>
            {Array.from({length:7},(_,i)=>(<div key={i} style={{width:'24px',height:'24px',borderRadius:'6px',background:i<streaks.current%7?'var(--gradient-lime)':i===streaks.current%7?'var(--gradient-yellow)':'rgba(255,255,255,0.06)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.6rem'}}>{i<streaks.current%7?'🔥':''}</div>))}
          </div>
        </motion.div>
      </div>

      {/* Transformation Card */}
      <TransformCard theme={theme} data={transformData} />

      {/* CTA Row */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'16px',marginBottom:'20px'}}>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.4}} className="card" style={{padding:'28px',textAlign:'center',background:'linear-gradient(135deg,rgba(168,224,99,0.08),rgba(255,179,71,0.06))',cursor:'pointer'}} onClick={()=>navigate('/eat-now')}>
          <h2 style={{fontSize:'1.2rem',fontWeight:700,marginBottom:'6px'}}>What Should I Eat? 🍽️</h2>
          <p style={{color:'rgba(255,255,255,0.4)',marginBottom:'16px',fontSize:'0.85rem'}}>{theme.ctaMsg}</p>
          <button className="btn btn-primary">Get Recommendation →</button>
        </motion.div>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.45}} className="card" style={{padding:'28px',textAlign:'center',background:`linear-gradient(135deg,${theme.color}06,rgba(162,155,254,0.04))`,cursor:'pointer'}} onClick={()=>navigate('/plan')}>
          <h2 style={{fontSize:'1.2rem',fontWeight:700,marginBottom:'6px'}}>My 30-Day Plan 📋</h2>
          <p style={{color:'rgba(255,255,255,0.4)',marginBottom:'16px',fontSize:'0.85rem'}}>AI-generated meals & workouts</p>
          <button className="btn btn-secondary">View Plan →</button>
        </motion.div>
      </div>

      {/* Bottom Row: Meals + Mood */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'16px'}}>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.5}} className="card">
          <h3 style={{fontSize:'0.95rem',fontWeight:600,marginBottom:'16px'}}>Today's Meals</h3>
          {meals.map(m=>(<div key={m.key} style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'10px'}}>
            <div style={{display:'flex',alignItems:'center',gap:'10px'}}><span style={{fontSize:'1.2rem'}}>{m.emoji}</span><span style={{fontSize:'0.9rem'}}>{m.label}</span><span style={{fontSize:'0.8rem'}}>{todayLog?.[m.key]?'✅':'🔲'}</span></div>
            {!todayLog?.[m.key]?<button className="btn btn-secondary" style={{padding:'4px 12px',fontSize:'0.75rem'}} onClick={()=>{setLogType(m.key);setShowLogModal(true)}}>Log</button>:<span style={{fontSize:'0.75rem',color:'rgba(255,255,255,0.3)'}}>{todayLog[m.key]}</span>}
          </div>))}
          <div style={{fontSize:'0.8rem',color:'rgba(255,255,255,0.3)'}}>Progress: {mealsLogged}/4</div>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.6}} className="card">
          <h3 style={{fontSize:'0.95rem',fontWeight:600,marginBottom:'16px'}}>How are you feeling?</h3>
          <div style={{display:'flex',gap:'10px',marginBottom:'16px'}}>
            {['😴','😐','😊','⚡','🔥'].map(e=>(<button key={e} onClick={()=>logMeal('mood',e)} style={{width:'44px',height:'44px',borderRadius:'12px',border:'none',background:todayLog?.mood===e?'rgba(168,224,99,0.15)':'rgba(255,255,255,0.04)',fontSize:'1.3rem',cursor:'pointer',outline:todayLog?.mood===e?'2px solid #A8E063':'none'}}>{e}</button>))}
          </div>
          <p style={{fontSize:'0.85rem',color:'rgba(255,255,255,0.4)',marginBottom:'8px'}}>Craving?</p>
          <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
            {['🍬 Sweet','🧂 Salty','🍟 Fried','❌ Nothing'].map(c=>(<span key={c} className="badge badge-lavender" style={{cursor:'pointer',padding:'6px 12px'}}>{c}</span>))}
          </div>
        </motion.div>
      </div>

      {/* Log Modal */}
      <AnimatePresence>
        {showLogModal&&(<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="modal-overlay" onClick={()=>setShowLogModal(false)}>
          <motion.div initial={{scale:0.9}} animate={{scale:1}} exit={{scale:0.9}} className="modal" onClick={e=>e.stopPropagation()}>
            <h3 style={{marginBottom:'16px',fontWeight:700}}>Log {logType} 📝</h3>
            <input className="input" placeholder="What did you eat?" value={logValue} onChange={e=>setLogValue(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleLog()} style={{marginBottom:'12px'}} />
            <div style={{display:'flex',flexWrap:'wrap',gap:'6px',marginBottom:'16px'}}>
              {['Poha','Idli sambar','Dal rice','Paneer wrap','Smoothie','Chapati sabzi','Sprouts salad'].map(s=>(<button key={s} className="badge badge-lime" style={{cursor:'pointer',padding:'6px 12px',border:'none'}} onClick={()=>setLogValue(s)}>{s}</button>))}
            </div>
            <div style={{display:'flex',gap:'12px'}}>
              <button className="btn btn-primary" style={{flex:1}} onClick={handleLog}>Save</button>
              <button className="btn btn-secondary" onClick={()=>setShowLogModal(false)}>Cancel</button>
            </div>
          </motion.div>
        </motion.div>)}
      </AnimatePresence>
    </div>
  );
}

// Transformation sub-component
function TransformCard({ theme, data }) {
  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.35}} className="card" style={{padding:'28px',marginBottom:'20px',background:`linear-gradient(135deg,${theme.color}08,rgba(162,155,254,0.04))`,border:`1px solid ${theme.color}15`}}>
      <h2 style={{fontWeight:700,fontSize:'1.15rem',marginBottom:'16px'}}>✨ {data.title}</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr auto 1fr',gap:'16px',alignItems:'center'}}>
        <div style={{padding:'16px',borderRadius:'16px',background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)'}}>
          <div style={{fontSize:'0.75rem',color:'rgba(255,255,255,0.4)',fontWeight:600,letterSpacing:'1px',marginBottom:'10px'}}>{data.nowLabel}</div>
          <div style={{fontSize:'1.6rem',fontWeight:800,marginBottom:'6px'}}>{data.currentWeight}kg</div>
          {data.nowTraits.slice(0,3).map((t,i)=>(<div key={i} style={{fontSize:'0.75rem',color:'rgba(255,255,255,0.4)',padding:'3px 0'}}>• {t}</div>))}
        </div>
        <div style={{textAlign:'center'}}>
          <motion.div animate={{x:[0,6,0]}} transition={{duration:1.5,repeat:Infinity}} style={{fontSize:'1.5rem',color:theme.color}}>→</motion.div>
          <div style={{fontSize:'0.65rem',color:'rgba(255,255,255,0.3)',marginTop:'4px'}}>{data.timeEstimate}</div>
        </div>
        <div style={{padding:'16px',borderRadius:'16px',background:`${theme.color}08`,border:`1px solid ${theme.color}15`}}>
          <div style={{fontSize:'0.75rem',color:theme.color,fontWeight:600,letterSpacing:'1px',marginBottom:'10px'}}>{data.futureLabel}</div>
          <div style={{fontSize:'1.6rem',fontWeight:800,marginBottom:'6px',color:theme.color}}>{data.targetWeight}kg</div>
          {data.futureTraits.slice(0,3).map((t,i)=>(<div key={i} style={{fontSize:'0.75rem',color:'rgba(255,255,255,0.5)',padding:'3px 0'}}><span style={{color:theme.color}}>✓</span> {t}</div>))}
        </div>
      </div>
      <div style={{marginTop:'16px',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))',gap:'8px'}}>
        {data.improvements.slice(0,4).map((imp,i)=>(<div key={i} style={{padding:'10px',borderRadius:'10px',background:'rgba(255,255,255,0.02)',border:'1px solid rgba(255,255,255,0.05)',display:'flex',alignItems:'center',gap:'8px'}}>
          <span style={{fontSize:'1.1rem'}}>{imp.icon}</span>
          <div><div style={{fontSize:'0.7rem',fontWeight:600}}>{imp.label}</div><div style={{fontSize:'0.6rem',color:'rgba(255,255,255,0.3)'}}>{imp.from} → <span style={{color:theme.color}}>{imp.to}</span></div></div>
        </div>))}
      </div>
    </motion.div>
  );
}
