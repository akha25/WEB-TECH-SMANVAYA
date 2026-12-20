import React from 'react';
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, HeartHandshake, Leaf, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Wordmark } from '../components/StudioShell';

const features = [
  { icon: Activity, name: 'Daily tracking', text: 'Log movement, meals, sleep, and how you feel in one place.' },
  { icon: TrendingUp, name: 'Personal progress', text: 'See your routines over time and set goals that fit your day.' },
  { icon: HeartHandshake, name: 'Community support', text: 'Share milestones or send a support request when you need a hand.' },
];

const steps = [
  ['Make a daily entry', 'Start with what you know. Add a few measurements or check in with your mood.'],
  ['See the bigger picture', 'Review your trends and notice which routines you can keep coming back to.'],
  ['Find your rhythm', 'Make room for workouts, mindful breaks, and help from your community.'],
];

export default function LandingPage() {
  const { user, authAvailable } = useAuth();
  const action = user ? '/dashboard' : authAvailable ? '/auth?mode=register' : '/auth';
  const actionLabel = user ? 'Open dashboard' : authAvailable ? 'Create an account' : 'View demo access';

  return <>
    <section className="studio-hero studio-container" aria-labelledby="hero-title">
      <div className="studio-hero-copy">
        <p className="studio-kicker"><span /> Your personal wellness space</p>
        <h1 id="hero-title">A little better,<br /><em>every day.</em></h1>
        <p className="studio-hero-intro">Make sense of your movement, nutrition, and rest. Build routines you can keep, with a little support along the way.</p>
        <div className="studio-hero-actions">
          <Link to={action} className="studio-button">{actionLabel} <ArrowUpRight size={19} /></Link>
          <a href="#features" className="studio-text-link">Explore features <ArrowDown size={16} /></a>
        </div>
      </div>
      <figure className="studio-hero-visual">
        <img src="/studio-wellness.webp" alt="A woman sitting by a lake in the early morning" width="1200" height="900" fetchPriority="high" />
        <figcaption><span className="studio-photo-icon"><Leaf size={20} /></span><span><strong>Make time for yourself</strong><small>Movement, rest, and everyday habits</small></span></figcaption>
      </figure>
    </section>
    <section className="studio-features studio-container" id="features" aria-label="Wellness tools">
      {features.map(({ icon: Icon, name, text }) => <article key={name} className="studio-feature">
        <span className="studio-feature-icon"><Icon size={22} aria-hidden="true" /></span>
        <div><h2>{name}</h2><p>{text}</p></div>
      </article>)}
    </section>
    <section className="studio-routine" id="how-it-works">
      <div className="studio-container studio-routine-grid">
        <div>
          <p className="studio-kicker"><span /> How it works</p>
          <h2>Wellness in<br /><em>your own rhythm.</em></h2>
          <Link className="studio-text-link" to={action}>{actionLabel} <ArrowRight size={17} /></Link>
        </div>
        <ol>
          {steps.map(([title, detail], index) => <motion.li key={title} initial={{ y: 12 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.35, delay: index * 0.07 }}>
            <span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{detail}</p></div>
          </motion.li>)}
        </ol>
      </div>
    </section>
    <footer className="studio-container studio-footer"><Wordmark /><a href="#main-content">Back to top</a></footer>
  </>;
}
