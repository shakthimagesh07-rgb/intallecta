import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Bell, BookOpen, Check, CheckCircle2,
  CircleHelp, Clock3, Compass, Flame, GraduationCap, Heart, House,
  Lightbulb, LockKeyhole, LogOut, Menu, Search, Settings, Shield,
  Sparkles, Trophy, Volume2, X,
} from 'lucide-react';
import { IntellectaLogo, Mascot, MASCOTS, TopicGlyph } from './components/Brand';
import { IntellectaProvider, useIntellecta } from './context/IntellectaContext';
import { getAgeTier, getDailyLesson, TIER_LABELS } from './data/learningData';

const DEMO_ADMIN_EMAIL = 'admin@intellecta.demo';
const DEMO_ADMIN_PASSWORD = 'admin123';

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function App() {
  const app = useIntellecta();
  const [adminRoute, setAdminRoute] = useState(window.location.pathname === '/admin');
  const [view, setView] = useState('home');
  const [activeTopic, setActiveTopic] = useState('all');
  const [activeLesson, setActiveLesson] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const tier = getAgeTier(Number(app.profile?.age) || 13);
  const tierLessons = useMemo(() => app.lessons.filter((lesson) => lesson.ageTier === tier), [app.lessons, tier]);
  const dailyLesson = getDailyLesson(tierLessons);
  const filteredLessons = useMemo(() => tierLessons.filter((lesson) => {
    if (activeTopic !== 'all' && lesson.topicId !== activeTopic) return false;
    return true;
  }), [tierLessons, activeTopic]);
  const selectedTopic = app.topics.find((topic) => topic.id === activeTopic);

  useEffect(() => {
    const updateRoute = () => setAdminRoute(window.location.pathname === '/admin');
    window.addEventListener('popstate', updateRoute);
    return () => window.removeEventListener('popstate', updateRoute);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigateAdmin = (toAdmin) => {
    const nextPath = toAdmin ? '/admin' : '/';
    if (window.location.pathname !== nextPath) window.history.pushState({}, '', nextPath);
    setAdminRoute(toAdmin);
    setNotificationsOpen(false);
    setMobileMenuOpen(false);
  };

  if (app.storageError) {
    return <StorageError message={app.storageError} onReset={app.resetStorage} />;
  }
  if (adminRoute) {
    return <AdminPortal app={app} onExit={() => navigateAdmin(false)} />;
  }
  if (!app.authenticated) {
    return <Onboarding
      profile={app.profile}
      savedEmail={app.email}
      onCreate={app.completeOnboarding}
      onSignIn={app.signIn}
      onAdmin={() => navigateAdmin(true)}
    />;
  }

  const chooseTopic = (topicId) => {
    setActiveTopic(topicId);
    setView('explore');
  };

  return (
    <div className={`intellecta-app tier-${tier}`}>
      <aside className={`app-sidebar ${mobileMenuOpen ? 'sidebar-open' : ''}`}>
        <button className="sidebar-brand" onClick={() => { setView('home'); setMobileMenuOpen(false); }}>
          <IntellectaLogo />
        </button>
        <p className="sidebar-label">YOUR LEARNING SPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          <NavButton active={view === 'home'} onClick={() => { setView('home'); setMobileMenuOpen(false); }} icon={<House size={18} />}>Home</NavButton>
          <NavButton active={view === 'explore'} onClick={() => { setView('explore'); setMobileMenuOpen(false); }} icon={<Compass size={18} />}>Explore lessons</NavButton>
          <NavButton active={view === 'progress'} onClick={() => { setView('progress'); setMobileMenuOpen(false); }} icon={<Trophy size={18} />}>My progress</NavButton>
          <NavButton active={view === 'settings'} onClick={() => { setView('settings'); setMobileMenuOpen(false); }} icon={<Settings size={18} />}>Preferences</NavButton>
        </nav>
        <div className="sidebar-guide">
          <div className="sidebar-guide-art"><Mascot id={app.profile?.mascot} size={70} /></div>
          <p>YOUR GUIDE</p>
          <strong>{MASCOTS.find((mascot) => mascot.id === app.profile?.mascot)?.name || 'Poppy'}</strong>
          <span>Here for every little discovery.</span>
        </div>
        <div className="sidebar-profile">
          <span className="profile-monogram">{app.profile?.name?.slice(0, 1).toUpperCase() || 'I'}</span>
          <span className="profile-copy"><strong>{app.profile?.name}</strong><small>{TIER_LABELS[tier]} learner</small></span>
          <button className="icon-button profile-signout" onClick={() => { app.signOut(); setView('home'); }} aria-label="Sign out"><LogOut size={17} /></button>
        </div>
      </aside>
      {mobileMenuOpen && <button className="mobile-backdrop" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" />}

      <main className="app-main">
        <header className="topbar">
          <button className="mobile-brand" onClick={() => setView('home')} aria-label="Intellecta home"><IntellectaLogo compact /></button>
          <button className="mobile-menu-button icon-button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Open navigation"><Menu size={20} /></button>
          <div className="topbar-note"><span className="today-dot" /> A good day to learn something new</div>
          <div className="topbar-actions">
            <span className="demo-pill"><span /> DEMO MODE</span>
            <div className="notification-wrap">
              <button
                className={`icon-button notification-button ${notificationsOpen ? 'is-open' : ''}`}
                onClick={() => setNotificationsOpen((open) => !open)}
                aria-label="In-app notifications"
                aria-expanded={notificationsOpen}
              >
                <Bell size={18} />
                {app.preferences.inAppNotifications && <span className="notification-dot" />}
              </button>
              {notificationsOpen && <div className="notification-popover">
                <div className="popover-heading"><div><strong>Your updates</strong><small>In-app only</small></div><button className="icon-button" onClick={() => setNotificationsOpen(false)} aria-label="Close notifications"><X size={15} /></button></div>
                {app.preferences.inAppNotifications
                  ? <div className="notification-item"><span className="notification-icon"><Sparkles size={16} /></span><span><strong>A fresh idea is ready</strong><small>Today’s featured lesson: {dailyLesson?.title || 'Explore a topic you love'}</small></span></div>
                  : <p className="notification-muted">In-app updates are turned off in preferences.</p>}
                <button className="popover-link" onClick={() => { setView('settings'); setNotificationsOpen(false); }}>Notification preferences <ArrowRight size={14} /></button>
              </div>}
            </div>
            <span className="header-avatar">{app.profile?.name?.slice(0, 1).toUpperCase()}</span>
          </div>
        </header>

        <div className="page-wrap">
          {view === 'home' && <HomePage
            name={app.profile?.name || 'Learner'}
            age={app.profile?.age}
            tier={tier}
            topics={app.topics}
            lessons={tierLessons}
            dailyLesson={dailyLesson}
            progress={app.progress}
            streak={app.streak}
            notificationsEnabled={app.preferences.inAppNotifications}
            onExplore={() => { setActiveTopic('all'); setView('explore'); }}
            onOpenLesson={setActiveLesson}
            onTopic={chooseTopic}
          />}
          {view === 'explore' && <ExplorePage
            topics={app.topics}
            lessons={filteredLessons}
            activeTopic={activeTopic}
            selectedTopic={selectedTopic}
            progress={app.progress}
            age={app.profile?.age}
            onTopic={setActiveTopic}
            onOpenLesson={setActiveLesson}
          />}
          {view === 'progress' && <ProgressPage
            name={app.profile?.name}
            mascot={app.profile?.mascot}
            lessons={tierLessons}
            progress={app.progress}
            streak={app.streak}
            onExplore={() => setView('explore')}
            onOpenLesson={setActiveLesson}
          />}
          {view === 'settings' && <SettingsPage
            profile={app.profile}
            email={app.email}
            enabled={app.preferences.inAppNotifications}
            onToggle={app.toggleNotifications}
            onSaveProfile={app.saveProfile}
            onSignOut={app.signOut}
          />}
        </div>
        <footer className="app-footer"><span>Curiosity grows here <Heart size={13} fill="currentColor" /></span><span>Saved privately on this device</span></footer>
      </main>
      <nav className="mobile-bottom-nav" aria-label="Quick navigation">
        <MobileNavItem active={view === 'home'} onClick={() => setView('home')} icon={<House size={19} />} label="Home" />
        <MobileNavItem active={view === 'explore'} onClick={() => setView('explore')} icon={<Compass size={19} />} label="Explore" />
        <MobileNavItem active={view === 'progress'} onClick={() => setView('progress')} icon={<Trophy size={19} />} label="Progress" />
        <MobileNavItem active={view === 'settings'} onClick={() => setView('settings')} icon={<Settings size={19} />} label="Settings" />
      </nav>
      {activeLesson && <LessonDialog
        lesson={activeLesson}
        topic={app.topics.find((item) => item.id === activeLesson.topicId)}
        tier={tier}
        onClose={() => setActiveLesson(null)}
        onComplete={(score, total) => {
          app.recordQuiz(activeLesson.id, score, total);
          setToast(score === total ? 'Brilliant work! You got every answer.' : 'Lesson complete! Every try helps you grow.');
        }}
      />}
      {toast && <div className="toast-message" role="status"><CheckCircle2 size={18} />{toast}</div>}
    </div>
  );
}

function NavButton({ active, onClick, icon, children }) {
  return <button className={`side-nav-button ${active ? 'active' : ''}`} onClick={onClick}>{icon}<span>{children}</span>{active && <span className="nav-active-mark" />}</button>;
}

function MobileNavItem({ active, onClick, icon, label }) {
  return <button className={`mobile-nav-item ${active ? 'active' : ''}`} onClick={onClick}>{icon}<span>{label}</span></button>;
}

function Onboarding({ profile, savedEmail, onCreate, onSignIn, onAdmin }) {
  const [step, setStep] = useState(profile ? 2 : 1);
  const [name, setName] = useState(profile?.name || '');
  const [age, setAge] = useState(String(profile?.age || ''));
  const [gender, setGender] = useState(profile?.gender || '');
  const [mascot, setMascot] = useState(profile?.mascot || 'poppy');
  const [email, setEmail] = useState(savedEmail || '');
  const [mode, setMode] = useState(profile ? 'signin' : 'signup');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const continueAuth = async (event) => {
    event.preventDefault();
    setError('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address to continue.');
      return;
    }
    setSubmitting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 220));
    const normalizedEmail = email.trim().toLowerCase();
    if (mode === 'signin') {
      if (!profile || normalizedEmail !== savedEmail?.toLowerCase()) {
        setError('No demo learner account matches that email on this device. Choose Create account instead.');
        setSubmitting(false);
        return;
      }
      onSignIn(normalizedEmail);
    } else {
      onCreate({ name: name.trim(), age: Number(age), gender, mascot }, normalizedEmail);
    }
    setSubmitting(false);
  };

  return (
    <main className="onboarding-screen">
      <div className="onboarding-top"><IntellectaLogo /><span className="demo-pill"><span /> LOCAL DEMO</span></div>
      <div className="onboarding-grid">
        <section className="onboarding-copy">
          <div className="eyebrow"><Sparkles size={14} /> A LITTLE SPACE FOR BIG IDEAS</div>
          <h1>Learning that<br /><span>grows with you.</span></h1>
          <p>Small discoveries, thoughtful lessons, and a friendly guide for every age.</p>
          <div className="onboarding-art"><div className="art-halo" /><div className="art-book"><BookOpen size={54} strokeWidth={1.4} /></div><div className="art-bulb"><Lightbulb size={49} strokeWidth={1.5} /></div><span className="art-star one">✳</span><span className="art-star two">✦</span><span className="art-caption">a bright idea starts anywhere</span></div>
          <div className="privacy-callout"><LockKeyhole size={15} /><span>Your profile stays in this browser. No real account is created.</span></div>
        </section>
        <section className="onboarding-card">
          <div className="step-indicator"><span className={step === 1 ? 'current' : 'done'}>01</span><i /><span className={step === 2 ? 'current' : ''}>02</span><small>{step === 1 ? 'About you' : 'Demo sign in'}</small></div>
          {step === 1 ? <form onSubmit={(event) => { event.preventDefault(); setError(''); setStep(2); }}>
            <div className="form-heading"><span className="eyebrow">FIRST, LET’S SAY HELLO</span><h2>Make it yours.</h2><p>A few details help us find the right kind of lesson.</p></div>
            <label className="field-label">Your name<input autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="What should we call you?" maxLength={40} /></label>
            <div className="form-row">
              <label className="field-label">Your age<input required type="number" min="1" max="20" value={age} onChange={(event) => setAge(event.target.value)} placeholder="1–20" /></label>
              <label className="field-label">Gender <span className="optional-note">optional</span><select value={gender} onChange={(event) => setGender(event.target.value)}><option value="">Choose…</option><option>Girl</option><option>Boy</option><option>Non-binary</option><option>Prefer not to say</option></select></label>
            </div>
            <fieldset className="mascot-picker">
              <legend>Pick a learning guide</legend>
              <div className="mascot-options">{MASCOTS.map((item) => <button type="button" key={item.id} className={`mascot-choice ${mascot === item.id ? 'selected' : ''}`} onClick={() => setMascot(item.id)} aria-pressed={mascot === item.id}><Mascot id={item.id} size={52} /><strong>{item.name}</strong><small>{item.trait.replace('The ', '')}</small></button>)}</div>
            </fieldset>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="primary-button wide-button">Continue <ArrowRight size={17} /></button>
            <p className="form-footnote">For ages 1–5, lessons are designed for a grown-up to enjoy together.</p>
          </form> : <form onSubmit={continueAuth}>
            <button type="button" className="back-link" onClick={() => { setStep(1); setError(''); }}><ArrowLeft size={15} /> Edit your details</button>
            <div className="form-heading auth-heading"><span className="eyebrow">STEP 2 · DEMO MODE</span><h2>{mode === 'signup' ? 'Save your place.' : 'Welcome back.'}</h2><p>{mode === 'signup' ? 'Enter an email to create a local demo profile.' : 'Sign in to your learner profile saved on this device.'}</p></div>
            <div className="mode-tabs"><button type="button" className={mode === 'signup' ? 'selected' : ''} onClick={() => { setMode('signup'); setError(''); }}>Create account</button><button type="button" className={mode === 'signin' ? 'selected' : ''} onClick={() => { setMode('signin'); setError(''); }}>Sign in</button></div>
            <label className="field-label">Email address<input autoFocus required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
            <div className="demo-explainer"><Shield size={17} /><div><strong>Demo Mode — no password or network login</strong><p>Your email is only saved in this browser to keep this local demo profile separate from Admin.</p></div></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="primary-button wide-button" disabled={submitting}>{submitting ? 'Saving your place…' : mode === 'signup' ? 'Create local profile' : 'Sign in'}{!submitting && <ArrowRight size={17} />}</button>
            <button type="button" className="admin-login-link" onClick={onAdmin}>Administrator? Go to admin sign in <ArrowRight size={14} /></button>
          </form>}
        </section>
      </div>
      <footer className="onboarding-footer"><span>Kind learning, at your own pace.</span><span>Private by default · LocalStorage demo</span></footer>
    </main>
  );
}

function HomePage({ name, age, tier, topics, lessons, dailyLesson, progress, streak, notificationsEnabled, onExplore, onOpenLesson, onTopic }) {
  const firstName = name.split(' ')[0];
  const completedCount = Object.keys(progress).length;
  return <div className="home-page">
    <div className="welcome-row"><div><div className="eyebrow"><span className="small-sparkle">✳</span> YOUR PERSONAL LEARNING SPACE</div><h1>Hello, {firstName}<span className="hello-wave">✦</span></h1><p>What would you like to discover today?</p></div><div className="age-chip"><span className="age-chip-icon"><Sparkles size={16} /></span><span>Learning for age <strong>{age}</strong><small>{TIER_LABELS[tier]} · made for you</small></span></div></div>
    {age <= 5 && <div className="adult-badge"><Heart size={15} fill="currentColor" /><span><strong>Adult-Assisted</strong> · Explore each lesson together with a grown-up.</span><CircleHelp size={15} /></div>}

    {dailyLesson && <section className="featured-lesson">
      <div className="featured-copy"><div className="featured-kicker"><span className="featured-dot" /> TODAY’S LITTLE DISCOVERY <span className="feature-new">NEW</span></div><span className="featured-topic">{topics.find((topic) => topic.id === dailyLesson.topicId)?.name || 'Featured lesson'}</span><h2>{dailyLesson.title}</h2><p>{dailyLesson.content}</p><div className="featured-actions"><button className="primary-button" onClick={() => onOpenLesson(dailyLesson)}>Start this lesson <ArrowRight size={16} /></button><span><Clock3 size={14} /> {dailyLesson.minutes} min</span></div></div>
      <div className="featured-illustration"><div className="feature-sun" /><div className="feature-orbit orbit-a" /><div className="feature-orbit orbit-b" /><div className="feature-lesson-icon"><TopicGlyph icon={topics.find((topic) => topic.id === dailyLesson.topicId)?.icon} size={41} /></div><div className="feature-floating-book"><BookOpen size={29} /></div><span className="feature-spark spark-a">✦</span><span className="feature-spark spark-b">✳</span><span className="feature-illustration-note">a new idea is waiting</span></div>
    </section>}
    {!dailyLesson && <div className="empty-feature"><Lightbulb size={25} /><div><strong>No featured lesson yet</strong><p>Add lessons from the admin portal to start exploring.</p></div><a href="/admin" onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', '/admin'); window.dispatchEvent(new PopStateEvent('popstate')); }}>Open admin</a></div>}

    <section className="stat-row" aria-label="Learning overview">
      <StatCard icon={<BookOpen size={18} />} label="Lessons completed" value={completedCount} note="Every step counts" color="lavender" />
      <StatCard icon={<Flame size={18} />} label="Day streak" value={streak} note={streak ? 'Look at you go!' : 'Start a little routine'} color="peach" />
      <StatCard icon={<GraduationCap size={18} />} label="Learning path" value={lessons.length} note="Bite-sized lessons" color="mint" />
    </section>

    <section className="section-block topic-section"><div className="section-title-row"><div><span className="eyebrow">FOLLOW YOUR CURIOSITY</span><h2>Explore a topic</h2></div><button className="quiet-link" onClick={onExplore}>All lessons <ArrowRight size={15} /></button></div>
      <div className="topic-grid">{topics.map((topic, index) => {
        const count = lessons.filter((lesson) => lesson.topicId === topic.id).length;
        return <button key={topic.id} className={`topic-card topic-${topic.color}`} onClick={() => onTopic(topic.id)}><span className="topic-art"><TopicGlyph icon={topic.icon} size={24} /></span><span className="topic-card-copy"><strong>{topic.name}</strong><small>{topic.description}</small><em>{count} {count === 1 ? 'lesson' : 'lessons'} <ArrowRight size={13} /></em></span><span className="topic-card-index">0{index + 1}</span></button>;
      })}</div>
    </section>

    <section className="section-block lesson-preview"><div className="section-title-row"><div><span className="eyebrow">PICK UP A NEW IDEA</span><h2>Made for your age</h2></div><span className="tier-label">{TIER_LABELS[tier]}</span></div>
      {lessons.length ? <div className="lesson-card-grid">{lessons.slice(0, 3).map((lesson) => <LessonCard key={lesson.id} lesson={lesson} topic={topics.find((topic) => topic.id === lesson.topicId)} complete={Boolean(progress[lesson.id])} onClick={() => onOpenLesson(lesson)} />)}</div> : <EmptyState title="Your next lesson is on its way" text="Add a lesson for this age group in the admin portal." />}
    </section>
    {!notificationsEnabled && <div className="subtle-notice"><Bell size={15} /> In-app topic updates are off. You can turn them on in Preferences.</div>}
  </div>;
}

function StatCard({ icon, label, value, note, color }) {
  return <article className={`stat-card stat-${color}`}><span className="stat-icon">{icon}</span><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><span className="stat-note">{note}</span></article>;
}

function LessonCard({ lesson, topic, complete, onClick }) {
  return <button className="lesson-card" onClick={onClick}><div className={`lesson-card-art topic-${topic?.color || 'lavender'}`}><span className="lesson-card-glyph"><TopicGlyph icon={topic?.icon} size={25} /></span><span className="lesson-duration"><Clock3 size={12} />{lesson.minutes} min</span></div><div className="lesson-card-copy"><span className="lesson-card-topic">{topic?.name || 'Learning'}</span><strong>{lesson.title}</strong><span className="lesson-card-bottom">{complete ? <><CheckCircle2 size={14} /> Completed</> : <>Read & quiz <ArrowRight size={13} /></>}</span></div></button>;
}

function ExplorePage({ topics, lessons, activeTopic, selectedTopic, progress, age, onTopic, onOpenLesson }) {
  const [query, setQuery] = useState('');
  const visibleLessons = lessons.filter((lesson) => {
    const topic = topics.find((item) => item.id === lesson.topicId);
    return `${lesson.title} ${topic?.name || ''} ${lesson.content}`.toLowerCase().includes(query.trim().toLowerCase());
  });
  return <section className="explore-page">
    <div className="page-heading"><span className="eyebrow">A WORLD OF LITTLE DISCOVERIES</span><h1>Explore lessons</h1><p>Pick a topic, follow a question, and see where it takes you.</p></div>
    <div className="explore-toolbar"><div className="topic-filter" aria-label="Filter by topic"><button className={activeTopic === 'all' ? 'active' : ''} onClick={() => onTopic('all')}>All topics</button>{topics.map((topic) => <button key={topic.id} className={activeTopic === topic.id ? 'active' : ''} onClick={() => onTopic(topic.id)}>{topic.name}</button>)}</div><label className="search-field"><Search size={17} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a lesson…" aria-label="Search lessons" /></label></div>
    <div className="explore-result-heading"><div><h2>{selectedTopic?.name || 'Lessons for you'}</h2><p>{TIER_LABELS[getAgeTier(Number(age) || 13)]} · {visibleLessons.length} {visibleLessons.length === 1 ? 'lesson' : 'lessons'}</p></div></div>
    {visibleLessons.length ? <div className="explore-lesson-grid">{visibleLessons.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} topic={topics.find((topic) => topic.id === lesson.topicId)} complete={Boolean(progress[lesson.id])} onClick={() => onOpenLesson(lesson)} />)}</div> : <EmptyState title={query ? 'No lessons found' : 'No lessons in this topic yet'} text={query ? 'Try another word or clear your search.' : 'Choose another topic or check back after new lessons are added.'} action={query ? <button className="quiet-link" onClick={() => setQuery('')}>Clear search</button> : null} />}
  </section>;
}

function ProgressPage({ name, mascot, lessons, progress, streak, onExplore, onOpenLesson }) {
  const completed = lessons.filter((lesson) => progress[lesson.id]);
  const percent = lessons.length ? Math.round((completed.length / lessons.length) * 100) : 0;
  const questionCount = completed.reduce((total, lesson) => total + (progress[lesson.id]?.total || 0), 0);
  const correctCount = completed.reduce((total, lesson) => total + (progress[lesson.id]?.bestScore || 0), 0);
  return <section className="progress-page">
    <div className="page-heading"><span className="eyebrow">LOOK HOW FAR YOU’VE COME</span><h1>Your progress</h1><p>Learning is a collection of small steps. You’re making them count.</p></div>
    <div className="progress-hero"><div className="progress-guide"><Mascot id={mascot} size={95} /><span className="guide-spark">✦</span></div><div className="progress-hero-copy"><span className="eyebrow">A NOTE FROM YOUR GUIDE</span><h2>{completed.length ? `You’re growing, ${name.split(' ')[0]}.` : 'Every journey starts somewhere.'}</h2><p>{completed.length ? 'You showed up, stayed curious, and tried something new. That is worth celebrating.' : 'Choose a short lesson and your guide will be cheering you on.'}</p></div><div className="progress-ring" style={{ '--progress': `${percent}%` }}><div><strong>{percent}%</strong><small>of your path</small></div></div></div>
    <div className="progress-stats"><StatCard icon={<CheckCircle2 size={18} />} label="Lessons finished" value={completed.length} note={`out of ${lessons.length} for your age`} color="mint" /><StatCard icon={<Flame size={18} />} label="Day streak" value={streak} note={streak ? 'Keep your rhythm going' : 'One lesson starts it'} color="peach" /><StatCard icon={<Trophy size={18} />} label="Quiz answers right" value={`${correctCount}/${questionCount}`} note={questionCount ? 'Best scores saved' : 'Ready when you are'} color="lavender" /></div>
    <div className="section-title-row progress-list-heading"><div><span className="eyebrow">YOUR LEARNING TRAIL</span><h2>Lessons and results</h2></div><button className="quiet-link" onClick={onExplore}>Find a lesson <ArrowRight size={15} /></button></div>
    {completed.length ? <div className="progress-list">{completed.map((lesson) => <button className="progress-row" key={lesson.id} onClick={() => onOpenLesson(lesson)}><span className="progress-row-check"><Check size={16} /></span><span><strong>{lesson.title}</strong><small>{new Date(progress[lesson.id].completedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} · {lesson.minutes} min</small></span><span className="score-pill">{progress[lesson.id].bestScore}/{progress[lesson.id].total} correct</span><ArrowRight size={16} /></button>)}</div> : <EmptyState title="Your learning trail starts here" text="Completed lessons and quiz scores will appear here. Ready for your first one?" action={<button className="primary-button" onClick={onExplore}>Explore lessons <ArrowRight size={15} /></button>} />}
  </section>;
}

function SettingsPage({ profile, email, enabled, onToggle, onSaveProfile, onSignOut }) {
  const [name, setName] = useState(profile?.name || '');
  const [saved, setSaved] = useState(false);
  return <section className="settings-page">
    <div className="page-heading"><span className="eyebrow">MAKE THIS SPACE FEEL RIGHT</span><h1>Preferences</h1><p>Your settings are stored only in this browser.</p></div>
    <div className="settings-grid">
      <section className="settings-card"><div className="settings-card-heading"><span className="settings-icon lavender-bg"><Settings size={19} /></span><div><h2>Your learner profile</h2><p>Keep your learning space personal.</p></div></div><form onSubmit={(event) => { event.preventDefault(); onSaveProfile({ ...profile, name: name.trim() }); setSaved(true); window.setTimeout(() => setSaved(false), 2200); }}><label className="field-label">Name<input required maxLength={40} value={name} onChange={(event) => setName(event.target.value)} /></label><label className="field-label">Email address<input value={email} readOnly aria-describedby="email-privacy" /></label><p className="settings-small" id="email-privacy">Local demo identity only; it is not sent to a service.</p><button className="primary-button" type="submit">{saved ? <><Check size={16} /> Saved</> : 'Save changes'}</button></form></section>
      <section className="settings-card notification-setting"><div className="settings-card-heading"><span className="settings-icon mint-bg"><Bell size={19} /></span><div><h2>In-app topic updates</h2><p>Show a gentle banner when there’s a new featured topic.</p></div></div><div className="toggle-row"><div><strong>{enabled ? 'Updates are on' : 'Updates are off'}</strong><small>Only inside Intellecta. No browser or email push.</small></div><button type="button" className={`toggle-switch ${enabled ? 'on' : ''}`} role="switch" aria-checked={enabled} onClick={onToggle}><span /></button></div><div className="local-demo-note"><Shield size={16} /><span>Intellecta Demo Mode · learner data stays in this browser.</span></div></section>
      <section className="settings-card signout-card"><div className="settings-card-heading"><span className="settings-icon peach-bg"><LogOut size={19} /></span><div><h2>Sign out</h2><p>Your local profile stays here so you can sign in again.</p></div></div><button className="outline-button" onClick={onSignOut}>Sign out of learner demo <ArrowRight size={15} /></button></section>
    </div>
  </section>;
}

function LessonDialog({ lesson, topic, tier, onClose, onComplete }) {
  const dialogRef = useRef(null);
  const [mode, setMode] = useState('lesson');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const questions = lesson.quiz || [];
  const question = questions[questionIndex];
  const early = tier === 'early';
  useEffect(() => {
    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    const focusable = () => dialog?.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])') || [];
    focusable()[0]?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);
  const speak = () => {
    if (!('speechSynthesis' in window)) {
      window.alert('Read aloud is not available in this browser. You can read the lesson together instead.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${lesson.title}. ${lesson.content}`);
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };
  const answer = (index) => {
    if (selected !== null) return;
    setSelected(index);
    if (index === question.answer) setScore((current) => current + 1);
  };
  const nextQuestion = () => {
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((current) => current + 1);
      setSelected(null);
      return;
    }
    setMode('complete');
    onComplete(score, questions.length);
  };

  return <div className="dialog-scrim" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section ref={dialogRef} className={`lesson-dialog ${early ? 'early-dialog' : ''}`} role="dialog" aria-modal="true" aria-labelledby="lesson-title">
    <div className="dialog-top"><span className="lesson-dialog-topic"><span className={`mini-topic-icon topic-${topic?.color || 'lavender'}`}><TopicGlyph icon={topic?.icon} size={16} /></span>{topic?.name || 'Lesson'} · {lesson.minutes} min</span><button className="icon-button" onClick={onClose} aria-label="Close lesson"><X size={20} /></button></div>
    {early && <div className="adult-badge dialog-adult"><Heart size={14} fill="currentColor" /> Adult-Assisted · Read together</div>}
    {mode === 'lesson' && <div className="dialog-content"><span className="eyebrow">A LITTLE DISCOVERY</span><h2 id="lesson-title">{lesson.title}</h2><div className="lesson-reading"><p>{lesson.content}</p>{early && <p className="read-aloud-prompt">🌱 Can you spot something like this around you?</p>}</div><div className="lesson-dialog-actions"><button className="outline-button" onClick={speak}><Volume2 size={16} /> Read aloud</button>{questions.length ? <button className="primary-button" onClick={() => setMode('quiz')}>Try a quick quiz <ArrowRight size={15} /></button> : <button className="outline-button" onClick={onClose}>Back to lessons <ArrowRight size={15} /></button>}</div>{!questions.length && <p className="quiz-unavailable">The quiz for this lesson is still being prepared. Try another lesson while it’s on its way.</p>}</div>}
    {mode === 'quiz' && question && <div className="dialog-content quiz-content"><div className="quiz-progress-copy"><span className="eyebrow">QUICK QUIZ</span><span>Question {questionIndex + 1} of {questions.length}</span></div><div className="quiz-progress-track"><span style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} /></div><h2 id="lesson-title">{question.question}</h2><div className="quiz-options">{question.options.map((option, index) => <button key={option} className={`quiz-option ${selected === index ? (index === question.answer ? 'correct' : 'incorrect') : ''} ${selected !== null && index === question.answer ? 'reveal-correct' : ''}`} disabled={selected !== null} onClick={() => answer(index)}><span className="option-letter">{String.fromCharCode(65 + index)}</span>{option}{selected === index && index === question.answer && <CheckCircle2 size={18} />}{selected === index && index !== question.answer && <X size={18} />}</button>)}</div>{selected !== null && <div className={`quiz-feedback ${selected === question.answer ? 'feedback-correct' : 'feedback-try'}`} role="status"><strong>{selected === question.answer ? 'That’s right!' : 'Good try — learning takes practice.'}</strong><span>{question.explanation}</span></div>}{selected !== null && <button className="primary-button quiz-next" onClick={nextQuestion}>{questionIndex + 1 < questions.length ? 'Next question' : 'Finish lesson'} <ArrowRight size={15} /></button>}</div>}
    {mode === 'complete' && <div className="dialog-content completion-content"><div className="completion-confetti"><span>✦</span><CheckCircle2 size={43} /><span>✳</span></div><span className="eyebrow">LESSON COMPLETE</span><h2 id="lesson-title">{score === questions.length ? 'A brilliant little win!' : 'Look at you, learning!'}</h2><p>You answered <strong>{score} of {questions.length}</strong> questions correctly. Your effort matters most.</p><div className="completion-score"><strong>{questions.length ? Math.round((score / questions.length) * 100) : 100}%</strong><span>quiz score</span></div><button className="primary-button" onClick={onClose}>Back to learning <ArrowRight size={15} /></button></div>}
  </section></div>;
}

function EmptyState({ title, text, action }) {
  return <div className="empty-state"><span className="empty-state-art"><Lightbulb size={24} /></span><strong>{title}</strong><p>{text}</p>{action}</div>;
}

function StorageError({ message, onReset }) {
  return <main className="storage-error"><IntellectaLogo /><div><span className="error-icon"><CircleHelp size={24} /></span><h1>We couldn’t open your saved space.</h1><p>The local demo data could not be read or saved. You can reset this browser’s Intellecta demo data to continue.</p><details><summary>Technical details</summary><code>{message}</code></details><button className="primary-button" onClick={onReset}>Reset local demo data <ArrowRight size={15} /></button></div></main>;
}

function AdminPortal({ app, onExit }) {
  const [section, setSection] = useState('overview');
  const [loginError, setLoginError] = useState('');
  const [email, setEmail] = useState(DEMO_ADMIN_EMAIL);
  const [password, setPassword] = useState(DEMO_ADMIN_PASSWORD);
  const [loginBusy, setLoginBusy] = useState(false);
  const verifiedAdmin = app.adminRole === true;

  if (!verifiedAdmin) {
    return <main className="admin-login-screen"><div className="admin-login-brand"><IntellectaLogo /><a href="/" onClick={(event) => { event.preventDefault(); onExit(); }}>Back to learner space</a></div><section className="admin-login-card"><div className="admin-shield"><Shield size={24} /></div><span className="eyebrow">INTELLECTA · SEPARATE ADMIN ACCESS</span><h1>Admin sign in</h1><p>This portal is separate from learner demo accounts.</p><form onSubmit={async (event) => { event.preventDefault(); setLoginError(''); setLoginBusy(true); await new Promise((resolve) => window.setTimeout(resolve, 180)); const ok = app.adminSignIn(email.trim().toLowerCase(), password); if (!ok) setLoginError('Those demo admin credentials did not match. Try the hint below.'); setLoginBusy(false); }}><label className="field-label">Admin email<input required type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} /></label><label className="field-label">Password<input required type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>{loginError && <p className="form-error" role="alert">{loginError}</p>}<button type="submit" className="primary-button wide-button" disabled={loginBusy}>{loginBusy ? 'Verifying role…' : 'Sign in to admin'} <ArrowRight size={16} /></button></form><div className="credential-hint"><strong>Demo credentials</strong><code>{DEMO_ADMIN_EMAIL}</code><code>{DEMO_ADMIN_PASSWORD}</code><small>Local demo only · role is checked separately from learner auth.</small></div></section></main>;
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: <House size={17} /> },
    { id: 'topics', name: 'Topics', icon: <Compass size={17} /> },
    { id: 'lessons', name: 'Lessons', icon: <BookOpen size={17} /> },
    { id: 'quizzes', name: 'Quizzes', icon: <CircleHelp size={17} /> },
    { id: 'progress', name: 'Demo progress', icon: <Trophy size={17} /> },
  ];

  return <div className="admin-app"><aside className="admin-sidebar"><button className="sidebar-brand" onClick={() => setSection('overview')}><IntellectaLogo /></button><div className="admin-role-chip"><Shield size={14} /> ADMIN ROLE VERIFIED</div><nav className="side-nav" aria-label="Admin navigation">{tabs.map((tab) => <NavButton key={tab.id} active={section === tab.id} onClick={() => setSection(tab.id)} icon={tab.icon}>{tab.name}</NavButton>)}</nav><div className="admin-side-bottom"><span>Separate local demo portal</span><button className="admin-exit" onClick={() => { app.adminSignOut(); onExit(); }}><LogOut size={16} /> Sign out</button></div></aside><main className="admin-main"><header className="admin-topbar"><div><span className="eyebrow">INTELLECTA · ADMIN</span><h1>{tabs.find((tab) => tab.id === section)?.name}</h1></div><button className="outline-button" onClick={onExit}><ArrowLeft size={15} /> Learner view</button></header><div className="admin-content">
    {section === 'overview' && <AdminOverview app={app} onSection={setSection} />}
    {section === 'topics' && <AdminTopics topics={app.topics} lessons={app.lessons} onSave={app.saveTopics} onSaveLessons={app.saveLessons} />}
    {section === 'lessons' && <AdminLessons topics={app.topics} lessons={app.lessons} onSave={app.saveLessons} onSection={setSection} />}
    {section === 'quizzes' && <AdminQuizzes lessons={app.lessons} onSave={app.saveLessons} />}
    {section === 'progress' && <AdminProgress progress={app.anonymousProgress} />}
  </div></main></div>;
}

function AdminOverview({ app, onSection }) {
  return <div className="admin-overview"><div className="admin-welcome"><div><span className="eyebrow">CONTENT STUDIO</span><h2>Make room for another bright idea.</h2><p>Manage the age-aware learning content in this local demo.</p></div><div className="admin-welcome-icon"><Lightbulb size={48} /></div></div><div className="admin-metric-grid"><AdminMetric label="Topics" value={app.topics.length} icon={<Compass size={19} />} /><AdminMetric label="Lessons" value={app.lessons.length} icon={<BookOpen size={19} />} /><AdminMetric label="Quiz questions" value={app.lessons.reduce((sum, lesson) => sum + (lesson.quiz?.length || 0), 0)} icon={<CircleHelp size={19} />} /><AdminMetric label="Anonymous completions" value={app.anonymousProgress.completions} icon={<Trophy size={19} />} /></div><section className="admin-quick-actions"><div className="admin-section-heading"><div><h2>Content at a glance</h2><p>Jump directly into the content you want to manage.</p></div></div><div className="admin-action-grid">{[['topics', 'Manage topics', 'Create and organize subject areas.'], ['lessons', 'Manage lessons', 'Edit age tiers, reading, and durations.'], ['quizzes', 'Manage quizzes', 'Write questions and feedback.'], ['progress', 'Review demo progress', 'Privacy-safe totals only; no learner details.']].map(([id, title, description]) => <button key={id} onClick={() => onSection(id)}><span>{title}</span><small>{description}</small><ArrowRight size={16} /></button>)}</div></section><p className="admin-privacy"><Shield size={15} /> Learner names and email addresses are never shown in the admin progress view.</p></div>;
}

function AdminMetric({ label, value, icon }) {
  return <div className="admin-metric"><span className="admin-metric-icon">{icon}</span><span>{label}</span><strong>{value}</strong></div>;
}

function AdminTopics({ topics, lessons, onSave, onSaveLessons }) {
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const editTopic = (topic) => { setEditing(topic); setName(topic.name); setDescription(topic.description); setError(''); };
  const reset = () => { setEditing(null); setName(''); setDescription(''); setError(''); };
  const submit = (event) => {
    event.preventDefault();
    if (!name.trim()) { setError('Add a topic name.'); return; }
    const id = editing?.id || makeId('topic');
    const topic = { ...(editing || {}), id, name: name.trim(), description: description.trim(), icon: editing?.icon || 'globe', color: editing?.color || 'lavender' };
    onSave(editing ? topics.map((item) => item.id === id ? topic : item) : [...topics, topic]);
    reset();
  };
  const remove = (topic) => {
    if (!window.confirm(`Delete “${topic.name}” and its lessons? This cannot be undone.`)) return;
    onSave(topics.filter((item) => item.id !== topic.id));
    onSaveLessons(lessons.filter((lesson) => lesson.topicId !== topic.id));
    if (editing?.id === topic.id) reset();
  };
  return <div className="admin-manager"><div className="admin-section-heading"><div><h2>Topics</h2><p>Create and organize the learning areas available to students.</p></div><span className="admin-count">{topics.length} total</span></div><div className="admin-manager-layout"><form className="admin-form-card" onSubmit={submit}><h3>{editing ? 'Edit topic' : 'Add a topic'}</h3><label className="field-label">Topic name<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Art and design" maxLength={50} /></label><label className="field-label">Description<textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What can learners discover?" rows={3} maxLength={140} /></label>{error && <p className="form-error">{error}</p>}<div className="admin-form-actions"><button className="primary-button" type="submit">{editing ? 'Save topic' : 'Add topic'}</button>{editing && <button type="button" className="outline-button" onClick={reset}>Cancel</button>}</div></form><div className="admin-record-list">{topics.map((topic) => <div className="admin-record" key={topic.id}><span className={`admin-record-icon topic-${topic.color}`}><TopicGlyph icon={topic.icon} size={19} /></span><span className="admin-record-copy"><strong>{topic.name}</strong><small>{topic.description || 'No description'} · {lessons.filter((lesson) => lesson.topicId === topic.id).length} lessons</small></span><button className="outline-button small-button" onClick={() => editTopic(topic)}>Edit</button><button className="admin-delete-button" onClick={() => remove(topic)} aria-label={`Delete ${topic.name}`}><X size={16} /></button></div>)}{!topics.length && <EmptyState title="No topics yet" text="Add a topic to start organizing lessons." />}</div></div></div>;
}

function AdminLessons({ topics, lessons, onSave, onSection }) {
  const blank = () => ({ id: '', title: '', topicId: topics[0]?.id || '', ageTier: 'middle', minutes: 6, content: '', quiz: [] });
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!topics.some((topic) => topic.id === form.topicId)) setForm((current) => ({ ...current, topicId: topics[0]?.id || '' }));
  }, [topics, form.topicId]);
  const editLesson = (lesson) => { setEditing(lesson.id); setForm({ ...lesson }); setError(''); };
  const reset = () => { setEditing(null); setForm(blank()); setError(''); };
  const submit = (event) => {
    event.preventDefault();
    if (!topics.length) { setError('Create a topic before adding a lesson.'); return; }
    if (!form.title.trim() || !form.content.trim()) { setError('Add a title and lesson reading.'); return; }
    const next = { ...form, id: editing || makeId('lesson'), title: form.title.trim(), content: form.content.trim(), minutes: Math.max(1, Number(form.minutes) || 1) };
    onSave(editing ? lessons.map((lesson) => lesson.id === editing ? next : lesson) : [...lessons, next]);
    reset();
  };
  const remove = (lesson) => {
    if (!window.confirm(`Delete “${lesson.title}”?`)) return;
    onSave(lessons.filter((item) => item.id !== lesson.id));
    if (editing === lesson.id) reset();
  };
  return <div className="admin-manager"><div className="admin-section-heading"><div><h2>Lessons</h2><p>Write concise reading and choose the right age tier.</p></div><span className="admin-count">{lessons.length} total</span></div>{!topics.length ? <EmptyState title="Add a topic first" text="Lessons need a topic so learners can browse and filter them." action={<button className="primary-button" onClick={() => onSection('topics')}>Create a topic <ArrowRight size={15} /></button>} /> : <div className="admin-manager-layout"><form className="admin-form-card" onSubmit={submit}><h3>{editing ? 'Edit lesson' : 'Add a lesson'}</h3><label className="field-label">Lesson title<input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} maxLength={80} /></label><div className="form-row"><label className="field-label">Topic<select value={form.topicId} onChange={(event) => setForm({ ...form, topicId: event.target.value })} required>{topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.name}</option>)}</select></label><label className="field-label">Age tier<select value={form.ageTier} onChange={(event) => setForm({ ...form, ageTier: event.target.value })}><option value="early">Ages 1–5</option><option value="middle">Ages 6–12</option><option value="older">Ages 13–20</option></select></label></div><label className="field-label">Estimated minutes<input type="number" min="1" max="60" value={form.minutes} onChange={(event) => setForm({ ...form, minutes: event.target.value })} /></label><label className="field-label">Lesson reading<textarea required rows={6} value={form.content} onChange={(event) => setForm({ ...form, content: event.target.value })} maxLength={1200} /></label>{error && <p className="form-error">{error}</p>}<div className="admin-form-actions"><button className="primary-button" type="submit">{editing ? 'Save lesson' : 'Add lesson'}</button>{editing && <button type="button" className="outline-button" onClick={reset}>Cancel</button>}</div></form><div className="admin-record-list">{lessons.map((lesson) => <div className="admin-record" key={lesson.id}><span className="admin-record-icon topic-lavender"><BookOpen size={18} /></span><span className="admin-record-copy"><strong>{lesson.title}</strong><small>{topics.find((topic) => topic.id === lesson.topicId)?.name || 'Uncategorized'} · {TIER_LABELS[lesson.ageTier]} · {lesson.minutes} min</small></span><button className="outline-button small-button" onClick={() => editLesson(lesson)}>Edit</button><button className="admin-delete-button" onClick={() => remove(lesson)} aria-label={`Delete ${lesson.title}`}><X size={16} /></button></div>)}{!lessons.length && <EmptyState title="No lessons yet" text="Use the form to create your first lesson." />}</div></div>}</div>;
}

function AdminQuizzes({ lessons, onSave }) {
  const [lessonId, setLessonId] = useState(lessons[0]?.id || '');
  const activeLesson = lessons.find((lesson) => lesson.id === lessonId);
  const questions = activeLesson?.quiz || [];
  const [questionIndex, setQuestionIndex] = useState(0);
  const activeQuestion = questions[questionIndex];
  const [form, setForm] = useState({ question: '', options: ['', '', ''], answer: 0, explanation: '' });
  const [error, setError] = useState('');
  useEffect(() => {
    if (!lessons.some((lesson) => lesson.id === lessonId)) setLessonId(lessons[0]?.id || '');
  }, [lessons, lessonId]);
  useEffect(() => {
    setQuestionIndex(0);
  }, [lessonId]);
  useEffect(() => {
    setForm(activeQuestion
      ? { ...activeQuestion, options: [...activeQuestion.options] }
      : { question: '', options: ['', '', ''], answer: 0, explanation: '' });
    setError('');
  }, [lessonId, questionIndex, lessons]);
  const saveQuestion = (event) => {
    event.preventDefault();
    const options = form.options.map((option) => option.trim());
    if (!activeLesson) { setError('Create a lesson before adding a quiz.'); return; }
    if (!form.question.trim() || options.some((option) => !option)) { setError('Add a question and all three answer options.'); return; }
    if (Number(form.answer) < 0 || Number(form.answer) > 2) { setError('Choose the correct answer.'); return; }
    const updatedQuestions = [...questions];
    const next = { ...form, question: form.question.trim(), options, answer: Number(form.answer), explanation: form.explanation.trim() };
    if (activeQuestion) updatedQuestions[questionIndex] = next;
    else updatedQuestions.push(next);
    onSave(lessons.map((lesson) => lesson.id === lessonId ? { ...lesson, quiz: updatedQuestions } : lesson));
    setError('');
  };
  const addQuestion = () => {
    setQuestionIndex(questions.length);
    setForm({ question: '', options: ['', '', ''], answer: 0, explanation: '' });
  };
  const deleteQuestion = () => {
    if (!activeLesson || !activeQuestion) return;
    if (!window.confirm('Delete this quiz question?')) return;
    const updated = questions.filter((_, index) => index !== questionIndex);
    onSave(lessons.map((lesson) => lesson.id === lessonId ? { ...lesson, quiz: updated } : lesson));
    setQuestionIndex(Math.max(0, questionIndex - 1));
  };
  return <div className="admin-manager"><div className="admin-section-heading"><div><h2>Quizzes</h2><p>Create interactive questions and encouraging answer feedback.</p></div><span className="admin-count">{lessons.reduce((sum, lesson) => sum + (lesson.quiz?.length || 0), 0)} questions</span></div>{lessons.length ? <div className="quiz-admin-layout"><section className="quiz-question-list"><label className="field-label">Lesson<select value={lessonId} onChange={(event) => setLessonId(event.target.value)}>{lessons.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.title}</option>)}</select></label><div className="question-tabs">{questions.map((question, index) => <button key={`${index}-${question.question}`} className={index === questionIndex ? 'selected' : ''} onClick={() => setQuestionIndex(index)}><span>Q{index + 1}</span>{question.question}</button>)}</div><button className="outline-button add-question" onClick={addQuestion}>+ Add question</button></section><form className="admin-form-card quiz-editor" onSubmit={saveQuestion}><h3>{activeQuestion ? `Edit question ${questionIndex + 1}` : 'New question'}</h3><label className="field-label">Question<textarea required rows={3} value={form.question} onChange={(event) => setForm({ ...form, question: event.target.value })} maxLength={240} /></label>{form.options.map((option, index) => <label className="field-label" key={index}>Answer option {index + 1}<input required value={option} onChange={(event) => setForm({ ...form, options: form.options.map((item, itemIndex) => itemIndex === index ? event.target.value : item) })} maxLength={100} /></label>)}<label className="field-label">Correct answer<select value={form.answer} onChange={(event) => setForm({ ...form, answer: Number(event.target.value) })}>{form.options.map((option, index) => <option key={index} value={index}>{String.fromCharCode(65 + index)} · {option || `Option ${index + 1}`}</option>)}</select></label><label className="field-label">Encouraging explanation<textarea rows={2} value={form.explanation} onChange={(event) => setForm({ ...form, explanation: event.target.value })} maxLength={240} /></label>{error && <p className="form-error">{error}</p>}<div className="admin-form-actions"><button className="primary-button" type="submit">{activeQuestion ? 'Save question' : 'Add question'}</button>{activeQuestion && <button className="outline-button" type="button" onClick={deleteQuestion}>Delete</button>}</div></form></div> : <EmptyState title="No lessons available" text="Create a lesson before you add a quiz." />}</div>;
}

function AdminProgress({ progress }) {
  const average = progress.scoreCount ? Math.round((progress.scoreTotal / progress.scoreCount) * 100) : 0;
  return <div className="admin-manager"><div className="admin-section-heading"><div><h2>Privacy-safe demo progress</h2><p>Aggregate learning activity from this browser only.</p></div></div><div className="privacy-banner"><Shield size={18} /><div><strong>No personal information is displayed.</strong><p>This view does not show names, email addresses, ages, or individual learner records. Totals are stored locally for this demo.</p></div></div><div className="admin-progress-grid"><AdminMetric label="Lesson completions" value={progress.completions} icon={<CheckCircle2 size={19} />} /><AdminMetric label="Quiz answers recorded" value={progress.scoreCount} icon={<CircleHelp size={19} />} /><AdminMetric label="Average correct" value={`${average}%`} icon={<Trophy size={19} />} /></div>{!progress.completions && <EmptyState title="No demo progress yet" text="Complete a lesson quiz in learner view to see privacy-safe totals here." />}</div>;
}

export default function AppRoot() {
  return <IntellectaProvider><App /></IntellectaProvider>;
}
