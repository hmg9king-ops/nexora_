"use client";

import { useEffect, useState } from "react";
import ChessWorkspace from "@/components/ChessWorkspace";
import {
  ArrowDownRight, ArrowUpRight, Bell, ChevronDown, ChevronRight,
  CircleHelp, Compass, Crown, Flame, Globe2, LayoutDashboard,
  Menu, Moon, Plus, Search, Settings2, ShieldCheck, Sparkles,
  Sun, Swords, Target, Trophy, WandSparkles, X, Zap
} from "lucide-react";

type Lang = "en" | "fa";
type Section = "home" | "discover" | "create" | "solve";

const copy = {
  en: {
    greeting: "GOOD AFTERNOON", name: "Chess explorer", subtitle: "Every position has a story. Make your next move count.",
    overview: "Your overview", streak: "DAY STREAK", coins: "NEXA COINS", level: "CURRENT LEVEL",
    daily: "Daily challenge", dailySub: "A fresh position. A sharper mind.", start: "Solve today's puzzle",
    services: "YOUR PLAYGROUND", discover: "Discover", discoverSub: "Find your next favorite puzzle.",
    create: "Create", createSub: "Build a position worth sharing.", solve: "Solve", solveSub: "Analyze a FEN or PGN with engine power.",
    continue: "Continue your journey", activity: "RECENT ACTIVITY", viewAll: "View all",
    solved: "Puzzles solved", accuracy: "Accuracy", bestStreak: "Best streak", welcome: "Welcome back",
    home: "Overview", navDiscover: "Discover puzzles", navCreate: "Puzzle creator", navSolve: "Chess solver",
    profile: "Your profile", settings: "Settings", help: "Help center", online: "ALL SYSTEMS READY",
    beginner: "Beginner", progress: "LEVEL PROGRESS", nextLevel: "Intermediate",
    coming: "Your next move starts here", quick: "QUICK ACCESS", search: "Search puzzles, themes...",
    notification: "You're all caught up", dailyTag: "DAILY · #024", rating: "1,240",
  },
  fa: {
    greeting: "عصر بخیر", name: "شطرنج‌باز", subtitle: "هر موقعیت داستانی دارد؛ حرکت بعدی‌ات را هوشمندانه انتخاب کن.",
    overview: "نمای کلی", streak: "روز پیاپی", coins: "سکه نکسـا", level: "سطح فعلی",
    daily: "چالش روزانه", dailySub: "یک موقعیت تازه برای ذهنی آماده‌تر.", start: "حل معمای امروز",
    services: "دنیای بازی تو", discover: "کشف معما", discoverSub: "معمای موردعلاقه بعدی‌ات را پیدا کن.",
    create: "خلق معما", createSub: "یک موقعیت جذاب بساز و به اشتراک بگذار.", solve: "تحلیل و حل", solveSub: "تحلیل FEN یا PGN با قدرت موتور شطرنج.",
    continue: "مسیر پیشرفت تو", activity: "فعالیت اخیر", viewAll: "مشاهده همه",
    solved: "معمای حل‌شده", accuracy: "دقت", bestStreak: "بهترین روند", welcome: "خوش برگشتی",
    home: "داشبورد", navDiscover: "کشف معماها", navCreate: "ساخت معما", navSolve: "تحلیل شطرنج",
    profile: "پروفایل", settings: "تنظیمات", help: "راهنما", online: "همه سرویس‌ها آماده‌اند",
    beginner: "مبتدی", progress: "پیشرفت سطح", nextLevel: "متوسط",
    coming: "حرکت بعدی از اینجا شروع می‌شود", quick: "دسترسی سریع", search: "جست‌وجوی معما، موضوع...",
    notification: "اعلان جدیدی نداری", dailyTag: "روزانه · ۰۲۴", rating: "۱٬۲۴۰",
  },
};

const navItems = [
  { id: "home" as const, icon: LayoutDashboard, label: "home" },
  { id: "discover" as const, icon: Compass, label: "navDiscover" },
  { id: "create" as const, icon: WandSparkles, label: "navCreate" },
  { id: "solve" as const, icon: Swords, label: "navSolve" },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState<Section>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const t = copy[lang];
  const rtl = lang === "fa";

  const go = (section: Section) => {
    setActive(section);
    if (section !== "home") {
      window.setTimeout(() => {
        document.getElementById("chess-workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <main className={dark ? "app-shell dark" : "app-shell light"} dir={rtl ? "rtl" : "ltr"}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <aside className={menuOpen ? "sidebar sidebar-open" : "sidebar"}>
        <div className="brand">
          <div className="brand-mark"><span>N</span><i /></div>
          <div><strong>NEXORA</strong><small>CHESS, REIMAGINED</small></div>
          <button className="icon-button mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>

        <div className="workspace-label">{rtl ? "فضای کار" : "WORKSPACE"}</div>
        <nav className="side-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const label = item.label === "home" ? t.home : item.label === "navDiscover" ? t.navDiscover : item.label === "navCreate" ? t.navCreate : t.navSolve;
            return <button key={item.id} onClick={() => go(item.id)} className={active === item.id ? "nav-item active" : "nav-item"}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>{active === item.id && <i className="nav-indicator" />}
            </button>;
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <div className="promo-icon"><Sparkles size={17} /></div>
            <strong>{rtl ? "هر روز بهتر شو" : "A little sharper, daily."}</strong>
            <p>{rtl ? "تمرین مداوم، تفاوت‌های بزرگ می‌سازد." : "Small moves. Remarkable progress."}</p>
            <div className="promo-line"><span /></div>
          </div>
          <button className="nav-item muted"><Settings2 size={18} /><span>{t.settings}</span></button>
          <button className="nav-item muted"><CircleHelp size={18} /><span>{t.help}</span></button>
          <div className="user-mini">
            <div className="avatar">K</div>
            <div className="user-mini-copy"><strong>{rtl ? "بازیکن نکسورا" : "Nexora Player"}</strong><small>Free explorer</small></div>
            <ChevronDown size={16} className="subtle-icon" />
          </div>
        </div>
      </aside>

      {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
            <div className="breadcrumb"><span>NEXORA</span><ChevronRight size={14} /><strong>{active === "home" ? t.home : active === "discover" ? t.discover : active === "create" ? t.create : t.solve}</strong></div>
          </div>
          <div className="top-actions">
            <label className="search-box"><Search size={16} /><input placeholder={t.search} /><kbd>⌘ K</kbd></label>
            <button className="icon-button" onClick={() => setLang(lang === "en" ? "fa" : "en")} aria-label="Change language"><Globe2 size={18} /><span className="lang-code">{lang.toUpperCase()}</span></button>
            <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <div className="notification-wrap">
              <button className="icon-button notification-button" onClick={() => setNoticeOpen(!noticeOpen)} aria-label="Notifications"><Bell size={18} /><i /></button>
              {noticeOpen && <div className="notification-pop"><strong>{t.notification}</strong><p>{rtl ? "وقتی اتفاق تازه‌ای بیفتد اینجا می‌بینی." : "New updates will appear here."}</p></div>}
            </div>
            <div className="top-avatar">K</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="live-dot" />{t.greeting}</div>
              <h1>{t.welcome}, <span>{t.name}</span><span className="wave">✦</span></h1>
              <p className="welcome-sub">{t.subtitle}</p>
            </div>
            <button className="date-pill"><span className="date-dot" /> {rtl ? "شنبه، ۲۱ آذر" : "Saturday, December 12"} <ChevronDown size={14} /></button>
          </section>

          <section className="stats-grid">
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon violet"><Flame size={18} /></span><span className="stat-trend"><ArrowUpRight size={13} /> +1</span></div>
              <div className="stat-value">07 <small>{rtl ? "روز" : "DAYS"}</small></div>
              <div className="stat-label">{t.streak}</div>
              <div className="mini-bars"><i/><i/><i/><i/><i/><i/><i className="bar-current"/></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon gold"><Zap size={18} /></span><span className="stat-note">NEXA</span></div>
              <div className="stat-value"> <span className="coin-glyph">◈</span>  <span>240</span></div>
              <div className="stat-label">{t.coins}</div>
              <div className="stat-foot"><span className="tiny-positive"><ArrowUpRight size={12}/> 12%</span> {rtl ? "از هفته گذشته" : "vs. last week"}</div>
            </article>
            <article className="stat-card level-card">
              <div className="stat-top"><span className="stat-icon blue"><ShieldCheck size={18} /></span><span className="level-chip">{t.beginner}</span></div>
              <div className="stat-value level-value">01 <span>/ 04</span></div>
              <div className="stat-label">{t.level}</div>
              <div className="level-track"><span /></div>
              <div className="level-caption"><span>{t.progress}</span><b>32%</b></div>
            </article>
          </section>

          <section className="feature-grid">
            <article className="daily-card">
              <div className="daily-orbit orbit-a" /><div className="daily-orbit orbit-b" />
              <div className="daily-content">
                <div className="daily-kicker"><span className="sparkle-small">✦</span>{t.dailyTag}</div>
                <h2>{t.daily}</h2><p>{t.dailySub}</p>
                <button className="primary-button" onClick={() => go("discover")}>{t.start}<ArrowUpRight size={16}/></button>
              </div>
              <div className="chess-art" aria-hidden="true">
                <div className="chess-glow" />
                <div className="chess-piece">♞</div>
                <div className="chess-coordinate">E4&nbsp;&nbsp; D5&nbsp;&nbsp; C6</div>
              </div>
              <div className="daily-footer"><span><span className="live-dot"/> {rtl ? "آماده برای حل" : "READY TO PLAY"}</span><span>+15 ◈</span></div>
            </article>

            <article className="progress-card">
              <div className="card-heading"><div><span className="eyebrow">{t.continue}</span><h3>{rtl ? "در مسیر استادی" : "The path to mastery"}</h3></div><span className="round-icon"><Trophy size={18}/></span></div>
              <div className="progress-ring-wrap"><div className="progress-ring"><div className="ring-inner"><Crown size={22}/><strong>32%</strong></div></div></div>
              <div className="progress-details"><div><span>{t.beginner}</span><b>320 / 1,000 XP</b></div><div className="xp-track"><span/></div><div className="next-level"><span>{rtl ? "سطح بعدی" : "NEXT RANK"}</span><strong>{t.nextLevel} <ChevronRight size={14}/></strong></div></div>
            </article>
          </section>

          <section className="services-section" id="discover">
            <div className="section-heading"><div><span className="eyebrow">{t.services}</span><h2>{rtl ? "سه راه برای پیشرفت" : "Make your next move."}</h2></div><button className="text-button" onClick={() => go("discover")}>{t.viewAll}<ArrowUpRight size={15}/></button></div>
            <div className="service-grid">
              <button className="service-card discover-card" onClick={() => go("discover")}>
                <div className="service-top"><span className="service-icon purple"><Compass size={20}/></span><span className="service-arrow"><ArrowUpRight size={17}/></span></div>
                <div className="service-illustration puzzle-illustration"><span>♜</span><span>♛</span><span>♟</span><i/></div>
                <div className="service-copy"><h3>{t.discover}</h3><p>{t.discoverSub}</p></div>
                <div className="service-meta"><span><Target size={13}/> {rtl ? "معماهای منتخب" : "Curated puzzles"}</span><ChevronRight size={15}/></div>
              </button>
              <button className="service-card create-card" id="create" onClick={() => go("create")}>
                <div className="service-top"><span className="service-icon green"><Plus size={21}/></span><span className="service-arrow"><ArrowUpRight size={17}/></span></div>
                <div className="service-illustration create-illustration"><div className="create-grid"><span/><span/><span/><span/><span/><span/><span/><span/><span/></div><WandSparkles size={28}/></div>
                <div className="service-copy"><h3>{t.create}</h3><p>{t.createSub}</p></div>
                <div className="service-meta"><span><Sparkles size={13}/> {rtl ? "ابزار ساخت هوشمند" : "Smart puzzle builder"}</span><ChevronRight size={15}/></div>
              </button>
              <button className="service-card solve-card" id="solve" onClick={() => go("solve")}>
                <div className="service-top"><span className="service-icon blue"><Swords size={20}/></span><span className="service-arrow"><ArrowUpRight size={17}/></span></div>
                <div className="service-illustration solve-illustration"><div className="fen-lines"><i/><i/><i/><i/></div><span>01</span><span>02</span><span>03</span></div>
                <div className="service-copy"><h3>{t.solve}</h3><p>{t.solveSub}</p></div>
                <div className="service-meta"><span><Zap size={13}/> {rtl ? "موتور تحلیل شطرنج" : "Engine-powered analysis"}</span><ChevronRight size={15}/></div>
              </button>
            </div>
          </section>

          {active !== "home" && <ChessWorkspace mode={active} lang={lang} />}

          <section className="bottom-grid">
            <article className="activity-card">
              <div className="section-heading compact"><div><span className="eyebrow">{t.activity}</span><h3>{rtl ? "قدم‌های اخیر تو" : "Your recent moves"}</h3></div><button className="text-button">{t.viewAll}<ArrowUpRight size={14}/></button></div>
              <div className="activity-row"><span className="activity-icon purple"><Target size={16}/></span><div><strong>{rtl ? "مات در دو حرکت" : "Mate in two"}</strong><small>{rtl ? "معمای تاکتیکی · امروز" : "Tactical puzzle · Today"}</small></div><span className="activity-result success">+15 XP</span></div>
              <div className="activity-row"><span className="activity-icon green"><Trophy size={16}/></span><div><strong>{rtl ? "چالش روزانه" : "Daily challenge"}</strong><small>{rtl ? "تمرین روزانه · دیروز" : "Daily practice · Yesterday"}</small></div><span className="activity-result success">+20 XP</span></div>
              <div className="activity-row"><span className="activity-icon blue"><Swords size={16}/></span><div><strong>{rtl ? "پایان بازی" : "Endgame study"}</strong><small>{rtl ? "آخر بازی · ۲ روز پیش" : "Endgame · 2 days ago"}</small></div><span className="activity-result">+10 XP</span></div>
            </article>
            <article className="quote-card"><div className="quote-mark">“</div><p>{rtl ? "شطرنج زندگی را تقلید می‌کند." : "Chess is the gymnasium of the mind."}</p><div className="quote-author"><span/><div><strong>{rtl ? "بلز پاسکال" : "Blaise Pascal"}</strong><small>{rtl ? "ریاضی‌دان و فیلسوف" : "Mathematician & philosopher"}</small></div></div><div className="quote-watermark">♞</div></article>
          </section>

          <footer className="footer"><span>© 2026 NEXORA</span><span>{t.online} <i className="live-dot"/></span><span>{rtl ? "ساخته‌شده برای ذهن‌های کنجکاو" : "BUILT FOR CURIOUS MINDS"}</span></footer>
        </div>
      </section>

      <div className="pulse-bar">
        <div className="pulse-brand"><span className="pulse-mark">N</span><strong>PULSE</strong><i/></div>
        <div className="pulse-divider"/>
        <div className="pulse-item"><span className="pulse-coin">◈</span><strong>240</strong><small>{rtl ? "سکه" : "COINS"}</small></div>
        <div className="pulse-divider"/>
        <div className="pulse-item pulse-level"><Crown size={15}/><strong>01</strong><small>{rtl ? "سطح" : "LEVEL"}</small></div>
        <button className="pulse-add" onClick={() => go("discover")} aria-label="Quick action"><Plus size={17}/></button>
      </div>
    </main>
  );
}
