import { supabase } from "./supabaseClient";
import React, { useState, useEffect, useRef } from "react";
// ---------------------------------------------
//  DESIGN TOKENS
// ---------------------------------------------
const T = {
  bg:       "#070810",
  deep:     "#05060e",
  surface:  "#0c0e1a",
  card:     "#101320",
  cardHover: "#13172a",
  cardHov:  "#131728",
  border:   "#1a1f35",
  borderHi: "#252c48",
  accent:   "#00e5ff",
  accentLo: "#00e5ff12",
  green:    "#00f5a0",
  greenLo:  "#00f5a012",
  gold:     "#ffcc00",
  goldLo:   "#ffcc0015",
  purple:   "#9d6eff",
  purpleLo: "#9d6eff15",
  red:      "#ff4d6a",
  redLo:    "#ff4d6a12",
  orange:   "#ff8c42",
  text:     "#dde2f0",
  textDim:  "#7a85aa",
  textMid:  "#a0abcc",
};

// ---------------------------------------------
//  GLOBAL CSS
// ---------------------------------------------
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Syne:wght@600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --a: ${T.accent}; --g: ${T.green}; --gold: ${T.gold};
  --p: ${T.purple}; --r: ${T.red}; --o: ${T.orange};
}
html, body, #root { height: 100%; }
body {
  background: ${T.bg}; color: ${T.text};
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 14px; overflow: hidden;
  -webkit-font-smoothing: antialiased;
}

/* -- SCROLLBAR -- */
::-webkit-scrollbar { width: 3px; height: 3px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: ${T.borderHi}; }

/* -- WELCOME -- */
.ws {
  position: fixed; inset: 0; z-index: 9999;
  background: #050409;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; overflow: hidden;
}
.ws-canvas { position: absolute; inset: 0; }

/* Arden aurora layers */
.ws-aurora-1 {
  position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background:
    radial-gradient(ellipse 65% 55% at 30% 60%, rgba(124,58,237,.18) 0%, transparent 65%),
    radial-gradient(ellipse 50% 45% at 75% 35%, rgba(91,200,255,.1) 0%, transparent 60%),
    radial-gradient(ellipse 40% 35% at 50% 85%, rgba(192,132,252,.08) 0%, transparent 55%);
  animation: ws-aurora 8s ease-in-out infinite alternate;
}
@keyframes ws-aurora {
  0%   { opacity: .7; transform: scale(1) translateY(0); }
  100% { opacity: 1;  transform: scale(1.04) translateY(-12px); }
}
.ws-aurora-2 {
  position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background:
    radial-gradient(ellipse 35% 30% at 85% 75%, rgba(124,58,237,.12) 0%, transparent 60%),
    radial-gradient(ellipse 25% 20% at 10% 20%, rgba(91,200,255,.07) 0%, transparent 55%);
  animation: ws-aurora 11s ease-in-out infinite alternate-reverse;
}

/* dot grid  -  subtle */
.ws-grid {
  position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: .025;
  background-image: radial-gradient(circle, #c084fc 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%);
}

/* vignette */
.ws-vignette {
  position: absolute; inset: 0; z-index: 2; pointer-events: none;
  background: radial-gradient(ellipse 65% 60% at 50% 50%, transparent 25%, #050409cc 100%);
}

.ws-content {
  position: relative; z-index: 3;
  display: flex; flex-direction: column; align-items: center; text-align: center;
}

/* A-mark logo  -  spinning conic ring */
.ws-logo-ring {
  width: 96px; height: 96px; border-radius: 50%; margin-bottom: 32px;
  position: relative; display: flex; align-items: center; justify-content: center;
  opacity: 0; animation: wScale .8s cubic-bezier(.16,1,.3,1) forwards .15s;
}
.ws-logo-ring::before {
  content: '';
  position: absolute; inset: -3px; border-radius: 50%;
  background: conic-gradient(from 0deg, #c084fc, #5bc8ff, #a78bfa, #ff7a3c30, #c084fc);
  mask: radial-gradient(circle, transparent 58%, black 59%);
  -webkit-mask: radial-gradient(circle, transparent 58%, black 59%);
  animation: wSpin 5s linear infinite;
}
.ws-logo-ring::after {
  content: '';
  position: absolute; inset: -8px; border-radius: 50%;
  background: conic-gradient(from 180deg, #7c3aed20, #5bc8ff15, #c084fc20, #7c3aed20);
  mask: radial-gradient(circle, transparent 54%, black 55%);
  -webkit-mask: radial-gradient(circle, transparent 54%, black 55%);
  animation: wSpin 9s linear infinite reverse;
}
.ws-logo-inner {
  width: 96px; height: 96px; border-radius: 50%;
  background: radial-gradient(circle at 38% 33%, #1a0a2e, #050409);
  border: 1px solid rgba(192,132,252,.2);
  display: flex; align-items: center; justify-content: center;
  font-family: 'Outfit', sans-serif; font-weight: 900; font-size: 40px;
  background: linear-gradient(135deg, #c084fc, #a78bfa, #5bc8ff);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  box-shadow: 0 0 40px rgba(124,58,237,.35), inset 0 0 20px rgba(124,58,237,.1);
  position: relative;
}
.ws-logo-bg {
  position: absolute; inset: 0; border-radius: 50%;
  background: radial-gradient(circle at 38% 33%, #1e0a38, #07040f);
  border: 1px solid rgba(192,132,252,.18);
}

@keyframes wSpin { to { transform: rotate(360deg); } }

.ws-eyebrow {
  font-family: 'JetBrains Mono', monospace; font-size: 10px;
  letter-spacing: 6px; text-transform: uppercase; color: #a78bfa;
  opacity: 0; animation: wFadeUp .5s ease forwards .55s;
  margin-bottom: 18px;
}
.ws-title {
  font-family: 'Outfit', sans-serif; font-weight: 900;
  font-size: clamp(54px, 8.5vw, 112px);
  line-height: .88; letter-spacing: -5px;
  opacity: 0; animation: wFadeUp .9s cubic-bezier(.16,1,.3,1) forwards .9s;
}
.ws-t1 { display: block; color: rgba(255,255,255,.85); font-weight: 300; font-size: .48em; letter-spacing: 8px; text-transform: uppercase; font-family: 'JetBrains Mono', monospace; margin-bottom: 6px; }
.ws-t2 {
  display: block; font-style: normal;
  color: #ffffff;
  filter: drop-shadow(0 0 60px rgba(124,58,237,.55));
  animation: ws-wm-glow 3.5s ease-in-out infinite 1.8s;
}
@keyframes ws-wm-glow {
  0%,100% { filter: drop-shadow(0 0 60px rgba(124,58,237,.55)); }
  50%      { filter: drop-shadow(0 0 90px rgba(91,200,255,.6)); }
}
.ws-tagline {
  font-size: 11px; font-weight: 500; letter-spacing: 5px; text-transform: uppercase;
  color: rgba(192,132,252,0.45); margin-top: 14px;
  opacity: 0; animation: wFadeUp .6s ease forwards 1.4s;
  font-family: 'JetBrains Mono', monospace;
}
.ws-tag {
  margin-top: 22px; font-size: 14px; font-weight: 400; letter-spacing: 3px;
  color: rgba(255,255,255,.28); opacity: 0; animation: wFadeUp .5s ease forwards 1.55s;
  font-family: 'DM Sans', sans-serif;
}
.ws-tag strong { color: #c084fc; font-weight: 700; }
.ws-progress {
  margin-top: 44px; width: 180px; opacity: 0;
  animation: wFadeUp .4s ease forwards 1.8s;
}
.ws-prog-track { height: 1px; background: rgba(255,255,255,.08); border-radius: 99px; overflow: hidden; }
.ws-prog-fill {
  height: 100%; width: 0; border-radius: 99px;
  background: linear-gradient(90deg, #7c3aed, #c084fc, #5bc8ff);
  animation: wFill 2s ease forwards 2s;
  box-shadow: 0 0 8px rgba(124,58,237,.8);
}
.ws-prog-label {
  font-family: 'JetBrains Mono', monospace; font-size: 9px;
  letter-spacing: 2.5px; text-transform: uppercase; color: rgba(255,255,255,.2);
  margin-top: 8px; text-align: center;
}
.ws-hint {
  position: absolute; bottom: 22px; right: 24px;
  font-size: 10px; color: rgba(255,255,255,.15); letter-spacing: 1.5px;
  font-family: 'JetBrains Mono', monospace; text-transform: uppercase;
  opacity: 0; animation: wFadeUp .4s ease forwards 2.4s;
}
@keyframes wFadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
@keyframes wScale  { from{opacity:0;transform:scale(.7) rotate(-15deg)} to{opacity:1;transform:scale(1) rotate(0)} }
@keyframes wFill   { from{width:0} to{width:100%} }
.ws.out { animation: wOut .7s cubic-bezier(.7,0,1,.4) forwards; }
@keyframes wOut { to{opacity:0;transform:scale(1.04);filter:blur(12px)} }

/* -- APP SHELL -- */
.app { display: flex; flex-direction: column; height: 100vh; overflow: hidden; animation: appIn .5s ease; background: ${T.bg}; }
@keyframes appIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }

/* ==========================================
   FLOATING DOCK  -  replaces sidebar entirely
   ========================================== */
.dock-wrap {
  position: fixed; top: 50%; left: 20px; transform: translateY(-50%);
  z-index: 100; display: flex; flex-direction: column; align-items: stretch; gap: 2px;
  background: rgba(12,14,26,.88); backdrop-filter: blur(28px) saturate(1.8);
  border: 1px solid rgba(255,255,255,.08); border-radius: 20px;
  padding: 14px 10px;
  box-shadow: 0 8px 40px rgba(0,0,0,.5), 0 1px 0 rgba(255,255,255,.06) inset;
  width: 160px;
  transition: width .25s cubic-bezier(.4,0,.2,1), padding .25s;
  overflow: hidden;
}
.dock-wrap.collapsed {
  width: 62px; padding: 14px 6px; align-items: center;
}
.dock-wrap.collapsed .dock-nav-items { display: none !important; }
.dock-wrap.collapsed .dock-sep  { display: none; }
.dock-wrap.collapsed .dock-logo { justify-content: center; }
.dock-wrap.collapsed .dock-logo-text { display: none; }
.dock-item {
  display: flex; flex-direction: row; align-items: center; gap: 10px;
  padding: 9px 12px; border-radius: 12px; cursor: pointer; transition: all .15s;
  position: relative; white-space: nowrap;
}
.dock-item:hover { background: rgba(255,255,255,.06); }
.dock-item.active { background: rgba(255,255,255,.09); }
.dock-icon { width: 20px; height: 20px; flex-shrink: 0; transition: transform .18s; display: flex; align-items: center; justify-content: center; }
.dock-icon svg { display: block; overflow: visible; }
.dock-item:hover .dock-icon { transform: scale(1.12); }
.dock-item.active .dock-icon { transform: scale(1.14); }
.dock-label {
  font-size: 12px; font-weight: 600; color: ${T.textDim}; transition: color .15s;
  white-space: nowrap; letter-spacing: .2px;
}
.dock-item.active .dock-label { color: var(--a); }
.dock-item:hover .dock-label { color: ${T.textMid}; }
.dock-pip {
  position: absolute; top: 7px; right: 8px; width: 7px; height: 7px;
  border-radius: 50%; border: 1.5px solid ${T.bg}; font-size: 0;
}
.dock-sep { height: 1px; background: rgba(255,255,255,.07); margin: 4px 2px; flex-shrink: 0; }

/* Arden logo in dock */
.dock-logo {
  display: flex; align-items: center; gap: 9px; padding: 4px 8px 10px;
  cursor: pointer; border-bottom: 1px solid rgba(255,255,255,.07); margin-bottom: 8px;
  flex-shrink: 0;
}
.dock-logo-mark {
  width: 30px; height: 30px; border-radius: 8px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
}
.dock-logo-text { font-family: 'Outfit', sans-serif; font-weight: 900; font-size: 13px; letter-spacing: 2.5px; color: #ffffff; text-transform: uppercase; }

/* Collapsed dock — duplicate rules win over base above */
.dock-wrap.collapsed .dock-logo { border-bottom: none; margin-bottom: 12px; justify-content: center; padding: 4px 0 12px; }
.dock-wrap.collapsed .dock-logo-text { display: none; }
.dock-collapse-btn {
  width: 34px; height: 34px; border-radius: 10px; margin-top: 8px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: all .2s; flex-shrink: 0; align-self: center;
  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.07);
  color: rgba(255,255,255,.3); font-size: 16px; font-weight: 300; line-height: 1;
}
.dock-collapse-btn:hover { background: rgba(255,255,255,.09); color: rgba(255,255,255,.7); border-color: rgba(255,255,255,.15); }
.dock-wrap.collapsed .dock-collapse-btn { transform: rotate(180deg); }

/* User avatar in dock */
.dock-user {
  display: flex; align-items: center; gap: 8px; padding: 6px 8px 6px 12px;
  cursor: pointer; border-left: 1px solid rgba(255,255,255,.08); margin-left: 6px;
  border-radius: 14px; transition: background .15s;
}
.dock-user:hover { background: rgba(255,255,255,.06); }
.dock-avatar {
  width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0;
  background: linear-gradient(135deg, var(--p), var(--a));
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; color: #fff;
  border: 2px solid rgba(157,110,255,.5); position: relative;
}
.dock-avatar-online {
  position: absolute; bottom: -1px; right: -1px; width: 8px; height: 8px;
  border-radius: 50%; background: var(--g); border: 2px solid ${T.bg};
}
.dock-user-info { display: flex; flex-direction: column; }
.dock-user-name { font-size: 12px; font-weight: 700; line-height: 1.2; }
.dock-user-level { font-size: 10px; color: var(--gold); font-family: 'JetBrains Mono', monospace; }

/* Mobile: dock becomes full-width bottom bar */
@media (max-width: 768px) {
  /* ── Dock goes back to bottom bar on mobile ── */
  .dock-wrap {
    bottom: 0; left: 0; right: 0; top: auto;
    transform: none; border-radius: 0; width: 100%;
    flex-direction: row; height: 62px; padding: 6px 4px;
    justify-content: space-around; border-left: none; border-right: none; border-bottom: none;
  }
  .dock-wrap.collapsed { width: 100%; }
  .dock-logo { display: none !important; }
  .dock-wrap.collapsed .dock-nav-items { display: flex !important; flex-direction: row; }
  .dock-nav-items { flex-direction: row !important; gap: 0 !important; }
  .dock-item { flex-direction: column; min-width: 44px; padding: 6px 10px; }
  .dock-item .dock-label { font-size: 9px; }
  .dock-sep  { display: none; }
  .dock-parent-btn { display: none; }
  .dock-collapse-btn { display: none; }
  .arden-main { padding-left: 0; padding-bottom: 72px; }
  .arden-main.dock-collapsed { padding-left: 0; padding-bottom: 72px; }

  /* ── Header ── */
  .app-header { padding: 0 12px; }
  .header-search-bar { max-width: 180px; }
  .header-search-bar span { display: none; }

  /* ── Feed / content ── */
  .clip-card { border-radius: 12px; }
  .games-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
  .game-hub-card { border-radius: 14px; }
  .ghc-banner { height: 70px; }
  .ghc-emoji { font-size: 36px; }

  /* ── Discussions ── */
  .thread-post { padding: 14px 14px; }
  .thread-post-content { gap: 10px; }

  /* ── DM ── */
  .dm-layout { flex-direction: column; }
  .dm-sidebar { width: 100%; min-width: unset; border-right: none; border-bottom: 1px solid rgba(255,255,255,.06); max-height: 200px; }
  .dm-thread { min-height: 300px; }

  /* ── Shop ── */
  .shop-grid { grid-template-columns: repeat(auto-fill, minmax(140px,1fr)); }

  /* ── Profile ── */
  .profile-banner { height: 120px; }
  .profile-av-wrap { width: 72px; height: 72px; }

  /* ── Leaderboards ── */
  .lb-row { padding: 10px 12px; }
  .lb-row-rank { font-size: 13px; width: 28px; }

  /* ── Auth ── */
  .auth-panel { flex-direction: column; }
  .auth-left  { display: none; }
  .auth-right { width: 100%; padding: 24px 20px; }

  /* ── WayFinder ── */
  .gg-layout { flex-direction: column; }
  .gg-sidebar { width: 100%; border-right: none; border-bottom: 1px solid rgba(255,255,255,.06); max-height: 220px; }

  /* ── Spaces ── */
  .spaces-grid  { grid-template-columns: 1fr; }
  .comm-space-layout { flex-direction: column; }
  .comm-space-sidebar { width: 100%; border-right: none; border-bottom: 1px solid rgba(255,255,255,.06); }

  /* ── Admin ── */
  .admin-stats { grid-template-columns: 1fr 1fr; }
  .admin-grid-2, .admin-grid-3 { grid-template-columns: 1fr; }

  /* ── Modals ── */
  .notif-panel { width: calc(100vw - 24px); right: 12px; }
  .search-panel { width: calc(100vw - 24px); left: 12px; transform: none; }
  .clip-upload-modal { border-radius: 16px 16px 0 0; position: fixed; bottom: 0; left: 0; right: 0; max-width: 100%; }

  /* ── Realm ── */
  .sigil-hero-text { font-size: clamp(32px, 8vw, 56px); }
  .sigil-features { grid-template-columns: 1fr; }

  /* ── Welcome ── */
  .ws-title { font-size: clamp(48px, 14vw, 80px); }
  .ws-tagline { letter-spacing: 3px; }
}

@media (max-width: 480px) {
  .games-grid { grid-template-columns: 1fr; }
  .admin-stats { grid-template-columns: 1fr; }
  .onboard-grid { grid-template-columns: repeat(auto-fill, minmax(120px,1fr)); }
  .shop-grid { grid-template-columns: repeat(auto-fill, minmax(130px,1fr)); }
  .ws-logo-ring { width: 80px; height: 80px; }
  .dock-item .dock-label { display: none; }
  .dock-item { min-width: 36px; }
  .dock-icon { width: 22px; height: 22px; }
}

/* ==========================================
   RIGHT PANEL  -  overlay drawer
   ========================================== */
.rp-drawer-overlay {
  position: fixed; inset: 0; z-index: 90; pointer-events: none;
}
.rp-drawer-overlay.open { pointer-events: all; }
.rp-drawer-backdrop {
  position: absolute; inset: 0; background: rgba(0,0,0,.4);
  opacity: 0; transition: opacity .25s ease;
}
.rp-drawer-overlay.open .rp-drawer-backdrop { opacity: 1; }
.rp-drawer {
  position: absolute; top: 0; right: 0; bottom: 0; width: 300px;
  background: ${T.surface}; border-left: 1px solid ${T.border};
  transform: translateX(100%); transition: transform .28s cubic-bezier(.4,0,.2,1);
  overflow-y: auto; display: flex; flex-direction: column;
}
.rp-drawer-overlay.open .rp-drawer { transform: translateX(0); }

/* WayFinder dock button  -  constellation orb */
.wf-dock-orb {
  width: 30px; height: 30px; border-radius: 8px; position: relative;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, #12082a, #0a0416);
  border: 1px solid rgba(192,132,252,.3);
}
.wf-dock-orb svg { overflow: visible; }

/* ==========================================
   MAIN CONTENT AREA  -  full width, centred
   ========================================== */
.arden-main {
  flex: 1; overflow-y: auto; overflow-x: hidden;
  background: ${T.bg}; min-height: 0; height: 0;
  padding-left: 192px; /* space for the 160px dock + 20px left offset + 12px gap */
  -webkit-overflow-scrolling: touch;
  transition: padding-left .25s cubic-bezier(.4,0,.2,1);
}
.arden-main.dock-collapsed {
  padding-left: 96px; /* 62px dock + 20px offset + 14px gap */
}
.arden-main::-webkit-scrollbar { width: 4px; }
.arden-main::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 2px; }

/* -- TOP HEADER  -  minimal, full width -- */
.arden-header {
  position: sticky; top: 0; z-index: 50; flex-shrink: 0;
  background: ${T.bg}cc; backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(255,255,255,.05);
  padding: 14px 28px; display: flex; align-items: center; gap: 14px;
}
.arden-header-title {
  font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 20px;
  letter-spacing: -.5px; background: linear-gradient(135deg,${T.text},${T.textMid});
  -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
}
.arden-search {
  flex: 1; max-width: 420px; margin: 0 auto; display: flex; align-items: center; gap: 9px;
  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.07);
  border-radius: 12px; padding: 9px 14px; transition: all .15s;
}
.arden-search:focus-within { border-color: rgba(157,110,255,.4); box-shadow: 0 0 0 3px rgba(124,58,237,.12); background: rgba(255,255,255,.06); }
.arden-search input { flex:1; background:none; border:none; outline:none; color:${T.text}; font-family:'Plus Jakarta Sans',sans-serif; font-size:13px; }
.arden-search input::placeholder { color:${T.textDim}; }
.arden-header-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }

/* -- INLINE SECTION TABS -- */
.section-tabs {
  display: flex; gap: 0; padding: 0 28px;
  border-bottom: 1px solid rgba(255,255,255,.05); overflow-x: auto; flex-shrink: 0;
}
.section-tabs::-webkit-scrollbar { display: none; }
.section-tab {
  padding: 12px 18px; cursor: pointer; font-size: 13px; font-weight: 600;
  color: ${T.textDim}; border-bottom: 2px solid transparent; transition: all .14s; white-space: nowrap;
}
.section-tab:hover { color: ${T.text}; }
.section-tab.active { color: #c084fc; border-bottom-color: #c084fc; }

/* -- PAGE WRAPPER -- */
.page-wrap { flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; }
.page-inner { max-width: 720px; margin: 0 auto; padding: 24px 28px; }

/* ==========================================
   GAME CARDS
   ========================================== */
.games-feed { padding: 24px 28px; max-width: 860px; margin: 0 auto; }
.game-card {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 20px;
  overflow: hidden; margin-bottom: 20px; transition: all .2s;
  animation: itemIn .35s ease both;
}
.game-card:hover { border-color: ${T.borderHi}; }
.gc-header {
  padding: 20px 22px 16px; position: relative; overflow: hidden;
  display: flex; align-items: center; gap: 14px; cursor: pointer;
}
.gc-header::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, var(--gc-color, ${T.accent})18 0%, transparent 60%);
}
.gc-game-dot {
  width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0;
  background: var(--gc-color, ${T.accent})22; border: 1px solid var(--gc-color, ${T.accent})44;
  display: flex; align-items: center; justify-content: center; font-size: 22px;
  position: relative; z-index: 1;
}
.gc-game-info { flex: 1; position: relative; z-index: 1; }
.gc-game-name { font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 17px; letter-spacing: -.3px; margin-bottom: 3px; }
.gc-game-meta { font-size: 12px; color: ${T.textDim}; display: flex; align-items: center; gap: 10px; }
.gc-online { display: flex; align-items: center; gap: 5px; }
.gc-online-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gc-color, ${T.green}); animation: blink 2s ease-in-out infinite; }
.gc-chevron { font-size: 18px; color: ${T.textDim}; position: relative; z-index: 1; transition: transform .2s; }
.gc-chevron.open { transform: rotate(180deg); }
.gc-platform-link {
  display: flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 99px;
  font-size: 10px; font-weight: 700; background: var(--gc-color, ${T.accent})18;
  border: 1px solid var(--gc-color, ${T.accent})33; color: var(--gc-color, ${T.accent});
}

/* game card inner tabs */
.gc-tabs {
  display: flex; border-top: 1px solid ${T.border}; border-bottom: 1px solid ${T.border};
  overflow-x: auto;
}
.gc-tabs::-webkit-scrollbar { display: none; }
.gc-tab {
  padding: 10px 16px; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
  color: ${T.textDim}; border-bottom: 2px solid transparent; transition: all .13s; flex-shrink: 0;
}
.gc-tab:hover { color: ${T.text}; }
.gc-tab.active { color: var(--gc-color, ${T.accent}); border-bottom-color: var(--gc-color, ${T.accent}); }
.gc-body { padding: 16px 20px; }

/* LFG styles */
.lfg-post {
  background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 12px;
  padding: 14px 16px; margin-bottom: 10px; display: flex; gap: 12px; align-items: flex-start;
  cursor: pointer; transition: all .14s;
}
.lfg-post:hover { border-color: ${T.borderHi}; }
.lfg-av { width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #fff; }
.lfg-info { flex: 1; min-width: 0; }
.lfg-name { font-size: 13px; font-weight: 700; margin-bottom: 3px; display: flex; align-items: center; gap: 7px; }
.lfg-rank { font-size: 10px; padding: 1px 7px; border-radius: 99px; font-weight: 700; }
.lfg-text { font-size: 13px; color: ${T.textMid}; line-height: 1.5; margin-bottom: 6px; }
.lfg-tags { display: flex; gap: 5px; flex-wrap: wrap; }
.lfg-tag { font-size: 10px; padding: 2px 8px; border-radius: 99px; background: ${T.card}; border: 1px solid ${T.border}; color: ${T.textDim}; }
.lfg-action { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex-shrink: 0; }
.lfg-time { font-size: 10px; color: ${T.textDim}; font-family: 'JetBrains Mono', monospace; }
.lfg-compose {
  background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 12px;
  padding: 14px 16px; margin-bottom: 14px; display: flex; align-items: center; gap: 10px;
  cursor: pointer; transition: border-color .14s;
}
.lfg-compose:hover { border-color: var(--gc-color, ${T.accent})55; }
.lfg-compose-text { flex: 1; font-size: 13px; color: ${T.textDim}; }

/* mini clip in game card */
.gc-mini-clip {
  background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 10px;
  display: flex; gap: 10px; padding: 10px 12px; margin-bottom: 8px;
  cursor: pointer; transition: all .13s;
}
.gc-mini-clip:hover { border-color: ${T.borderHi}; }
.gc-mini-thumb { width: 54px; height: 38px; border-radius: 7px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 20px; opacity: .7; }
.gc-mini-info { flex: 1; min-width: 0; }
.gc-mini-title { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 3px; }
.gc-mini-meta { font-size: 11px; color: ${T.textDim}; }

/* -- BUTTON -- */
.btn {
  display: flex; align-items: center; gap: 6px; padding: 8px 16px;
  border-radius: 10px; border: none; cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; font-size: 13px;
  transition: all .14s; white-space: nowrap; flex-shrink: 0;
}
.btn-primary { background: var(--a); color: #000; box-shadow: 0 4px 20px ${T.accent}30; }
.btn-primary:hover { filter: brightness(1.08); transform: translateY(-1px); box-shadow: 0 6px 24px ${T.accent}45; }
.btn-ghost { background: ${T.card}; color: ${T.text}; border: 1px solid ${T.border}; }
.btn-ghost:hover { border-color: ${T.accent}60; color: var(--a); }
.btn-sm { padding: 5px 12px; font-size: 12px; border-radius: 8px; }


/* -- CLIP CARDS -- */
/* Discussion post card variant */
.discussion-card { border-left: 3px solid rgba(124,58,237,.35); }
.discussion-card:hover { border-left-color: rgba(192,132,252,.6); }

.clip-card {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 16px;
  overflow: hidden; cursor: pointer; transition: all .18s; margin-bottom: 20px;
  animation: itemIn .3s ease both;
}
.clip-card:hover { border-color: ${T.borderHi}; transform: translateY(-2px); box-shadow: 0 14px 44px #00000070; }
@keyframes itemIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
.clip-card:nth-child(1){animation-delay:.04s}
.clip-card:nth-child(2){animation-delay:.09s}
.clip-card:nth-child(3){animation-delay:.14s}
.clip-card:nth-child(4){animation-delay:.19s}

.cc-header { padding: 13px 15px; display: flex; align-items: center; gap: 10px; }
.cc-avatar {
  width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 13px; color: #fff;
}
.cc-meta { flex: 1; min-width: 0; }
.cc-username { font-size: 13.5px; font-weight: 600; display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.cc-sub { font-size: 11px; color: ${T.textDim}; margin-top: 1px; }
.tag-pill {
  font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 99px;
  white-space: nowrap;
}
.verified-dev {
  font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 5px;
  background: ${T.purpleLo}; color: var(--p); border: 1px solid ${T.purple}44;
  letter-spacing: .3px;
}
.verified-creator {
  font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 5px;
  background: ${T.accentLo}; color: var(--a); border: 1px solid ${T.accent}44;
}

.cc-thumb {
  width: 100%; aspect-ratio: 16/9; position: relative; overflow: hidden; background: #000;
}
.cc-thumb-bg {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  font-size: 88px; transition: all .2s; filter: saturate(1.2);
}
.clip-card:hover .cc-thumb-bg { transform: scale(1.03); filter: saturate(1.5); }
.cc-play {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
}
.cc-play-btn {
  width: 54px; height: 54px; border-radius: 50%;
  background: rgba(0,0,0,.7); backdrop-filter: blur(6px);
  border: 2px solid rgba(255,255,255,.2);
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; color: #fff; transition: all .18s;
}
.clip-card:hover .cc-play-btn {
  background: var(--a); border-color: var(--a); color: #000; transform: scale(1.08);
  box-shadow: 0 0 30px ${T.accent}60;
}
.cc-dur {
  position: absolute; bottom: 9px; right: 11px; background: rgba(0,0,0,.8);
  font-size: 11px; padding: 2px 7px; border-radius: 5px; font-family: 'JetBrains Mono', monospace;
}
.cc-views {
  position: absolute; bottom: 9px; left: 11px; background: rgba(0,0,0,.8);
  font-size: 11px; padding: 2px 8px; border-radius: 5px;
}

.cc-body { padding: 11px 15px 7px; }
.cc-title { font-size: 14.5px; font-weight: 600; line-height: 1.4; }

.cc-actions { display: flex; padding: 7px 11px 12px; gap: 2px; }
.cc-action {
  display: flex; align-items: center; gap: 5px; padding: 7px 11px; border-radius: 8px;
  border: none; cursor: pointer; background: none; font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 12px; font-weight: 600; color: ${T.textDim}; transition: all .13s;
}
.cc-action:hover { background: ${T.surface}; color: var(--a); }
.cc-action.liked { color: var(--a); }

/* -- FEED MEDIA TYPES -- */
.feed-media {
  width: 100%; position: relative; overflow: hidden; background: #000;
  cursor: pointer;
}
.feed-media.video { aspect-ratio: 16/9; }
.feed-media.photo { aspect-ratio: 4/3; }
.feed-media.gif   { aspect-ratio: 16/9; }

.feed-media-bg {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  transition: transform .2s, filter .2s;
}
.clip-card:hover .feed-media-bg { transform: scale(1.02); filter: saturate(1.3); }

/* Big centred emoji as media placeholder */
.feed-media-emoji {
  font-size: 72px; opacity: 0.55; user-select: none;
  filter: drop-shadow(0 4px 24px rgba(0,0,0,.8));
}

/* Corner badges */
.feed-media-badge {
  position: absolute; top: 10px; left: 11px;
  background: rgba(0,0,0,.75); backdrop-filter: blur(6px);
  font-size: 10px; font-weight: 800; letter-spacing: 1px;
  padding: 3px 8px; border-radius: 5px; border: 1px solid rgba(255,255,255,.12);
}
.feed-media-badge.gif   { color: #00e5ff; border-color: rgba(0,229,255,.35); }
.feed-media-badge.photo { color: #c084fc; border-color: rgba(192,132,252,.35); }
.feed-media-badge.video { color: #fff; }

/* Video play button */
.feed-play-btn {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  opacity: 0; transition: opacity .18s;
}
.clip-card:hover .feed-play-btn { opacity: 1; }
.feed-play-inner {
  width: 58px; height: 58px; border-radius: 50%;
  background: rgba(0,0,0,.72); backdrop-filter: blur(8px);
  border: 2px solid rgba(255,255,255,.25);
  display: flex; align-items: center; justify-content: center;
  font-size: 22px; transition: all .18s;
}
.clip-card:hover .feed-play-inner {
  background: ${T.accent}; border-color: ${T.accent};
  box-shadow: 0 0 32px ${T.accent}70; transform: scale(1.08);
}

/* GIF loop badge */
.feed-gif-playing {
  position: absolute; bottom: 10px; left: 11px;
  background: rgba(0,229,255,.2); border: 1px solid rgba(0,229,255,.5);
  color: #00e5ff; font-size: 9px; font-weight: 800; letter-spacing: 1.5px;
  padding: 2px 7px; border-radius: 4px; animation: gifPulse 1.5s ease-in-out infinite;
}
@keyframes gifPulse { 0%,100%{opacity:1} 50%{opacity:.6} }

/* Duration / views overlays */
.feed-duration {
  position: absolute; bottom: 10px; right: 11px;
  background: rgba(0,0,0,.8); font-size: 11px; padding: 2px 7px;
  border-radius: 5px; font-family: 'JetBrains Mono', monospace; color: #fff;
}
.feed-views {
  position: absolute; bottom: 10px; left: 11px;
  background: rgba(0,0,0,.8); font-size: 11px;
  padding: 2px 8px; border-radius: 5px; color: rgba(255,255,255,.8);
}

/* Caption text */
.feed-caption {
  font-size: 13.5px; color: rgba(255,255,255,.75); line-height: 1.55;
  padding: 10px 15px 6px;
}
.feed-caption .feed-hashtag { color: ${T.accent}; font-weight: 600; }

/* Like animation */
@keyframes likeHeart { 0%{transform:scale(1)} 25%{transform:scale(1.4)} 50%{transform:scale(.95)} 100%{transform:scale(1)} }
.feed-liked { animation: likeHeart .35s ease; }

/* DEV UPDATE CARD */
.dev-update-card {
  background: linear-gradient(135deg, #0b0e1c, #0f1226);
  border: 1px solid ${T.purple}50; border-radius: 16px; padding: 18px;
  position: relative; overflow: hidden; margin-bottom: 16px; cursor: pointer;
  transition: all .18s; animation: itemIn .3s ease both;
}
.dev-update-card:hover { border-color: ${T.purple}90; transform: translateY(-2px); box-shadow: 0 14px 44px #00000070; }
.dev-update-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, var(--p), var(--a));
}
.dev-update-card::after {
  content: ''; position: absolute; top: -80px; right: -80px; width: 200px; height: 200px;
  border-radius: 50%; background: ${T.purple}08; pointer-events: none;
}
.duc-label {
  display: inline-flex; align-items: center; gap: 5px; background: ${T.purpleLo};
  border: 1px solid ${T.purple}44; border-radius: 6px; padding: 3px 9px;
  font-size: 10px; font-weight: 700; color: var(--p); text-transform: uppercase;
  letter-spacing: .8px; margin-bottom: 12px;
}
.duc-title {
  font-family: 'Syne', sans-serif; font-weight: 700; font-size: 19px;
  margin-bottom: 7px; line-height: 1.2; letter-spacing: -.2px;
}
.duc-body { font-size: 13px; color: ${T.textMid}; line-height: 1.65; margin-bottom: 13px; }
.duc-stats { display: flex; gap: 16px; }
.duc-stat { font-size: 12px; color: ${T.textDim}; display: flex; align-items: center; gap: 5px; }

/* -- LIVE BADGE -- */
.live-badge {
  display: inline-flex; align-items: center; gap: 4px;
  background: ${T.redLo}; border: 1px solid ${T.red}44; border-radius: 5px;
  padding: 2px 7px; font-size: 10px; font-weight: 700; color: var(--r); letter-spacing: .3px;
}
.live-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--r); animation: blink 1.1s ease-in-out infinite; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:.15} }
@keyframes wfGlow {
  0%,100% { box-shadow: 0 0 0 0 rgba(192,132,252,0), 0 0 0 0 rgba(91,200,255,0); border-color: rgba(192,132,252,.3); }
  40%     { box-shadow: 0 0 12px 3px rgba(192,132,252,.35), 0 0 22px 6px rgba(91,200,255,.15); border-color: rgba(192,132,252,.8); }
  60%     { box-shadow: 0 0 14px 4px rgba(192,132,252,.3), 0 0 26px 8px rgba(91,200,255,.12); border-color: rgba(192,132,252,.7); }
}

/* -- PROFILE PAGE -- */
.profile-hero {
  position: relative; height: 200px; overflow: hidden; flex-shrink: 0;
  background: linear-gradient(135deg, ${T.deep}, #0d0a2a, #0a1a1a);
}
.profile-hero-grid {
  position: absolute; inset: 0; opacity: .06;
  background-image: linear-gradient(${T.accent} 1px, transparent 1px), linear-gradient(90deg, ${T.accent} 1px, transparent 1px);
  background-size: 40px 40px;
}
.profile-hero-glow {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 50% 80% at 30% 50%, ${T.purple}20 0%, transparent 60%),
              radial-gradient(ellipse 40% 70% at 70% 40%, ${T.accent}15 0%, transparent 60%);
}
.profile-hero-content {
  position: absolute; bottom: 0; left: 0; right: 0; padding: 0 28px 0;
  display: flex; align-items: flex-end; gap: 18px;
}
.profile-avatar-wrap { position: relative; margin-bottom: -24px; flex-shrink: 0; }
.profile-avatar {
  width: 88px; height: 88px; border-radius: 50%;
  background: linear-gradient(135deg, var(--p), var(--a));
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 32px; color: #fff;
  border: 3px solid ${T.bg};
  box-shadow: 0 0 0 2px var(--a), 0 8px 32px ${T.accent}35;
}
.profile-avatar-badge {
  position: absolute; bottom: 4px; right: 0; background: var(--a); border-radius: 99px;
  padding: 2px 7px; font-size: 10px; font-weight: 700; color: #000;
  border: 2px solid ${T.bg}; white-space: nowrap;
}
.profile-hero-info { padding-bottom: 14px; }
.profile-name { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 22px; letter-spacing: -.3px; }
.profile-handle { font-size: 13px; color: ${T.textDim}; margin-top: 2px; }

.profile-body { padding: 36px 28px 24px; }
.profile-bio-row { display: flex; align-items: flex-start; gap: 20px; margin-bottom: 22px; flex-wrap: wrap; }
.profile-bio { font-size: 14px; color: ${T.textMid}; line-height: 1.65; flex: 1; min-width: 200px; }
.profile-stats { display: flex; gap: 24px; flex-shrink: 0; }
.pstat { text-align: center; }
.pstat-num { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 20px; color: ${T.text}; }
.pstat-lbl { font-size: 11px; color: ${T.textDim}; margin-top: 1px; }

/* -- PLATFORM LINKS -- */
.platforms-section { margin-bottom: 24px; }
.section-title {
  font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
  color: ${T.textDim}; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;
}
.section-title::after { content: ''; flex: 1; height: 1px; background: ${T.border}; }

.platform-grid { display: flex; gap: 10px; flex-wrap: wrap; }
.platform-chip {
  display: flex; align-items: center; gap: 9px; padding: 10px 14px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 11px;
  cursor: pointer; transition: all .15s; min-width: 160px; flex: 1;
}
.platform-chip:hover { border-color: var(--chip-color); box-shadow: 0 0 0 1px var(--chip-color), 0 4px 16px color-mix(in srgb, var(--chip-color) 15%, transparent); }
.platform-chip.linked { border-color: var(--chip-color); background: color-mix(in srgb, var(--chip-color) 8%, ${T.card}); }
.platform-icon { font-size: 20px; flex-shrink: 0; }
.platform-info { flex: 1; min-width: 0; }
.platform-name { font-size: 12px; font-weight: 700; color: ${T.text}; }
.platform-handle { font-size: 11px; color: ${T.textDim}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.platform-status { font-size: 10px; font-weight: 700; margin-left: auto; flex-shrink: 0; padding: 2px 7px; border-radius: 99px; }
.platform-status.connected { background: ${T.greenLo}; color: var(--g); border: 1px solid ${T.green}44; }
.platform-status.add { background: ${T.accentLo}; color: var(--a); border: 1px solid ${T.accent}44; cursor: pointer; }


/* -- SOCIAL LINKS -- */
.social-grid { display: flex; gap: 8px; flex-wrap: wrap; }
.social-chip {
  display: flex; align-items: center; gap: 7px; padding: 7px 12px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 9px;
  cursor: pointer; transition: all .14s; font-size: 12px; font-weight: 600;
}
.social-chip:hover { border-color: var(--sc); color: var(--sc); }
.social-chip.linked { color: var(--sc); border-color: var(--sc); }

/* -- COMMUNITIES -- */
.communities-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; }
.community-card {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 14px;
  overflow: hidden; cursor: pointer; transition: all .16s;
}
.community-card:hover { border-color: ${T.borderHi}; transform: translateY(-2px); box-shadow: 0 10px 32px #00000060; }
.community-banner {
  height: 70px; display: flex; align-items: center; justify-content: center;
  font-size: 36px; position: relative; overflow: hidden;
}
.community-banner::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(to bottom, transparent, ${T.card}88);
}
.community-body { padding: 11px 12px; }
.community-name { font-size: 13.5px; font-weight: 700; margin-bottom: 3px; }
.community-desc { font-size: 11px; color: ${T.textDim}; line-height: 1.5; margin-bottom: 8px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.community-meta { display: flex; align-items: center; justify-content: space-between; }
.community-members { font-size: 11px; color: ${T.textMid}; font-weight: 500; }
.community-tags { display: flex; gap: 4px; }
.ctag { font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 4px; }
.join-btn {
  font-size: 11px; font-weight: 700; padding: 4px 11px; border-radius: 7px;
  border: none; cursor: pointer; transition: all .14s;
  background: var(--a); color: #000;
}
.join-btn:hover { filter: brightness(1.1); }
.join-btn.joined { background: ${T.greenLo}; color: var(--g); border: 1px solid ${T.green}44; }

/* -- CREATE COMMUNITY CARD -- */
.create-community {
  background: ${T.card}; border: 2px dashed ${T.border}; border-radius: 14px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 28px 16px; cursor: pointer; transition: all .16s; min-height: 160px;
  text-align: center;
}
.create-community:hover { border-color: var(--a); background: ${T.accentLo}; }
.create-community-icon { font-size: 28px; margin-bottom: 8px; }
.create-community-title { font-size: 13px; font-weight: 700; color: ${T.text}; margin-bottom: 3px; }
.create-community-desc { font-size: 11px; color: ${T.textDim}; }

/* -- RIGHT PANEL -- */
.right-panel {
  width: 264px; min-width: 264px; background: ${T.surface};
  border-left: 1px solid ${T.border}; overflow-y: auto;
  display: flex; flex-direction: column;
}
.rp-section { padding: 16px; border-bottom: 1px solid ${T.border}; }
.rp-title {
  font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
  color: ${T.textDim}; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between;
}
.rp-link { font-size: 11px; color: var(--a); cursor: pointer; font-weight: 600;
  text-transform: none; letter-spacing: 0; }

/* -- AI WIDGET -- */
/* -- GUILDGUIDE -- */

/* Mage orb  -  pulsing arcane sigil */
.gg-orb {
  width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; position: relative;
  background: radial-gradient(circle at 35% 35%, #c084fc, #7c3aed 50%, #312e81);
  display: flex; align-items: center; justify-content: center; font-size: 16px;
  box-shadow: 0 0 0 1px #7c3aed88, 0 0 20px #7c3aed50, 0 0 40px #7c3aed20;
  animation: ggPulse 3s ease-in-out infinite;
}
.gg-orb::before {
  content: ''; position: absolute; inset: -3px; border-radius: 50%;
  background: conic-gradient(from 0deg, #c084fc, #00e5ff, #9d6eff, #c084fc);
  mask: radial-gradient(circle, transparent 60%, black 61%);
  -webkit-mask: radial-gradient(circle, transparent 60%, black 61%);
  animation: ggSpin 4s linear infinite;
}
@keyframes ggPulse {
  0%,100% { box-shadow: 0 0 0 1px #7c3aed88, 0 0 20px #7c3aed50, 0 0 40px #7c3aed20; }
  50%      { box-shadow: 0 0 0 1px #c084fc99, 0 0 30px #7c3aed80, 0 0 60px #7c3aed35; }
}
@keyframes ggSpin { to { transform: rotate(360deg); } }

/* full-page shell */
.gg-shell {
  display: flex; height: 100%; overflow: hidden;
}
.gg-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; background: ${T.bg}; }
.gg-aside { width: 280px; min-width: 280px; border-left: 1px solid ${T.border}; background: ${T.surface}; overflow-y: auto; }

/* masthead */
.gg-masthead {
  position: relative; overflow: hidden; flex-shrink: 0;
  background: linear-gradient(135deg, #0a0520 0%, #0d0a2a 40%, #080d20 100%);
  border-bottom: 1px solid #2d1f6644;
  padding: 22px 28px 20px;
}
.gg-masthead-grid {
  position: absolute; inset: 0; opacity: .035; pointer-events: none;
  background-image: linear-gradient(#9d6eff 1px, transparent 1px),
                    linear-gradient(90deg, #9d6eff 1px, transparent 1px);
  background-size: 28px 28px;
}
.gg-masthead-glow {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 35% 100% at 8% 50%, #7c3aed28 0%, transparent 60%),
    radial-gradient(ellipse 25% 80% at 92% 50%, #00e5ff14 0%, transparent 55%);
}
.gg-masthead-content { position: relative; z-index: 1; display: flex; align-items: center; gap: 16px; }
.gg-masthead-text { flex: 1; }
.gg-masthead-name {
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 22px;
  letter-spacing: -.3px; color: ${T.text};
  display: flex; align-items: center; gap: 10px;
}
.gg-masthead-name .rune {
  font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 99px;
  background: #7c3aed22; border: 1px solid #7c3aed66; color: #c084fc;
  letter-spacing: 1px; text-transform: uppercase;
}
.gg-masthead-sub { font-size: 12px; color: ${T.textDim}; margin-top: 4px; line-height: 1.5; font-style: italic; }

/* rune prompts bar */
.gg-runes {
  display: flex; gap: 7px; padding: 12px 20px;
  border-bottom: 1px solid ${T.border}; overflow-x: auto; flex-shrink: 0;
}
.gg-runes::-webkit-scrollbar { display: none; }
.gg-rune {
  display: flex; align-items: center; gap: 6px; padding: 6px 13px; border-radius: 99px;
  font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap;
  border: 1px solid #2d1f6666; color: #c084fc; background: #7c3aed0d;
  transition: all .14s;
}
.gg-rune:hover { background: #7c3aed22; border-color: #7c3aed88; transform: translateY(-1px); }

/* conversation */
.gg-convo { flex: 1; overflow-y: auto; padding: 20px 24px; display: flex; flex-direction: column; gap: 16px; }
.gg-convo::-webkit-scrollbar { width: 3px; }
.gg-convo::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 2px; }

/* guide message */
.gg-msg-guide { display: flex; gap: 12px; align-items: flex-start; animation: itemIn .3s ease; }
.gg-msg-guide-orb {
  width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0;
  background: radial-gradient(circle at 35% 35%, #c084fc, #7c3aed 60%, #312e81);
  display: flex; align-items: center; justify-content: center; font-size: 13px;
  box-shadow: 0 0 12px #7c3aed50; margin-top: 2px;
}
.gg-msg-bubble {
  background: linear-gradient(135deg, #0d0a2a, #0a0820);
  border: 1px solid #2d1f6666; border-radius: 14px; border-top-left-radius: 3px;
  padding: 13px 16px; max-width: 86%; font-size: 13.5px; color: ${T.text}; line-height: 1.65;
}
.gg-msg-bubble .gg-cite {
  display: flex; align-items: center; gap: 8px; margin-top: 11px; padding: 9px 12px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 10px;
  cursor: pointer; transition: all .14s;
}
.gg-msg-bubble .gg-cite:hover { border-color: #7c3aed88; background: #7c3aed0d; }
.gg-cite-avatar { width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: #fff; flex-shrink: 0; }
.gg-cite-info { flex: 1; min-width: 0; }
.gg-cite-name { font-size: 11px; font-weight: 700; color: ${T.text}; }
.gg-cite-detail { font-size: 10px; color: ${T.textDim}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.gg-cite-arrow { font-size: 12px; color: #c084fc; flex-shrink: 0; }

.gg-msg-bubble .gg-action-row {
  display: flex; gap: 7px; margin-top: 12px; flex-wrap: wrap;
}
.gg-action-chip {
  display: flex; align-items: center; gap: 5px; padding: 5px 12px; border-radius: 99px;
  font-size: 11px; font-weight: 600; cursor: pointer; transition: all .14s;
  background: #7c3aed18; border: 1px solid #7c3aed55; color: #c084fc;
}
.gg-action-chip:hover { background: #7c3aed30; border-color: #7c3aed99; }
.gg-action-chip.primary { background: #7c3aed; color: #fff; border-color: #7c3aed; }
.gg-action-chip.primary:hover { filter: brightness(1.15); }

/* typing indicator */
.gg-typing { display: flex; gap: 12px; align-items: center; }
.gg-typing-dots { display: flex; gap: 4px; padding: 13px 16px; background: linear-gradient(135deg,#0d0a2a,#0a0820); border: 1px solid #2d1f6666; border-radius: 14px; border-top-left-radius: 3px; }
.gg-dot { width: 7px; height: 7px; border-radius: 50%; background: #7c3aed; animation: ggDot 1.4s ease-in-out infinite; }
.gg-dot:nth-child(2) { animation-delay: .2s; background: #9d6eff; }
.gg-dot:nth-child(3) { animation-delay: .4s; background: #c084fc; }
@keyframes ggDot { 0%,80%,100% { transform: scale(.7); opacity: .4; } 40% { transform: scale(1); opacity: 1; } }

/* user message */
.gg-msg-user { display: flex; justify-content: flex-end; animation: itemIn .2s ease; }
.gg-msg-user-bubble {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 14px; border-bottom-right-radius: 3px;
  padding: 11px 14px; max-width: 80%; font-size: 13px; color: ${T.textMid}; line-height: 1.6;
}

/* input bar */
.gg-input-bar {
  padding: 14px 20px; border-top: 1px solid ${T.border}; flex-shrink: 0;
  background: ${T.surface}; display: flex; gap: 10px; align-items: center;
}
.gg-input {
  flex: 1; background: ${T.card}; border: 1px solid ${T.border}; border-radius: 12px;
  padding: 11px 15px; color: ${T.text}; font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 13px; outline: none; transition: all .14s;
}
.gg-input:focus { border-color: #7c3aed88; box-shadow: 0 0 0 3px #7c3aed18; }
.gg-input::placeholder { color: ${T.textDim}; font-style: italic; }
.gg-send {
  width: 40px; height: 40px; border-radius: 10px; border: none; cursor: pointer;
  background: linear-gradient(135deg, #7c3aed, #9d6eff);
  color: #fff; font-size: 16px; display: flex; align-items: center; justify-content: center;
  transition: all .14s; flex-shrink: 0;
  box-shadow: 0 4px 16px #7c3aed40;
}
.gg-send:hover { filter: brightness(1.12); transform: translateY(-1px); box-shadow: 0 6px 20px #7c3aed55; }

/* aside sections */
.gg-aside-sec { padding: 14px 16px; border-bottom: 1px solid ${T.border}; }
.gg-aside-title { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: ${T.textDim}; margin-bottom: 11px; }
.gg-history-row {
  display: flex; align-items: flex-start; gap: 8px; padding: 8px 0;
  border-bottom: 1px solid ${T.border}88; cursor: pointer; transition: all .12s;
}
.gg-history-row:last-child { border-bottom: none; }
.gg-history-row:hover .gg-history-q { color: #c084fc; }
.gg-history-icon { font-size: 14px; flex-shrink: 0; margin-top: 1px; }
.gg-history-q { font-size: 12px; font-weight: 500; color: ${T.textMid}; line-height: 1.4; transition: color .12s; }
.gg-history-time { font-size: 10px; color: ${T.textDim}; white-space: nowrap; margin-top: 2px; }
.gg-topic-chip {
  display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 99px;
  font-size: 11px; font-weight: 600; cursor: pointer; margin: 0 4px 6px 0;
  border: 1px solid ${T.border}; color: ${T.textMid}; transition: all .12s;
}
.gg-topic-chip:hover { border-color: #7c3aed88; color: #c084fc; }

/* miniwidget (right panel) */
.gg-widget {
  background: ${T.card}; border: 1px solid #2d1f6644; border-radius: 12px; overflow: hidden;
  position: relative;
}
.gg-widget::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, #7c3aed, #c084fc, transparent);
}
.gg-widget-head {
  padding: 10px 12px; display: flex; align-items: center; gap: 9px;
  background: linear-gradient(90deg, #7c3aed0d, #9d6eff08);
  border-bottom: 1px solid #2d1f6644;
}
.gg-widget-orb {
  width: 24px; height: 24px; border-radius: 50%; flex-shrink: 0;
  background: radial-gradient(circle at 35% 35%, #c084fc, #7c3aed 60%, #312e81);
  display: flex; align-items: center; justify-content: center; font-size: 11px;
  box-shadow: 0 0 10px #7c3aed55; animation: ggPulse 3s ease-in-out infinite;
}
.gg-widget-name { font-size: 12px; font-weight: 700; color: #c084fc; }
.gg-widget-status { font-size: 10px; color: ${T.textDim}; font-style: italic; }
.gg-widget-msgs { padding: 9px 10px; max-height: 160px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; }
.gg-widget-msgs::-webkit-scrollbar { display: none; }
.gg-widget-bub { padding: 7px 10px; border-radius: 9px; font-size: 12px; line-height: 1.55; max-width: 94%; }
.gg-widget-bub.bot { background: #7c3aed12; color: ${T.text}; border: 1px solid #2d1f6644; border-bottom-left-radius: 2px; font-style: italic; }
.gg-widget-bub.user { background: ${T.deep}; color: ${T.textMid}; border-bottom-right-radius: 2px; align-self: flex-end; }
.gg-widget-input-row { padding: 7px 9px; border-top: 1px solid #2d1f6644; display: flex; gap: 6px; }
.gg-widget-input {
  flex: 1; background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 8px;
  padding: 6px 9px; color: ${T.text}; font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 12px; outline: none; transition: all .13s;
}
.gg-widget-input:focus { border-color: #7c3aed66; }
.gg-widget-input::placeholder { color: ${T.textDim}; font-style: italic; }
.gg-widget-send {
  background: linear-gradient(135deg, #7c3aed, #9d6eff); color: #fff; border: none;
  border-radius: 8px; padding: 6px 11px; cursor: pointer; font-size: 13px; font-weight: 700;
  transition: all .13s; box-shadow: 0 2px 10px #7c3aed40;
}
.gg-widget-send:hover { filter: brightness(1.1); }

/* -- TRENDING -- */
.trend-row {
  display: flex; align-items: center; gap: 10px; padding: 8px 0;
  border-bottom: 1px solid ${T.border}; cursor: pointer; transition: all .12s;
}
.trend-row:last-child { border-bottom: none; }
.trend-row:hover .trend-name { color: var(--a); }
.trend-num { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 22px; color: ${T.border}; min-width: 24px; }
.trend-name { font-size: 12.5px; font-weight: 600; transition: color .12s; }
.trend-count { font-size: 11px; color: ${T.textDim}; margin-top: 1px; }
.trend-arrow { font-size: 12px; color: var(--a); margin-left: auto; }

/* -- SHOP MINI -- */
.coins-display {
  display: flex; align-items: center; gap: 9px; padding: 9px 12px;
  background: ${T.deep}; border: 1px solid ${T.goldLo}; border-radius: 10px; margin-bottom: 10px;
}
.coins-amount { font-family: 'JetBrains Mono', monospace; font-weight: 600; font-size: 15px; color: var(--gold); flex: 1; }
.shop-mini-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.shop-mini-item {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 10px;
  padding: 10px 9px; text-align: center; cursor: pointer; transition: all .15s;
}
.shop-mini-item:hover { border-color: ${T.gold}80; transform: translateY(-1px); }
.shop-mini-item.featured { border-color: ${T.gold}55; background: ${T.goldLo}; }
.smi-emoji { font-size: 24px; margin-bottom: 4px; }
.smi-name { font-size: 11px; font-weight: 600; margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.smi-game { font-size: 10px; color: ${T.textDim}; margin-bottom: 3px; }
.smi-price { font-size: 11px; color: var(--gold); font-family: 'JetBrains Mono', monospace; font-weight: 600; }

/* -- DISCUSSIONS -- */
.discuss-layout { display: flex; gap: 0; height: 100%; overflow: hidden; }
.discuss-main { flex: 1; overflow-y: auto; min-width: 0; }
.discuss-sidebar { width: 252px; min-width: 252px; border-left: 1px solid ${T.border}; overflow-y: auto; background: ${T.surface}; }

.discuss-filters {
  padding: 14px 20px 0; display: flex; align-items: center; gap: 8px;
  border-bottom: 1px solid ${T.border}; overflow-x: auto; flex-shrink: 0;
}
.discuss-filters::-webkit-scrollbar { display: none; }
.filter-chip {
  display: flex; align-items: center; gap: 5px; padding: 6px 13px; border-radius: 99px;
  font-size: 12px; font-weight: 600; cursor: pointer; transition: all .13s; white-space: nowrap;
  border: 1px solid ${T.border}; color: ${T.textDim}; background: none; margin-bottom: 14px;
}
.filter-chip:hover { border-color: ${T.borderHi}; color: ${T.text}; }
.filter-chip.active { background: ${T.accentLo}; border-color: ${T.accent}55; color: var(--a); }

.discuss-list { padding: 12px 20px; display: flex; flex-direction: column; gap: 2px; max-width: 740px; }

.dt-row {
  display: flex; gap: 0; background: ${T.card}; border: 1px solid ${T.border};
  border-radius: 13px; overflow: hidden; cursor: pointer;
  transition: all .15s; animation: itemIn .28s ease both;
}
.dt-row:hover { border-color: ${T.borderHi}; box-shadow: 0 6px 24px #00000050; transform: translateY(-1px); }
.dt-row + .dt-row { margin-top: 8px; }
.dt-row:nth-child(1){animation-delay:.03s} .dt-row:nth-child(2){animation-delay:.07s}
.dt-row:nth-child(3){animation-delay:.11s} .dt-row:nth-child(4){animation-delay:.15s}
.dt-row:nth-child(5){animation-delay:.19s} .dt-row:nth-child(6){animation-delay:.23s}

.dt-vote {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 3px; padding: 14px 12px; border-right: 1px solid ${T.border};
  min-width: 54px; background: ${T.deep}; flex-shrink: 0;
}
.vote-up, .vote-down {
  background: none; border: none; cursor: pointer; padding: 4px 6px; border-radius: 6px;
  font-size: 13px; color: ${T.textDim}; transition: all .12s; line-height: 1;
}
.vote-up:hover { color: var(--a); background: ${T.accentLo}; }
.vote-down:hover { color: var(--r); background: ${T.redLo}; }
.vote-up.on { color: var(--a); }
.vote-down.on { color: var(--r); }
.vote-num {
  font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 600;
  color: ${T.textMid}; min-width: 28px; text-align: center;
}
.vote-num.up { color: var(--a); }
.vote-num.down { color: var(--r); }

.dt-body { flex: 1; padding: 13px 15px; min-width: 0; }
.dt-top { display: flex; align-items: center; gap: 7px; margin-bottom: 6px; flex-wrap: wrap; }
.dt-flair {
  font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 5px;
  letter-spacing: .3px; flex-shrink: 0;
}
.dt-game-tag {
  font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 5px;
  color: ${T.textDim}; background: ${T.deep}; border: 1px solid ${T.border}; flex-shrink: 0;
}
.dt-pinned { font-size: 10px; color: var(--gold); font-weight: 700; flex-shrink: 0; }
.dt-title { font-size: 14px; font-weight: 600; line-height: 1.45; margin-bottom: 8px; color: ${T.text}; }
.dt-title:hover { color: var(--a); }
.dt-excerpt { font-size: 12px; color: ${T.textDim}; line-height: 1.55; margin-bottom: 9px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.dt-meta { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.dt-author { display: flex; align-items: center; gap: 6px; }
.dt-avatar { width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: #fff; flex-shrink: 0; }
.dt-author-name { font-size: 12px; font-weight: 600; color: ${T.textMid}; }
.dt-author-name .role-tag { font-size: 9px; font-weight: 700; padding: 1px 4px; border-radius: 3px; margin-left: 4px; }
.dt-stat { font-size: 11px; color: ${T.textDim}; display: flex; align-items: center; gap: 4px; }
.dt-time { font-size: 11px; color: ${T.textDim}; margin-left: auto; white-space: nowrap; }

/* -- THREAD VIEW -- */
.thread-view { padding: 18px 20px; max-width: 740px; animation: itemIn .25s ease; }
.thread-back {
  display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600;
  color: ${T.textDim}; cursor: pointer; margin-bottom: 16px; transition: color .12s; padding: 6px 0;
}
.thread-back:hover { color: var(--a); }

.thread-post {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 14px; overflow: hidden;
  margin-bottom: 16px;
}
.thread-post-header { padding: 16px 18px 14px; border-bottom: 1px solid ${T.border}; }
.thread-post-top { display: flex; align-items: flex-start; gap: 12px; }
.thread-post-vote { display: flex; flex-direction: column; align-items: center; gap: 4px; flex-shrink: 0; padding-top: 2px; }
.thread-post-content { flex: 1; min-width: 0; }
.thread-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; line-height: 1.3; letter-spacing: -.2px; margin-bottom: 10px; }
.thread-body-text { font-size: 13.5px; color: ${T.textMid}; line-height: 1.7; }
.thread-post-meta { display: flex; align-items: center; gap: 12px; padding: 11px 18px; flex-wrap: wrap; }
.thread-action-btn {
  display: flex; align-items: center; gap: 5px; padding: 6px 10px; border-radius: 7px;
  border: none; cursor: pointer; background: none;
  font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 600;
  color: ${T.textDim}; transition: all .12s;
}
.thread-action-btn:hover { background: ${T.surface}; color: var(--a); }
.thread-action-btn.active { color: var(--a); }

.comments-section { margin-bottom: 8px; }
.comments-header { font-size: 13px; font-weight: 700; color: ${T.textMid}; margin-bottom: 12px; padding: 0 2px; }

.comment-compose {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 12px;
  padding: 13px 15px; margin-bottom: 16px; transition: border-color .13s;
}
.comment-compose:focus-within { border-color: ${T.accent}55; }
.comment-compose-input {
  width: 100%; background: none; border: none; outline: none; color: ${T.text};
  font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; resize: none;
  min-height: 60px; line-height: 1.55;
}
.comment-compose-input::placeholder { color: ${T.textDim}; }
.comment-compose-footer { display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-top: 10px; border-top: 1px solid ${T.border}; padding-top: 10px; }

.comment-item { display: flex; gap: 11px; padding: 12px 0; border-bottom: 1px solid ${T.border}88; }
.comment-item:last-child { border-bottom: none; }
.comment-avatar { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; color: #fff; flex-shrink: 0; margin-top: 2px; }
.comment-body { flex: 1; min-width: 0; }
.comment-meta { display: flex; align-items: center; gap: 7px; margin-bottom: 5px; }
.comment-author { font-size: 12px; font-weight: 700; }
.comment-time { font-size: 11px; color: ${T.textDim}; }
.comment-text { font-size: 13px; color: ${T.textMid}; line-height: 1.6; }
.comment-actions { display: flex; gap: 2px; margin-top: 7px; }
.comment-act {
  display: flex; align-items: center; gap: 4px; padding: 4px 8px; border-radius: 6px;
  border: none; background: none; cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 600;
  color: ${T.textDim}; transition: all .12s;
}
.comment-act:hover { background: ${T.surface}; color: var(--a); }
.comment-act.liked { color: var(--a); }

.reply-thread { margin-left: 39px; border-left: 2px solid ${T.border}; padding-left: 14px; }

/* -- DISCUSS SIDEBAR -- */
.ds-section { padding: 14px 16px; border-bottom: 1px solid ${T.border}; }
.ds-title { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: ${T.textDim}; margin-bottom: 10px; }
.ds-stat-row { display: flex; justify-content: space-between; margin-bottom: 10px; }
.ds-stat-item { text-align: center; }
.ds-stat-num { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; }
.ds-stat-label { font-size: 10px; color: ${T.textDim}; margin-top: 1px; }
.ds-tag-cloud { display: flex; flex-wrap: wrap; gap: 6px; }
.ds-tag {
  font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 99px;
  background: ${T.card}; border: 1px solid ${T.border}; color: ${T.textMid};
  cursor: pointer; transition: all .12s;
}
.ds-tag:hover { border-color: var(--a); color: var(--a); }
.ds-active-row { display: flex; align-items: center; gap: 8px; padding: 7px 0; border-bottom: 1px solid ${T.border}; cursor: pointer; }
.ds-active-row:last-child { border-bottom: none; }
.ds-active-num { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; color: ${T.border}; min-width: 22px; }
.ds-active-title { font-size: 12px; font-weight: 600; line-height: 1.4; flex: 1; }
.ds-active-title:hover { color: var(--a); }
.ds-active-comments { font-size: 10px; color: ${T.textDim}; white-space: nowrap; }

/* -- LEADERBOARDS -- */
.lb-shell { display: flex; height: 100%; overflow: hidden; }
.lb-main  { flex: 1; overflow-y: auto; min-width: 0; }
.lb-aside { width: 264px; min-width: 264px; border-left: 1px solid ${T.border}; overflow-y: auto; background: ${T.surface}; }

/* hero banner */
.lb-hero {
  position: relative; overflow: hidden;
  padding: 28px 24px 22px; border-bottom: 1px solid ${T.border};
  background: linear-gradient(135deg, ${T.deep}, #0d0a22, #050f18);
}
.lb-hero-grid {
  position: absolute; inset: 0; opacity: .04; pointer-events: none;
  background-image: linear-gradient(${T.accent} 1px, transparent 1px),
                    linear-gradient(90deg, ${T.accent} 1px, transparent 1px);
  background-size: 44px 44px;
}
.lb-hero-glow {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(ellipse 50% 100% at 80% 50%, ${T.gold}14 0%, transparent 60%),
              radial-gradient(ellipse 40% 80% at 10% 50%, ${T.purple}10 0%, transparent 55%);
}
.lb-hero-content { position: relative; z-index: 1; display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
.lb-hero-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 26px; letter-spacing: -.4px; line-height: 1.1; }
.lb-hero-sub { font-size: 13px; color: ${T.textMid}; margin-top: 4px; line-height: 1.5; }
.lb-hero-stats { display: flex; gap: 20px; margin-left: auto; flex-shrink: 0; }
.lb-hero-stat { text-align: center; }
.lb-hero-stat-num { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 20px; }
.lb-hero-stat-label { font-size: 10px; color: ${T.textDim}; letter-spacing: .5px; text-transform: uppercase; margin-top: 2px; }

/* scope tabs */
.lb-scope-bar {
  display: flex; gap: 0; padding: 0 24px;
  border-bottom: 1px solid ${T.border}; overflow-x: auto; flex-shrink: 0;
}
.lb-scope-bar::-webkit-scrollbar { display: none; }
.lb-scope-tab {
  padding: 10px 16px; font-size: 13px; font-weight: 600; cursor: pointer;
  color: ${T.textDim}; border-bottom: 2px solid transparent; transition: all .13s; white-space: nowrap;
}
.lb-scope-tab:hover { color: ${T.text}; }
.lb-scope-tab.active { color: var(--a); border-bottom-color: var(--a); }

/* category pills */
.lb-cat-bar {
  display: flex; gap: 8px; padding: 14px 24px;
  border-bottom: 1px solid ${T.border}; overflow-x: auto; flex-shrink: 0; align-items: center;
}
.lb-cat-bar::-webkit-scrollbar { display: none; }
.lb-cat-pill {
  display: flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 99px;
  font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap;
  border: 1px solid ${T.border}; color: ${T.textDim}; transition: all .13s; background: none;
}
.lb-cat-pill:hover { border-color: ${T.borderHi}; color: ${T.text}; }
.lb-cat-pill.active { background: ${T.accentLo}; border-color: ${T.accent}55; color: var(--a); }
.lb-period { font-size: 11px; color: ${T.textDim}; margin-left: auto; display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
.lb-period select {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 7px;
  color: ${T.text}; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px;
  padding: 4px 8px; outline: none; cursor: pointer;
}

/* podium */
.lb-podium { display: flex; align-items: flex-end; justify-content: center; gap: 12px; padding: 28px 24px 0; }
.podium-slot { display: flex; flex-direction: column; align-items: center; gap: 0; }
.podium-avatar-wrap { position: relative; margin-bottom: 10px; }
.podium-avatar {
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-weight: 800; color: #fff; font-family: 'Syne', sans-serif;
  border: 3px solid transparent;
}
.podium-crown { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); font-size: 18px; }
.podium-rank-badge {
  position: absolute; bottom: -4px; right: -4px; width: 22px; height: 22px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800;
  border: 2px solid ${T.bg};
}
.podium-name { font-size: 12px; font-weight: 700; text-align: center; margin-bottom: 2px; }
.podium-score { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: ${T.textDim}; margin-bottom: 8px; }
.podium-block {
  width: 100%; border-radius: 10px 10px 0 0; display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 20px; color: rgba(255,255,255,.35);
}

/* table */
.lb-table { padding: 0 24px 24px; }
.lb-table-header {
  display: flex; align-items: center; padding: 10px 14px; margin-bottom: 2px;
  font-size: 10px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: ${T.textDim};
}
.lb-row {
  display: flex; align-items: center; padding: 11px 14px; border-radius: 11px;
  cursor: pointer; transition: all .13s; gap: 12px; margin-bottom: 3px;
  border: 1px solid transparent;
  animation: itemIn .3s ease both;
}
.lb-row:hover { background: ${T.card}; border-color: ${T.border}; }
.lb-row.me { background: ${T.accentLo}; border-color: ${T.accent}44; }
.lb-row.me:hover { background: ${T.accentLo}; border-color: ${T.accent}77; }
.lb-rank { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 16px; min-width: 32px; text-align: center; }
.lb-rank.gold-rank { color: ${T.gold}; }
.lb-rank.silver-rank { color: #c0cfe0; }
.lb-rank.bronze-rank { color: ${T.orange}; }
.lb-row-avatar { width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #fff; }
.lb-row-info { flex: 1; min-width: 0; }
.lb-row-name { font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 7px; }
.lb-row-sub { font-size: 11px; color: ${T.textDim}; margin-top: 1px; }
.lb-row-badge { font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 5px; flex-shrink: 0; }
.lb-row-score { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; min-width: 70px; text-align: right; color: ${T.text}; }
.lb-row-delta { font-size: 11px; font-weight: 700; min-width: 36px; text-align: right; flex-shrink: 0; }
.lb-row-delta.up { color: var(--g); }
.lb-row-delta.down { color: var(--r); }
.lb-row-delta.same { color: ${T.textDim}; }
.lb-me-banner {
  margin: 0 24px 16px; padding: 12px 16px; border-radius: 11px;
  background: ${T.accentLo}; border: 1px solid ${T.accent}44;
  display: flex; align-items: center; gap: 12px;
}
.lb-me-banner-label { font-size: 11px; font-weight: 700; color: var(--a); text-transform: uppercase; letter-spacing: 1px; }
.lb-me-banner-rank { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; color: var(--a); }
.lb-me-banner-info { font-size: 12px; color: ${T.textMid}; }

/* aside sections */
.lb-aside-sec { padding: 14px 16px; border-bottom: 1px solid ${T.border}; }
.lb-aside-title { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: ${T.textDim}; margin-bottom: 11px; }
.lb-game-row {
  display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 9px;
  cursor: pointer; transition: all .13s; margin-bottom: 3px; border: 1px solid transparent;
}
.lb-game-row:hover { background: ${T.card}; border-color: ${T.border}; }
.lb-game-row.active { background: ${T.accentLo}; border-color: ${T.accent}44; }
.lb-game-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.lb-game-name { font-size: 12.5px; font-weight: 600; flex: 1; }
.lb-game-count { font-size: 10px; color: ${T.textDim}; font-family: 'JetBrains Mono', monospace; }
.lb-rank-badge {
  display: flex; align-items: center; gap: 8px; padding: 9px 12px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 10px; margin-bottom: 7px;
}
.lb-rank-icon { font-size: 22px; }
.lb-rank-name { font-size: 13px; font-weight: 700; }
.lb-rank-detail { font-size: 11px; color: ${T.textDim}; }
.lb-rank-verified { font-size: 10px; font-weight: 700; margin-left: auto; color: var(--g); }
.mini-bar-wrap { margin-bottom: 3px; }
.mini-bar-label { display: flex; justify-content: space-between; font-size: 11px; color: ${T.textDim}; margin-bottom: 4px; }
.mini-bar-track { height: 4px; background: ${T.border}; border-radius: 99px; overflow: hidden; }
.mini-bar-fill { height: 100%; border-radius: 99px; transition: width .6s ease; }

/* -- PROFILE V2 -- */
.profile-shell { display: flex; height: 100%; overflow: hidden; }
.profile-main  { flex: 1; overflow-y: auto; min-width: 0; }
.profile-aside { width: 280px; min-width: 280px; border-left: 1px solid ${T.border}; overflow-y: auto; background: ${T.surface}; }

/* hero */
.ph2-hero{position:relative;height:220px;overflow:hidden;flex-shrink:0}
.ph2-banner{position:absolute;inset:0;transition:all .4s}
.ph2-banner-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.12) 0%,transparent 30%,${T.bg} 100%)}
.ph2-hero-actions{position:absolute;top:14px;right:18px;display:flex;gap:7px;z-index:2}
.ph2-hero-bottom{position:absolute;bottom:0;left:0;right:0;padding:0 28px;display:flex;align-items:flex-end;gap:20px;z-index:2}
.ph2-avatar-ring{position:relative;margin-bottom:-32px;flex-shrink:0;cursor:pointer}
.ph2-avatar-frame{position:absolute;inset:-5px;border-radius:50%;pointer-events:none;animation:frameSpin 12s linear infinite}
@keyframes frameSpin{to{transform:rotate(360deg)}}
.ph2-avatar-img{width:96px;height:96px;border-radius:50%;position:relative;z-index:1;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;font-size:34px;border:3px solid ${T.bg};box-shadow:0 4px 24px rgba(0,0,0,.5)}
.ph2-avatar-badge{position:absolute;bottom:5px;right:-3px;z-index:2;background:${T.card};border:2px solid ${T.bg};border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:14px}
.ph2-avatar-level{position:absolute;top:-8px;left:50%;transform:translateX(-50%);background:var(--gold);color:#000;font-size:9px;font-weight:800;padding:2px 7px;border-radius:99px;border:2px solid ${T.bg};white-space:nowrap;z-index:2;letter-spacing:.5px}
.ph2-hero-info{padding-bottom:20px;flex:1;min-width:0}
.ph2-name{font-family:'Syne',sans-serif;font-weight:900;font-size:24px;letter-spacing:-.5px;display:flex;align-items:center;gap:10px;text-shadow:0 2px 12px rgba(0,0,0,.6)}
.ph2-handle{font-size:12px;color:${T.textDim};margin-top:5px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ph2-title-badge{font-size:10px;font-weight:700;padding:2px 9px;border-radius:99px;border:1px solid;white-space:nowrap;letter-spacing:.3px}
.xp-bar-wrap{margin-top:10px;max-width:280px}
.xp-bar-labels{display:flex;justify-content:space-between;margin-bottom:5px}
.xp-bar-level{font-size:10px;font-weight:800;color:var(--gold);letter-spacing:.5px;font-family:'JetBrains Mono',monospace}
.xp-bar-next{font-size:10px;color:${T.textDim};font-family:'JetBrains Mono',monospace}
.xp-bar-track{height:4px;background:rgba(255,255,255,.08);border-radius:99px;overflow:hidden}
.xp-bar-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,var(--gold),var(--a));transition:width 1s cubic-bezier(.16,1,.3,1);position:relative}
.xp-bar-fill::after{content:'';position:absolute;right:0;top:-2px;width:8px;height:8px;border-radius:50%;background:var(--a);box-shadow:0 0 8px var(--a)}
.xp-bar-sub{font-size:10px;color:${T.textDim};margin-top:4px}
.ph2-playing-row{padding:10px 28px 0;display:flex;align-items:center;gap:8px}
.ph2-playing-pill{display:flex;align-items:center;gap:8px;border-radius:99px;padding:5px 14px 5px 10px;font-size:12px;font-weight:700}
.ph2-tabs{display:flex;padding:0 28px;border-bottom:1px solid ${T.border};margin-top:8px;overflow-x:auto;scrollbar-width:none}
.ph2-tabs::-webkit-scrollbar{display:none}
.ph2-tab{padding:11px 18px;font-size:12px;font-weight:700;cursor:pointer;color:${T.textDim};border-bottom:2px solid transparent;transition:all .14s;white-space:nowrap;letter-spacing:.2px;text-transform:uppercase;font-family:'JetBrains Mono',monospace}
.ph2-tab:hover{color:${T.text}}
.ph2-tab.active{color:var(--a);border-bottom-color:var(--a)}
.ph2-body{padding:22px 28px;max-width:860px}
.ph2-stats-row{display:flex;gap:0;margin-bottom:28px}
.ph2-stat{flex:1;padding:18px 16px 16px;text-align:center;cursor:pointer;background:${T.card};border:1px solid ${T.border};transition:all .15s}
.ph2-stat:first-child{border-radius:14px 0 0 14px}
.ph2-stat:last-child{border-radius:0 14px 14px 0}
.ph2-stat+.ph2-stat{border-left:none}
.ph2-stat:hover{background:${T.cardHover};border-color:${T.borderHi}}
.ph2-stat-num{font-family:'Syne',sans-serif;font-weight:900;font-size:22px;background:linear-gradient(135deg,#fff 30%,var(--a));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.ph2-stat-lbl{font-size:10px;color:${T.textDim};margin-top:3px;text-transform:uppercase;letter-spacing:1px;font-family:'JetBrains Mono',monospace;font-weight:600}
.ph2-section{margin-bottom:28px}
.ph2-section-hd{font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${T.textDim};margin-bottom:14px;display:flex;align-items:center;gap:10px;font-family:'JetBrains Mono',monospace}
.ph2-section-hd::after{content:'';flex:1;height:1px;background:${T.border}}
.ph2-section-hd .hd-action{font-size:11px;font-weight:600;color:var(--a);cursor:pointer;text-transform:none;letter-spacing:0;flex-shrink:0;font-family:'Plus Jakarta Sans',sans-serif}
/* equipped items strip */
.equipped-strip { display: flex; gap: 10px; flex-wrap: wrap; }
.equipped-slot {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 11px;
  padding: 11px 10px; cursor: pointer; transition: all .15s; min-width: 76px; position: relative;
}
.equipped-slot:hover { border-color: ${T.borderHi}; transform: translateY(-2px); }
.equipped-slot.active { border-color: var(--a); background: ${T.accentLo}; }
.equipped-slot.empty { border-style: dashed; opacity: .5; }
.equipped-slot.empty:hover { opacity: 1; border-color: var(--a); }
.es-emoji { font-size: 26px; }
.es-label { font-size: 10px; font-weight: 600; color: ${T.textDim}; text-align: center; white-space: nowrap; }
.es-rarity { font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; }
.es-equipped-dot {
  position: absolute; top: 6px; right: 6px; width: 6px; height: 6px;
  border-radius: 50%; background: var(--g);
}

/* AVATAR BUILDER */
.avatar-builder { display: flex; gap: 0; height: 100%; }
.avb-preview {
  width: 280px; min-width: 280px; display: flex; flex-direction: column; align-items: center;
  padding: 28px 20px; border-right: 1px solid ${T.border}; background: ${T.deep};
  position: sticky; top: 0; height: fit-content;
}
.avb-canvas {
  width: 200px; height: 200px; border-radius: 50%; position: relative; margin-bottom: 18px;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 72px;
}
.avb-canvas-ring {
  position: absolute; inset: -8px; border-radius: 50%; pointer-events: none;
}
.avb-canvas-bg {
  position: absolute; inset: 0; border-radius: 50%; overflow: hidden;
}
.avb-canvas-badge {
  position: absolute; bottom: 8px; right: 8px; font-size: 32px;
}
.avb-canvas-title {
  position: absolute; bottom: -18px; left: 50%; transform: translateX(-50%);
  white-space: nowrap; font-size: 11px; font-weight: 700; padding: 3px 10px;
  border-radius: 99px; border: 1px solid;
}
.avb-name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 17px; margin-bottom: 4px; margin-top: 20px; }
.avb-handle { font-size: 12px; color: ${T.textDim}; margin-bottom: 16px; }
.avb-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: 100%; }
.avb-slot {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 10px;
  padding: 8px 5px; cursor: pointer; transition: all .14s;
}
.avb-slot:hover { border-color: ${T.borderHi}; }
.avb-slot.active { border-color: var(--a); background: ${T.accentLo}; }
.avb-slot-emoji { font-size: 20px; }
.avb-slot-label { font-size: 9px; font-weight: 700; color: ${T.textDim}; text-transform: uppercase; letter-spacing: .5px; text-align: center; }

/* builder panel */
.avb-panel { flex: 1; overflow-y: auto; padding: 0; }
.avb-panel-tabs { display: flex; border-bottom: 1px solid ${T.border}; padding: 0 20px; overflow-x: auto; }
.avb-panel-tabs::-webkit-scrollbar { display: none; }
.avb-panel-tab { padding: 11px 14px; font-size: 12px; font-weight: 600; cursor: pointer; color: ${T.textDim}; border-bottom: 2px solid transparent; transition: all .13s; white-space: nowrap; }
.avb-panel-tab:hover { color: ${T.text}; }
.avb-panel-tab.active { color: var(--a); border-bottom-color: var(--a); }

.avb-category { padding: 16px 20px; border-bottom: 1px solid ${T.border}; }
.avb-cat-title { font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: ${T.textDim}; margin-bottom: 11px; }
.avb-items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 9px; }
.avb-item {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 11px;
  padding: 12px 8px; cursor: pointer; transition: all .14s; text-align: center; position: relative;
}
.avb-item:hover { border-color: ${T.borderHi}; transform: translateY(-2px); box-shadow: 0 6px 20px #00000060; }
.avb-item.equipped { border-color: var(--a); background: ${T.accentLo}; }
.avb-item.locked { opacity: .45; }
.avb-item.locked:hover { transform: none; box-shadow: none; cursor: not-allowed; }
.avb-item-emoji { font-size: 28px; margin-bottom: 2px; }
.avb-item-name { font-size: 11px; font-weight: 600; color: ${T.text}; line-height: 1.3; }
.avb-item-source { font-size: 10px; color: ${T.textDim}; }
.avb-item-price { font-size: 10px; font-weight: 700; font-family: 'JetBrains Mono', monospace; color: var(--gold); }
.avb-item-rarity {
  position: absolute; top: 6px; right: 6px;
  width: 8px; height: 8px; border-radius: 50%;
}
.avb-equipped-check {
  position: absolute; top: 5px; left: 5px; background: var(--a); color: #000;
  font-size: 9px; font-weight: 800; width: 16px; height: 16px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}
.avb-lock-icon { position: absolute; bottom: 6px; right: 6px; font-size: 10px; opacity: .6; }

/* inventory tab */
.inv-filter-row { display: flex; gap: 7px; padding: 14px 20px; border-bottom: 1px solid ${T.border}; overflow-x: auto; }
.inv-filter-row::-webkit-scrollbar { display: none; }
.inv-chip { padding: 5px 12px; border-radius: 99px; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid ${T.border}; color: ${T.textDim}; transition: all .13s; white-space: nowrap; }
.inv-chip:hover { border-color: ${T.borderHi}; color: ${T.text}; }
.inv-chip.active { background: ${T.accentLo}; border-color: ${T.accent}55; color: var(--a); }
.inv-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 10px; padding: 16px 20px; }

/* xp / achievements */
.xp-card {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 13px; padding: 16px; margin-bottom: 14px;
}
.xp-bar-large { height: 10px; background: ${T.border}; border-radius: 99px; overflow: hidden; margin: 8px 0; }
.xp-bar-large-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--gold), var(--a)); transition: width .8s ease; }
.achievement-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; }
.ach-card {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 12px;
  padding: 14px 12px; text-align: center; transition: all .14s;
}
.ach-card:hover { border-color: ${T.borderHi}; transform: translateY(-1px); }
.ach-card.locked { opacity: .4; }
.ach-card.unlocked { border-color: var(--gold)55; background: ${T.goldLo}; }
.ach-emoji { font-size: 28px; margin-bottom: 7px; }
.ach-name { font-size: 12px; font-weight: 700; margin-bottom: 3px; }
.ach-desc { font-size: 10px; color: ${T.textDim}; line-height: 1.4; }
.ach-pts { font-size: 10px; font-weight: 700; color: var(--gold); margin-top: 5px; }

/* aside sections */
.pa-section { padding: 14px 16px; border-bottom: 1px solid ${T.border}; }
.pa-title { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: ${T.textDim}; margin-bottom: 11px; }

/* -- Realm LIVESTREAM -- */

/* go live button  -  persistent in topbar */
.go-live-btn {
  display: flex; align-items: center; gap: 7px;
  padding: 8px 16px; border-radius: 10px; border: none; cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 13px;
  background: linear-gradient(135deg, ${T.red}, #c0001a);
  color: #fff; transition: all .15s; white-space: nowrap; flex-shrink: 0;
  position: relative; overflow: hidden;
}
.go-live-btn::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,.15), transparent);
}
.go-live-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 24px ${T.red}60; filter: brightness(1.1); }
.go-live-btn.is-live {
  background: ${T.red}; animation: livePulse 2s ease-in-out infinite;
}
@keyframes livePulse {
  0%,100% { box-shadow: 0 0 0 0 ${T.red}60; }
  50%      { box-shadow: 0 0 0 8px transparent; }
}
.go-live-dot { width: 7px; height: 7px; border-radius: 50%; background: #fff; animation: blink 1s ease-in-out infinite; flex-shrink: 0; }

/* go live modal */
.golive-modal { max-width: 560px; }
.golive-preview {
  aspect-ratio: 16/9; border-radius: 12px; overflow: hidden; position: relative;
  background: linear-gradient(135deg, #0a0010, #000a18);
  display: flex; align-items: center; justify-content: center; margin-bottom: 16px;
}
.golive-preview-grid {
  position: absolute; inset: 0; opacity: .04;
  background-image: linear-gradient(${T.red} 1px,transparent 1px), linear-gradient(90deg,${T.red} 1px,transparent 1px);
  background-size: 32px 32px;
}
.golive-camera-icon { font-size: 48px; opacity: .3; }
.golive-live-chip {
  position: absolute; top: 10px; left: 10px;
  display: flex; align-items: center; gap: 5px; padding: 4px 10px;
  background: ${T.red}; border-radius: 6px; font-size: 11px; font-weight: 800;
  color: #fff; letter-spacing: .5px; animation: livePulse 1.8s ease-in-out infinite;
}

/* Realm page */
.sigil-shell { display: flex; flex-direction: column; height: 100%; overflow: hidden; }

/* coming soon hero */
.sigil-hero {
  position: relative; overflow: hidden; flex-shrink: 0;
  background: ${T.deep};
  padding: 60px 40px 48px;
  display: flex; align-items: center; justify-content: center; flex-direction: column;
  text-align: center; min-height: 420px;
}
.sigil-hero-canvas { position: absolute; inset: 0; }
.sigil-hero-vignette {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(ellipse 70% 70% at 50% 50%, transparent 20%, ${T.deep} 100%);
}
.sigil-hero-glow {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 40% 50% at 20% 50%, ${T.red}18 0%, transparent 60%),
    radial-gradient(ellipse 35% 45% at 80% 50%, ${T.purple}14 0%, transparent 55%);
}
.sigil-eyebrow {
  font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 5px;
  text-transform: uppercase; color: ${T.red}; margin-bottom: 16px; position: relative; z-index: 2;
  animation: itemIn .5s ease both .1s;
}
.sigil-wordmark {
  font-family: 'Outfit', sans-serif; font-weight: 900; letter-spacing: -5px;
  line-height: .88; position: relative; z-index: 2;
  font-size: clamp(72px, 11vw, 128px);
  animation: itemIn .6s cubic-bezier(.16,1,.3,1) both .25s;
}
.sigil-wordmark .sig-s {
  background: linear-gradient(135deg, #ffb347, #ff7a3c, #ff1744, #ff7a3c);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  filter: drop-shadow(0 0 50px rgba(255,80,0,.6));
  animation: realm-wm-glow 4s ease-in-out infinite;
}
@keyframes realm-wm-glow {
  0%,100% { filter: drop-shadow(0 0 50px rgba(255,80,0,.6)); }
  50%      { filter: drop-shadow(0 0 80px rgba(255,30,50,.75)); }
}
.sigil-wordmark .sig-rest { color: ${T.text}; }
.sigil-tagline {
  font-size: 16px; color: ${T.textMid}; line-height: 1.65; max-width: 540px;
  margin: 20px auto 0; position: relative; z-index: 2;
  animation: itemIn .5s ease both .45s;
}
.sigil-coming-badge {
  display: inline-flex; align-items: center; gap: 7px; margin-bottom: 28px;
  background: ${T.red}18; border: 1px solid ${T.red}44; border-radius: 99px;
  padding: 6px 16px; font-size: 12px; font-weight: 700; color: ${T.red};
  position: relative; z-index: 2; animation: itemIn .5s ease both .05s;
}

/* feature cards */
.sigil-features {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px; padding: 24px 24px 0;
}
.sigil-feature {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 14px;
  padding: 18px; transition: all .15s; position: relative; overflow: hidden;
  animation: itemIn .35s ease both;
}
.sigil-feature::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: var(--feat-color, ${T.red});
  opacity: .7;
}
.sigil-feature:hover { border-color: ${T.borderHi}; transform: translateY(-2px); box-shadow: 0 10px 32px #00000060; }
.sf-icon { font-size: 28px; margin-bottom: 11px; }
.sf-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; margin-bottom: 6px; letter-spacing: -.2px; }
.sf-desc { font-size: 12.5px; color: ${T.textMid}; line-height: 1.6; }
.sf-tag { display: inline-flex; align-items: center; gap: 4px; margin-top: 10px; padding: 3px 8px; border-radius: 5px; font-size: 10px; font-weight: 700; background: var(--feat-color,${T.red})18; color: var(--feat-color,${T.red}); border: 1px solid var(--feat-color,${T.red})44; }

/* live feed card */
.live-feed-card {
  background: ${T.card}; border: 1px solid ${T.red}55; border-radius: 16px;
  overflow: hidden; cursor: pointer; transition: all .18s; margin-bottom: 16px;
  animation: itemIn .3s ease both; position: relative;
}
.live-feed-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, ${T.red}, #ff8c42);
}
.live-feed-card:hover { border-color: ${T.red}99; transform: translateY(-2px); box-shadow: 0 14px 44px #00000070; }
.live-thumb {
  width: 100%; aspect-ratio: 16/9; position: relative; overflow: hidden;
}
.live-thumb-bg {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 80px;
}
.live-thumb-overlay {
  position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.7) 0%, transparent 50%);
}
.live-chip {
  position: absolute; top: 10px; left: 10px;
  display: flex; align-items: center; gap: 5px; padding: 4px 10px;
  background: ${T.red}; border-radius: 6px; font-size: 11px; font-weight: 800;
  color: #fff; letter-spacing: .5px; z-index: 1;
  animation: livePulse 1.8s ease-in-out infinite;
}
.live-viewers {
  position: absolute; top: 10px; right: 10px;
  background: rgba(0,0,0,.75); backdrop-filter: blur(4px);
  padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; z-index: 1;
}
.live-game-tag {
  position: absolute; bottom: 10px; left: 10px; z-index: 1;
  font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 99px;
}

/* notify button */
.notify-btn {
  display: flex; align-items: center; gap: 7px; padding: 10px 18px; border-radius: 10px;
  border: 1px solid ${T.red}55; background: ${T.red}12; color: ${T.red};
  font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 13px;
  cursor: pointer; transition: all .14s; white-space: nowrap;
}
.notify-btn:hover { background: ${T.red}22; border-color: ${T.red}88; }
.notify-btn.notified { background: ${T.greenLo}; border-color: ${T.green}55; color: var(--g); }

/* waitlist section */
.sigil-waitlist {
  margin: 24px; padding: 24px; border-radius: 16px;
  background: linear-gradient(135deg, #150005, #0a0015);
  border: 1px solid ${T.red}44; position: relative; overflow: hidden;
  text-align: center;
}
.sigil-waitlist::before {
  content:''; position:absolute; top:0; left:0; right:0; height:2px;
  background: linear-gradient(90deg, ${T.red}, #ff8c42, ${T.purple});
}
.sigil-waitlist-glow {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(ellipse 60% 80% at 50% 0%, ${T.red}12 0%, transparent 60%);
}

/* -- PROGRESSION SYSTEM -- */

/* unlock toast  -  full-screen cinematic moment */
.unlock-overlay {
  position: fixed; inset: 0; z-index: 9998;
  background: rgba(0,0,0,.85); backdrop-filter: blur(12px);
  display: flex; align-items: center; justify-content: center;
  animation: ulFadeIn .3s ease;
  cursor: pointer;
}
@keyframes ulFadeIn { from{opacity:0} to{opacity:1} }
.unlock-overlay.out { animation: ulFadeOut .5s ease forwards; }
@keyframes ulFadeOut { to{opacity:0;transform:scale(1.02)} }

.unlock-card {
  position: relative; text-align: center; max-width: 440px; width: 90%;
  animation: ulCardIn .5s cubic-bezier(.16,1,.3,1) forwards;
}
@keyframes ulCardIn {
  from { opacity:0; transform: scale(.8) translateY(24px); }
  to   { opacity:1; transform: scale(1) translateY(0); }
}

/* particle burst ring */
.unlock-ring {
  width: 200px; height: 200px; border-radius: 50%; margin: 0 auto 24px;
  display: flex; align-items: center; justify-content: center;
  position: relative;
}
.unlock-ring-glow {
  position: absolute; inset: -20px; border-radius: 50%;
  animation: ulGlow 2s ease-in-out infinite;
}
@keyframes ulGlow {
  0%,100% { opacity: .6; transform: scale(1); }
  50%      { opacity: 1;  transform: scale(1.06); }
}
.unlock-ring-svg {
  position: absolute; inset: -12px; width: calc(100% + 24px); height: calc(100% + 24px);
  animation: ulRingSpin 3s linear infinite;
}
@keyframes ulRingSpin { to { transform: rotate(360deg); } }
.unlock-emoji-wrap {
  position: relative; z-index: 1;
  width: 120px; height: 120px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 56px;
}

.unlock-label {
  font-family: 'JetBrains Mono', monospace; font-size: 11px;
  letter-spacing: 4px; text-transform: uppercase; margin-bottom: 10px;
  animation: ulFadeUp .5s ease both .3s;
}
@keyframes ulFadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
.unlock-title {
  font-family: 'Syne', sans-serif; font-weight: 800;
  font-size: clamp(28px, 5vw, 42px); letter-spacing: -.5px; line-height: 1.1;
  margin-bottom: 10px; animation: ulFadeUp .5s ease both .4s;
}
.unlock-desc {
  font-size: 14px; line-height: 1.65; margin-bottom: 20px;
  animation: ulFadeUp .5s ease both .5s;
}
.unlock-reward-row {
  display: flex; gap: 10px; justify-content: center; margin-bottom: 24px;
  animation: ulFadeUp .5s ease both .55s; flex-wrap: wrap;
}
.unlock-reward-chip {
  display: flex; align-items: center; gap: 6px; padding: 7px 14px;
  border-radius: 99px; font-size: 12px; font-weight: 700; border: 1px solid;
}
.unlock-pts {
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 22px;
  margin-bottom: 24px; animation: ulFadeUp .5s ease both .6s;
}
.unlock-cta {
  font-size: 12px; animation: ulFadeUp .4s ease both .7s;
}
/* particle sparks */
.unlock-spark {
  position: absolute; width: 6px; height: 6px; border-radius: 50%;
  animation: ulSpark var(--dur, 1s) ease-out var(--delay, 0s) forwards;
}
@keyframes ulSpark {
  0%   { opacity:1; transform: translate(0,0) scale(1); }
  100% { opacity:0; transform: translate(var(--tx,0),var(--ty,0)) scale(0); }
}

/* progress bar notification (small, bottom-right) */
.progress-toast {
  position: fixed; bottom: 24px; right: 24px; z-index: 500;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 14px;
  padding: 13px 16px; min-width: 280px; max-width: 340px;
  box-shadow: 0 16px 48px #00000080;
  animation: ptIn .4s cubic-bezier(.16,1,.3,1) forwards;
}
@keyframes ptIn { from{opacity:0;transform:translateY(16px) scale(.97)} to{opacity:1;transform:none} }
.progress-toast.out { animation: ptOut .35s ease forwards; }
@keyframes ptOut { to{opacity:0;transform:translateY(8px)} }
.pt-header { display:flex; align-items:center; gap:10px; margin-bottom:8px; }
.pt-emoji { font-size:22px; }
.pt-title { font-size:13px; font-weight:700; }
.pt-sub { font-size:11px; color:${T.textDim}; margin-top:1px; }
.pt-bar-track { height:5px; background:${T.border}; border-radius:99px; overflow:hidden; }
.pt-bar-fill { height:100%; border-radius:99px; transition: width 1s ease; }
.pt-dismiss { margin-top:8px; font-size:11px; color:${T.textDim}; cursor:pointer; text-align:right; }

/* achievements page overhaul */
.ach-page { padding: 24px 28px; }
.ach-banner {
  background: linear-gradient(135deg, #0d0a20, #1a1200, #0a1000);
  border: 1px solid ${T.gold}44; border-radius: 16px; padding: 20px 22px;
  margin-bottom: 24px; position: relative; overflow: hidden;
  display: flex; align-items: center; gap: 20px; flex-wrap: wrap;
}
.ach-banner::before {
  content: ''; position: absolute; top:0; left:0; right:0; height:2px;
  background: linear-gradient(90deg, var(--gold), var(--a), var(--p));
}
.ach-banner-glow {
  position: absolute; inset:0; pointer-events:none;
  background: radial-gradient(ellipse 50% 100% at 0% 50%, ${T.gold}10 0%, transparent 55%);
}
.ach-pts-big {
  font-family: 'Syne', sans-serif; font-weight:800; font-size:48px;
  color: var(--gold); line-height:1; position:relative; z-index:1;
}
.ach-pts-label { font-size:11px; color:${T.textDim}; text-transform:uppercase; letter-spacing:1.5px; margin-top:4px; }
.ach-progress-col { flex:1; min-width:180px; position:relative; z-index:1; }
.ach-cat-filter { display:flex; gap:7px; margin-bottom:20px; flex-wrap:wrap; }
.ach-cat-pill {
  padding:5px 13px; border-radius:99px; font-size:12px; font-weight:600;
  cursor:pointer; border:1px solid ${T.border}; color:${T.textDim}; transition:all .13s;
}
.ach-cat-pill:hover { border-color:${T.borderHi}; color:${T.text}; }
.ach-cat-pill.active { background:${T.accentLo}; border-color:${T.accent}55; color:var(--a); }

.ach-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(160px,1fr)); gap:12px; }
.ach2 {
  background: ${T.card}; border:1px solid ${T.border}; border-radius:14px;
  padding:16px 14px; text-align:center; cursor:pointer; transition:all .16s;
  position:relative; overflow:hidden;
}
.ach2:hover { transform:translateY(-3px); box-shadow:0 10px 32px #00000060; }
.ach2.unlocked { border-color:var(--ach-color,${T.gold})55; }
.ach2.unlocked:hover { border-color:var(--ach-color,${T.gold})99; box-shadow:0 10px 32px color-mix(in srgb, var(--ach-color,${T.gold}) 20%, transparent); }
.ach2.locked { opacity:.38; filter:grayscale(.8); }
.ach2.locked:hover { opacity:.55; transform:none; box-shadow:none; }
.ach2::before {
  content:''; position:absolute; top:0; left:0; right:0; height:2px;
  background:var(--ach-color,${T.gold}); opacity:0; transition:opacity .14s;
}
.ach2.unlocked::before { opacity:.8; }
.ach2-glow {
  position:absolute; inset:0; pointer-events:none; opacity:0; transition:opacity .14s;
  background: radial-gradient(ellipse 80% 60% at 50% 0%, color-mix(in srgb, var(--ach-color,${T.gold}) 12%, transparent) 0%, transparent 70%);
}
.ach2.unlocked .ach2-glow { opacity:1; }
.ach2-emoji { font-size:34px; margin-bottom:10px; position:relative; z-index:1; }
.ach2-name { font-family:'Syne',sans-serif; font-weight:700; font-size:13.5px; margin-bottom:4px; position:relative; z-index:1; }
.ach2-desc { font-size:11px; color:${T.textDim}; line-height:1.5; margin-bottom:8px; position:relative; z-index:1; }
.ach2-pts { font-family:'JetBrains Mono',monospace; font-size:11px; font-weight:600; position:relative; z-index:1; }
.ach2-rarity { font-size:9px; font-weight:700; text-transform:uppercase; letter-spacing:.8px; margin-top:4px; position:relative; z-index:1; }
.ach2-new-badge {
  position:absolute; top:8px; right:8px; background:var(--r); color:#fff;
  font-size:9px; font-weight:800; padding:2px 6px; border-radius:4px; letter-spacing:.5px;
}
.ach2-lock { position:absolute; bottom:8px; right:8px; font-size:14px; opacity:.4; }
.ach2-progress-mini { margin-top:6px; position:relative; z-index:1; }
.ach2-prog-track { height:3px; background:${T.border}; border-radius:99px; overflow:hidden; }
.ach2-prog-fill { height:100%; border-radius:99px; background:var(--ach-color,${T.gold}); }
.ach2-prog-label { font-size:9px; color:${T.textDim}; margin-top:3px; font-family:'JetBrains Mono',monospace; }

/* featured achievement showcase */
.ach-showcase {
  display:flex; gap:10px; margin-bottom:24px; overflow-x:auto; padding-bottom:4px;
}
.ach-showcase::-webkit-scrollbar { display:none; }
.ach-showcase-card {
  flex-shrink:0; background:${T.card}; border-radius:14px; padding:14px 16px;
  border:1px solid var(--ach-color,${T.gold})44; min-width:200px;
  display:flex; align-items:center; gap:12px; cursor:pointer; transition:all .14s;
  position:relative; overflow:hidden;
}
.ach-showcase-card:hover { border-color:var(--ach-color,${T.gold})88; transform:translateY(-2px); }
.ach-showcase-card::before { content:''; position:absolute; top:0; left:0; right:0; height:1.5px; background:var(--ach-color,${T.gold}); }

/* ==========================================
   SAFETY SYSTEM CSS
   ========================================== */

/* -- AGE GATE -- */
/* ==========================================
   AUTH PAGE  -  Login / Sign Up
   ========================================== */
.auth-wrap {
  position: fixed; inset: 0; z-index: 9998;
  background: #050409;
  display: flex; overflow: hidden;
}
/* Left panel - branding */
.auth-left {
  flex: 1; position: relative; overflow: hidden;
  display: flex; flex-direction: column; justify-content: flex-end;
  padding: 48px; min-width: 0;
}
@media (max-width: 860px) { .auth-left { display: none; } }
.auth-left-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 80% 60% at 20% 60%, rgba(124,58,237,.28) 0%, transparent 60%),
    radial-gradient(ellipse 60% 50% at 80% 20%, rgba(91,200,255,.12) 0%, transparent 55%),
    radial-gradient(ellipse 50% 70% at 50% 100%, rgba(255,122,60,.06) 0%, transparent 50%);
}
.auth-left-dots {
  position: absolute; inset: 0;
  background-image: radial-gradient(circle, rgba(160,100,255,.16) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse 90% 90% at 30% 50%, black 0%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 90% 90% at 30% 50%, black 0%, transparent 100%);
}
.auth-left-content { position: relative; z-index: 2; }
.auth-brand {
  display: flex; align-items: center; gap: 12px; margin-bottom: 48px;
}
.auth-brand-mark {
  width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0;
  background: linear-gradient(135deg, #7c3aed, #a78bfa, #5bc8ff);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 6px 24px rgba(124,58,237,.55);
}
.auth-brand-name {
  font-family: 'Outfit', sans-serif; font-weight: 900; font-size: 26px; letter-spacing: -1.5px;
  background: linear-gradient(135deg, #c084fc, #5bc8ff);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.auth-headline {
  font-family: 'Outfit', sans-serif; font-weight: 900;
  font-size: clamp(32px, 4vw, 52px); letter-spacing: -2px; line-height: .95;
  margin-bottom: 18px;
}
.auth-headline em {
  font-style: normal;
  background: linear-gradient(135deg, #c084fc, #a78bfa, #5bc8ff);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.auth-sub {
  font-size: 16px; color: rgba(255,255,255,.35); line-height: 1.7;
  max-width: 380px; margin-bottom: 40px; font-weight: 300;
}
.auth-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.auth-pill {
  display: flex; align-items: center; gap: 7px; padding: 7px 14px;
  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08);
  border-radius: 99px; font-size: 12px; color: rgba(255,255,255,.45); font-weight: 500;
}
/* Right panel - form */
.auth-right {
  width: 480px; min-width: 340px; max-width: 100%;
  background: rgba(12,14,26,.92); backdrop-filter: blur(28px);
  border-left: 1px solid rgba(255,255,255,.06);
  display: flex; flex-direction: column; align-items: center;
  justify-content: center; padding: 40px 48px; overflow-y: auto;
}
@media (max-width: 860px) { .auth-right { width: 100%; border-left: none; padding: 32px 24px; } }
.auth-form { width: 100%; max-width: 360px; }
.auth-form-logo {
  display: flex; align-items: center; gap: 10px; margin-bottom: 32px;
}
.auth-form-logo-mark {
  width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0;
  background: linear-gradient(135deg, #7c3aed, #a78bfa, #5bc8ff);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 16px rgba(124,58,237,.5);
}
.auth-form-title {
  font-family: 'Outfit', sans-serif; font-weight: 900; font-size: 24px;
  letter-spacing: -.8px; margin-bottom: 6px;
}
.auth-form-sub { font-size: 13px; color: rgba(255,255,255,.35); margin-bottom: 28px; }
/* Social login buttons */
.auth-social-row { display: flex; gap: 8px; margin-bottom: 22px; }
.auth-social-btn {
  flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 10px; border-radius: 11px; cursor: pointer; transition: all .15s; font-size: 13px;
  font-weight: 600; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.09);
  color: rgba(255,255,255,.7);
}
.auth-social-btn:hover { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.16); color: #fff; }
/* Divider */
.auth-divider {
  display: flex; align-items: center; gap: 12px; margin-bottom: 22px;
}
.auth-divider::before, .auth-divider::after {
  content: ''; flex: 1; height: 1px; background: rgba(255,255,255,.08);
}
.auth-divider span { font-size: 11px; color: rgba(255,255,255,.25); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; }
/* Form fields */
.auth-field { margin-bottom: 14px; }
.auth-field label { display: block; font-size: 12px; font-weight: 700; color: rgba(255,255,255,.45); margin-bottom: 6px; letter-spacing: .3px; }
.auth-input {
  width: 100%; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.09);
  border-radius: 11px; padding: 12px 14px; color: #fff; outline: none;
  font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; transition: all .14s;
  box-sizing: border-box;
}
.auth-input:focus { border-color: rgba(124,58,237,.6); box-shadow: 0 0 0 3px rgba(124,58,237,.15); background: rgba(255,255,255,.06); }
.auth-input::placeholder { color: rgba(255,255,255,.2); }
.auth-input-wrap { position: relative; }
.auth-input-icon { position: absolute; right: 13px; top: 50%; transform: translateY(-50%); font-size: 16px; opacity: .35; cursor: pointer; transition: opacity .13s; }
.auth-input-icon:hover { opacity: .7; }
/* Submit button */
.auth-submit {
  width: 100%; padding: 13px; border-radius: 12px; border: none; cursor: pointer;
  background: linear-gradient(135deg, #7c3aed, #a78bfa, #5bc8ff);
  color: #000; font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 15px;
  letter-spacing: -.2px; transition: all .18s; margin-top: 6px;
  box-shadow: 0 6px 28px rgba(124,58,237,.45);
}
.auth-submit:hover { filter: brightness(1.08); transform: translateY(-1px); box-shadow: 0 10px 36px rgba(124,58,237,.58); }
.auth-submit:active { transform: translateY(0); }
.auth-submit:disabled { opacity: .45; cursor: not-allowed; transform: none; }
/* Forgot / switch */
.auth-forgot { text-align: right; margin-bottom: 18px; margin-top: -6px; }
.auth-forgot a { font-size: 12px; color: rgba(192,132,252,.6); cursor: pointer; transition: color .13s; }
.auth-forgot a:hover { color: #c084fc; }
.auth-switch { text-align: center; margin-top: 22px; font-size: 13px; color: rgba(255,255,255,.3); }
.auth-switch a { color: #c084fc; cursor: pointer; font-weight: 700; transition: color .13s; }
.auth-switch a:hover { color: #a78bfa; }
/* Error / success states */
.auth-error {
  background: rgba(255,23,68,.1); border: 1px solid rgba(255,23,68,.25); border-radius: 10px;
  padding: 10px 13px; font-size: 12px; color: #ff4d6a; margin-bottom: 14px; line-height: 1.5;
  display: flex; align-items: flex-start; gap: 8px;
}
.auth-success {
  background: rgba(0,200,150,.08); border: 1px solid rgba(0,200,150,.2); border-radius: 10px;
  padding: 10px 13px; font-size: 12px; color: #00c896; margin-bottom: 14px; line-height: 1.5;
}
/* Password strength */
.auth-pw-strength { margin-top: 6px; display: flex; gap: 4px; }
.auth-pw-bar { height: 3px; flex: 1; border-radius: 99px; background: rgba(255,255,255,.08); transition: background .3s; }
.auth-pw-bar.weak   { background: #ff4d6a; }
.auth-pw-bar.medium { background: #ffcc00; }
.auth-pw-bar.strong { background: #00c896; }
/* Terms checkbox */
.auth-check-row { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 18px; cursor: pointer; }
.auth-check { width: 16px; height: 16px; border-radius: 4px; border: 1.5px solid rgba(255,255,255,.2); flex-shrink: 0; margin-top: 1px; display: flex; align-items: center; justify-content: center; transition: all .14s; }
.auth-check.checked { background: #7c3aed; border-color: #7c3aed; }
.auth-check-label { font-size: 12px; color: rgba(255,255,255,.35); line-height: 1.6; }
.auth-check-label a { color: #a78bfa; cursor: pointer; }
/* Loading spinner */
@keyframes auth-spin { to { transform: rotate(360deg); } }
.auth-spinner { width: 18px; height: 18px; border: 2px solid rgba(0,0,0,.3); border-top-color: #000; border-radius: 50%; animation: auth-spin .7s linear infinite; display: inline-block; }

.age-gate {
  position: fixed; inset: 0; z-index: 9997;
  background: ${T.deep}; display: flex; align-items: center; justify-content: center;
  padding: 20px; animation: appIn .4s ease;
}
.age-gate-card {
  background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 20px;
  width: 100%; max-width: 480px; overflow: hidden;
  box-shadow: 0 40px 100px #00000090;
  animation: ulCardIn .5s cubic-bezier(.16,1,.3,1);
}
.age-gate-header {
  padding: 28px 28px 22px; text-align: center;
  border-bottom: 1px solid ${T.border};
  background: linear-gradient(135deg, ${T.deep}, #0d0a22);
}
.age-gate-logo {
  width: 56px; height: 56px; border-radius: 14px; margin: 0 auto 14px;
  background: linear-gradient(135deg, var(--a), var(--p));
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 26px; color: #000;
  box-shadow: 0 8px 28px ${T.accent}40;
}
.age-gate-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 22px; margin-bottom: 6px; }
.age-gate-sub { font-size: 13px; color: ${T.textMid}; line-height: 1.6; }
.age-gate-body { padding: 24px 28px; }
.age-gate-label { font-size: 12px; font-weight: 700; color: ${T.textMid}; margin-bottom: 8px; letter-spacing: .3px; display: block; }
.age-gate-dob { display: flex; gap: 8px; margin-bottom: 16px; }
.age-gate-select {
  flex: 1; background: ${T.card}; border: 1px solid ${T.border}; border-radius: 10px;
  padding: 10px 12px; color: ${T.text}; font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 13px; outline: none; cursor: pointer; transition: border-color .13s; appearance: none;
}
.age-gate-select:focus { border-color: ${T.accent}60; box-shadow: 0 0 0 3px ${T.accentLo}; }
.age-gate-notice {
  background: ${T.accentLo}; border: 1px solid ${T.accent}30; border-radius: 10px;
  padding: 10px 13px; font-size: 12px; color: ${T.textMid}; line-height: 1.6; margin-bottom: 18px;
}
.age-gate-footer { padding: 0 28px 24px; display: flex; flex-direction: column; gap: 10px; }
.age-gate-legal { font-size: 11px; color: ${T.textDim}; text-align: center; line-height: 1.6; }

/* under-13 block */
.age-blocked {
  text-align: center; padding: 24px 28px;
}
.age-blocked-emoji { font-size: 48px; margin-bottom: 14px; }
.age-blocked-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 20px; margin-bottom: 8px; color: ${T.text}; }
.age-blocked-desc { font-size: 13px; color: ${T.textMid}; line-height: 1.65; margin-bottom: 18px; }
.age-blocked-parent { background: ${T.goldLo}; border: 1px solid ${T.gold}44; border-radius: 10px; padding: 12px 14px; font-size: 12px; color: ${T.textMid}; line-height: 1.6; }

/* parent confirmation */
.parent-confirm { padding: 24px 28px; }
.parent-confirm-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; margin-bottom: 6px; }
.parent-confirm-sub { font-size: 13px; color: ${T.textMid}; line-height: 1.6; margin-bottom: 20px; }

/* -- JUNIOR GUILD MODE BANNER -- */
.shield-banner {
  background: linear-gradient(90deg, #002a14, #001a2a);
  border-bottom: 1px solid ${T.green}44; padding: 7px 20px;
  display: flex; align-items: center; gap: 10px; flex-shrink: 0; position: relative; z-index: 10;
}
.shield-banner::before {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, var(--g), transparent);
}
.shield-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--g); flex-shrink: 0; animation: blink 2s ease-in-out infinite; }
.shield-text { font-size: 12px; font-weight: 700; color: var(--g); }
.shield-sub { font-size: 11px; color: ${T.textDim}; margin-left: 4px; }
.shield-badge { margin-left: auto; background: ${T.greenLo}; border: 1px solid ${T.green}44; color: var(--g); font-size: 10px; font-weight: 700; padding: 2px 9px; border-radius: 99px; flex-shrink: 0; }

/* -- SAFETY CENTRE PAGE -- */
.safety-shell { overflow-y: auto; height: 100%; }
.safety-hero {
  position: relative; overflow: hidden;
  background: linear-gradient(135deg, #001a0e, #001220, #0a0010);
  padding: 52px 40px 44px; text-align: center; flex-shrink: 0;
}
.safety-hero-glow {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 40% 80% at 30% 50%, ${T.green}14, transparent 60%),
    radial-gradient(ellipse 35% 70% at 70% 40%, ${T.accent}10, transparent 55%);
}
.safety-hero-grid {
  position: absolute; inset: 0; opacity: .03; pointer-events: none;
  background-image: linear-gradient(${T.green} 1px, transparent 1px), linear-gradient(90deg, ${T.green} 1px, transparent 1px);
  background-size: 36px 36px;
}
.safety-shield {
  width: 80px; height: 80px; border-radius: 50%; margin: 0 auto 20px;
  background: linear-gradient(135deg, ${T.green}30, ${T.accent}20);
  border: 2px solid ${T.green}55; display: flex; align-items: center; justify-content: center;
  font-size: 36px; position: relative; z-index: 1;
  box-shadow: 0 0 40px ${T.green}30;
}
.safety-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 30px; letter-spacing: -.3px; margin-bottom: 10px; position: relative; z-index: 1; }
.safety-sub { font-size: 15px; color: ${T.textMid}; line-height: 1.7; max-width: 560px; margin: 0 auto; position: relative; z-index: 1; }
.safety-body { padding: 32px 40px; max-width: 860px; margin: 0 auto; }

.safety-section { margin-bottom: 36px; }
.safety-section-title {
  font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; letter-spacing: -.2px;
  margin-bottom: 14px; display: flex; align-items: center; gap: 10px;
}
.safety-section-title::after { content: ''; flex: 1; height: 1px; background: ${T.border}; }

.safety-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; margin-bottom: 8px; }
.safety-card {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 13px; padding: 16px;
  transition: all .14s; position: relative; overflow: hidden;
}
.safety-card:hover { border-color: ${T.borderHi}; transform: translateY(-2px); }
.safety-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--sc, ${T.green}); opacity: .7; }
.sc-icon { font-size: 28px; margin-bottom: 10px; }
.sc-title { font-size: 14px; font-weight: 700; margin-bottom: 5px; }
.sc-desc { font-size: 12px; color: ${T.textDim}; line-height: 1.6; }

.safety-commitment { background: ${T.card}; border: 1px solid ${T.border}; border-radius: 13px; padding: 16px 18px; margin-bottom: 10px; display: flex; gap: 12px; align-items: flex-start; }
.sc-check { font-size: 18px; flex-shrink: 0; margin-top: 1px; }
.sc-comm-title { font-size: 13px; font-weight: 700; margin-bottom: 3px; }
.sc-comm-desc { font-size: 12px; color: ${T.textDim}; line-height: 1.6; }

.safety-contact-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; }
.safety-contact-card {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 12px; padding: 14px;
  text-align: center; cursor: pointer; transition: all .14s;
}
.safety-contact-card:hover { border-color: var(--cc, ${T.accent}); transform: translateY(-1px); }
.scc-icon { font-size: 24px; margin-bottom: 8px; }
.scc-title { font-size: 13px; font-weight: 700; margin-bottom: 3px; }
.scc-desc { font-size: 11px; color: ${T.textDim}; line-height: 1.5; }

/* -- REPORT MODAL -- */
.report-modal { max-width: 480px; }
.report-category-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
.report-cat {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 10px;
  padding: 11px 12px; cursor: pointer; transition: all .14s; display: flex; align-items: center; gap: 9px;
}
.report-cat:hover { border-color: ${T.borderHi}; }
.report-cat.selected { background: ${T.redLo}; border-color: ${T.red}55; }
.rc-icon { font-size: 20px; flex-shrink: 0; }
.rc-label { font-size: 12px; font-weight: 600; }
.rc-desc { font-size: 10px; color: ${T.textDim}; margin-top: 1px; }
.report-confirm {
  text-align: center; padding: 10px 0 4px;
}
.report-confirm-icon { font-size: 44px; margin-bottom: 12px; }
.report-confirm-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; margin-bottom: 6px; color: var(--g); }
.report-confirm-desc { font-size: 13px; color: ${T.textMid}; line-height: 1.65; }

/* -- CONTENT RATING BADGE -- */
.content-rating {
  display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 5px;
  font-size: 10px; font-weight: 800; border: 1px solid; flex-shrink: 0; letter-spacing: .3px;
}
.cr-all   { background: ${T.greenLo};  border-color: ${T.green}44;  color: var(--g); }
.cr-teen  { background: ${T.accentLo}; border-color: ${T.accent}44; color: var(--a); }
.cr-mature{ background: ${T.redLo};    border-color: ${T.red}44;    color: var(--r); }

/* -- MOD QUEUE (sidebar) -- */
.mod-queue-item {
  display: flex; gap: 9px; padding: 9px 0; border-bottom: 1px solid ${T.border};
  cursor: pointer; transition: all .12s;
}
.mod-queue-item:last-child { border-bottom: none; }
.mod-queue-item:hover { background: ${T.card}; margin: 0 -16px; padding: 9px 16px; border-radius: 8px; }
.mqi-type { font-size: 16px; flex-shrink: 0; }
.mqi-info { flex: 1; min-width: 0; }
.mqi-title { font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mqi-meta { font-size: 10px; color: ${T.textDim}; margin-top: 1px; }
.mqi-badge { font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 4px; margin-left: auto; flex-shrink: 0; }
.mqi-badge.urgent { background: ${T.redLo}; color: var(--r); border: 1px solid ${T.red}44; }
.mqi-badge.review { background: ${T.goldLo}; color: var(--gold); border: 1px solid ${T.gold}44; }

/* ==========================================
   PARENT DASHBOARD CSS
   ========================================== */

/* parent dashboard shell */
.pd-shell { display: flex; height: 100%; overflow: hidden; }
.pd-main  { flex: 1; overflow-y: auto; min-width: 0; }
.pd-aside { width: 280px; min-width: 280px; border-left: 1px solid ${T.border}; overflow-y: auto; background: ${T.surface}; }

/* parent hero */
.pd-hero {
  position: relative; overflow: hidden; flex-shrink: 0;
  background: linear-gradient(135deg, #001a0e, #001220, #0d0a00);
  padding: 32px 28px 26px; border-bottom: 1px solid ${T.border};
}
.pd-hero-glow {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 35% 80% at 5% 50%, ${T.green}16 0%, transparent 55%),
    radial-gradient(ellipse 30% 60% at 95% 40%, ${T.gold}12 0%, transparent 55%);
}
.pd-hero-grid {
  position: absolute; inset: 0; opacity: .03; pointer-events: none;
  background-image: linear-gradient(${T.green} 1px, transparent 1px), linear-gradient(90deg, ${T.green} 1px, transparent 1px);
  background-size: 32px 32px;
}
.pd-hero-content { position: relative; z-index: 1; display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
.pd-child-avatar {
  width: 72px; height: 72px; border-radius: 50%; flex-shrink: 0;
  background: linear-gradient(135deg, ${T.purple}, ${T.accent});
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif; font-weight: 800; font-size: 28px; color: #fff;
  border: 3px solid ${T.bg};
  box-shadow: 0 0 0 2px ${T.green}88, 0 8px 28px ${T.green}25;
  position: relative;
}
.pd-child-avatar::after {
  content: '🛡️'; position: absolute; bottom: -4px; right: -4px; font-size: 18px;
  background: ${T.bg}; border-radius: 50%; padding: 1px;
}
.pd-hero-info { flex: 1; }
.pd-child-name { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 22px; margin-bottom: 4px; }
.pd-child-sub  { font-size: 13px; color: ${T.textMid}; margin-bottom: 8px; }
.pd-tags { display: flex; gap: 7px; flex-wrap: wrap; }
.pd-tag {
  font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 99px;
  border: 1px solid; white-space: nowrap;
}

/* age countdown */
.pd-age-bar {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 13px; padding: 16px 18px;
  margin: 0 28px 20px; position: relative; overflow: hidden;
}
.pd-age-bar::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, var(--g), var(--gold));
}
.pd-age-progress { height: 8px; background: ${T.border}; border-radius: 99px; overflow: hidden; margin: 8px 0 5px; }
.pd-age-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--g), var(--gold)); transition: width 1s ease; }
.pd-age-labels { display: flex; justify-content: space-between; font-size: 10px; color: ${T.textDim}; font-family: 'JetBrains Mono', monospace; }

/* activity cards */
.pd-stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px,1fr)); gap: 10px; padding: 0 28px 20px; }
.pd-stat-card {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 12px;
  padding: 14px; text-align: center;
}
.pd-stat-num { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 26px; margin-bottom: 3px; }
.pd-stat-lbl { font-size: 10px; color: ${T.textDim}; text-transform: uppercase; letter-spacing: .8px; }

/* activity feed */
.pd-section { padding: 0 28px 20px; }
.pd-section-title {
  font-size: 11px; font-weight: 700; letter-spacing: 1.8px; text-transform: uppercase;
  color: ${T.textDim}; margin-bottom: 12px; display: flex; align-items: center; gap: 9px;
}
.pd-section-title::after { content: ''; flex: 1; height: 1px; background: ${T.border}; }

.pd-activity-row {
  display: flex; gap: 10px; padding: 10px 0; border-bottom: 1px solid ${T.border}88;
  align-items: flex-start;
}
.pd-activity-row:last-child { border-bottom: none; }
.pd-act-icon { font-size: 18px; flex-shrink: 0; width: 28px; text-align: center; margin-top: 1px; }
.pd-act-info { flex: 1; min-width: 0; }
.pd-act-title { font-size: 13px; font-weight: 600; line-height: 1.4; margin-bottom: 2px; }
.pd-act-meta  { font-size: 11px; color: ${T.textDim}; }
.pd-act-time  { font-size: 10px; color: ${T.textDim}; flex-shrink: 0; font-family: 'JetBrains Mono', monospace; margin-top: 2px; }

/* controls */
.pd-control-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 0; border-bottom: 1px solid ${T.border}88;
}
.pd-control-row:last-child { border-bottom: none; }
.pd-ctrl-info { flex: 1; }
.pd-ctrl-title { font-size: 13px; font-weight: 600; margin-bottom: 2px; }
.pd-ctrl-desc  { font-size: 11px; color: ${T.textDim}; line-height: 1.5; }
.pd-toggle {
  width: 42px; height: 24px; border-radius: 99px; cursor: pointer; transition: background .2s;
  position: relative; flex-shrink: 0; border: none; margin-left: 12px;
}
.pd-toggle::after {
  content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px;
  border-radius: 50%; background: #fff; transition: transform .2s; box-shadow: 0 1px 4px #00000040;
}
.pd-toggle.on  { background: var(--g); }
.pd-toggle.on::after  { transform: translateX(18px); }
.pd-toggle.off { background: ${T.border}; }

/* aside sections */
.pd-aside-sec { padding: 14px 16px; border-bottom: 1px solid ${T.border}; }
.pd-aside-title { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: ${T.textDim}; margin-bottom: 11px; }

/* handover panel */
.handover-card {
  background: linear-gradient(135deg, #1a1200, #0a1200);
  border: 1px solid ${T.gold}44; border-radius: 13px; padding: 16px;
  position: relative; overflow: hidden;
}
.handover-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, var(--gold), var(--g));
}
.handover-glow {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(ellipse 60% 80% at 50% 0%, ${T.gold}10 0%, transparent 55%);
}
.handover-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 14px; color: ${T.gold}; margin-bottom: 5px; position: relative; z-index: 1; }
.handover-desc  { font-size: 11px; color: ${T.textDim}; line-height: 1.6; margin-bottom: 12px; position: relative; z-index: 1; }
.handover-countdown { display: flex; gap: 8px; margin-bottom: 12px; position: relative; z-index: 1; }
.hc-unit { flex: 1; text-align: center; background: ${T.card}; border: 1px solid ${T.border}; border-radius: 8px; padding: 8px 4px; }
.hc-num  { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 20px; color: ${T.gold}; }
.hc-lbl  { font-size: 9px; color: ${T.textDim}; text-transform: uppercase; letter-spacing: .8px; }

/* 18th birthday notification modal */
.birthday-modal {
  position: fixed; inset: 0; z-index: 9998;
  background: rgba(0,0,0,.88); backdrop-filter: blur(14px);
  display: flex; align-items: center; justify-content: center; padding: 20px;
  animation: ulFadeIn .3s ease;
}
.birthday-card {
  background: ${T.surface}; border: 1px solid ${T.gold}55; border-radius: 20px;
  max-width: 500px; width: 100%; overflow: hidden; position: relative;
  animation: ulCardIn .5s cubic-bezier(.16,1,.3,1);
  box-shadow: 0 40px 100px #00000090, 0 0 60px ${T.gold}20;
}
.birthday-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, var(--gold), var(--g), var(--a)); }
.birthday-header { padding: 32px 28px 24px; text-align: center; background: linear-gradient(135deg, #1a1200, #0a1200); border-bottom: 1px solid ${T.gold}33; }
.birthday-emoji  { font-size: 56px; margin-bottom: 14px; }
.birthday-title  { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 26px; letter-spacing: -.3px; margin-bottom: 8px; color: ${T.gold}; }
.birthday-sub    { font-size: 14px; color: ${T.textMid}; line-height: 1.65; }
.birthday-body   { padding: 22px 28px; }
.birthday-option {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 12px;
  padding: 14px 16px; margin-bottom: 10px; cursor: pointer; transition: all .14s;
  display: flex; gap: 12px; align-items: flex-start;
}
.birthday-option:hover { border-color: ${T.borderHi}; transform: translateY(-1px); }
.birthday-option.selected { border-color: ${T.gold}66; background: ${T.goldLo}; }
.bo-icon  { font-size: 22px; flex-shrink: 0; margin-top: 2px; }
.bo-title { font-size: 14px; font-weight: 700; margin-bottom: 4px; }
.bo-desc  { font-size: 12px; color: ${T.textDim}; line-height: 1.55; }
.birthday-footer { padding: 0 28px 24px; display: flex; flex-direction: column; gap: 9px; }

/* -- 16-17 PARENT VERIFICATION FLOW -- */

/* SMS code input */
.sms-code-row { display: flex; gap: 8px; justify-content: center; margin: 16px 0; }
.sms-digit {
  width: 46px; height: 54px; border-radius: 10px; text-align: center;
  background: ${T.card}; border: 2px solid ${T.border}; color: ${T.text};
  font-family: 'JetBrains Mono', monospace; font-size: 22px; font-weight: 700;
  outline: none; transition: all .14s;
}
.sms-digit:focus { border-color: ${T.accent}; box-shadow: 0 0 0 3px ${T.accentLo}; }
.sms-digit.filled { border-color: ${T.green}66; background: ${T.greenLo}; }

/* verification steps indicator */
.verify-steps { display: flex; align-items: center; gap: 0; margin-bottom: 22px; }
.vstep {
  display: flex; align-items: center; gap: 6px; flex: 1;
  font-size: 11px; font-weight: 600; padding: 7px 10px; border-radius: 8px; transition: all .2s;
}
.vstep.done   { color: var(--g); }
.vstep.active { color: var(--a); background: ${T.accentLo}; }
.vstep.pending{ color: ${T.textDim}; }
.vstep-num {
  width: 20px; height: 20px; border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 800;
  border: 1.5px solid currentColor;
}
.vstep.done .vstep-num { background: var(--g); color: #000; border-color: var(--g); }
.vstep-connector { flex: 1; height: 1px; background: ${T.border}; max-width: 24px; }

/* pending / cooling-off state */
.pending-card {
  background: linear-gradient(135deg, #001a12, #001220);
  border: 1px solid ${T.green}44; border-radius: 14px;
  padding: 20px; margin: 4px 0; position: relative; overflow: hidden;
}
.pending-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,var(--g),var(--a)); }
.pending-pulse {
  width: 56px; height: 56px; border-radius: 50%; margin: 0 auto 14px;
  background: radial-gradient(circle, ${T.green}30, transparent 70%);
  display: flex; align-items: center; justify-content: center; font-size: 26px;
  animation: ggPulse 2.5s ease-in-out infinite;
}
.cooling-timer {
  display: flex; gap: 8px; justify-content: center; margin: 12px 0;
}
.ct-unit {
  text-align: center; background: ${T.card}; border: 1px solid ${T.border};
  border-radius: 8px; padding: 8px 12px; min-width: 56px;
}
.ct-num { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 22px; color: ${T.gold}; }
.ct-lbl { font-size: 9px; color: ${T.textDim}; text-transform: uppercase; letter-spacing: .8px; }

/* verification method badges */
.verify-method-badge {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 9px; border-radius: 99px; font-size: 10px; font-weight: 700;
  border: 1px solid; white-space: nowrap;
}
.vmb-confirmed { background: ${T.greenLo}; border-color: ${T.green}44; color: var(--g); }
.vmb-pending   { background: ${T.goldLo};  border-color: ${T.gold}44;  color: var(--gold); }
.vmb-required  { background: ${T.redLo};   border-color: ${T.red}44;   color: var(--r); }

/* ==========================================
   COLLAPSIBLE RIGHT PANEL
   ========================================== */

/* expanded state */
/* .right-panel - see collapsible panel section */
.right-panel.collapsed {
  width: 52px; min-width: 52px;
}
.right-panel.collapsed .rp-section,
.right-panel.collapsed .rp-title,
.right-panel.collapsed .gg-widget,
.right-panel.collapsed .trend-row,
.right-panel.collapsed .rp-link { display: none; }

/* collapse toggle button */
.rp-toggle {
  position: absolute; top: 14px; left: -13px; z-index: 30;
  width: 26px; height: 26px; border-radius: 50%;
  background: ${T.surface}; border: 1px solid ${T.border};
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: all .15s; font-size: 12px;
  color: ${T.textDim};
  box-shadow: -2px 0 8px rgba(0,0,0,.3);
}
.rp-toggle:hover { background: ${T.card}; color: ${T.text}; border-color: ${T.borderHi}; }

/* collapsed icon rail */
.rp-icon-rail {
  display: none; flex-direction: column; align-items: center;
  gap: 8px; padding: 56px 0 16px;
}
.right-panel.collapsed .rp-icon-rail { display: flex; }
.rp-rail-icon {
  width: 36px; height: 36px; border-radius: 10px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all .14s; color: ${T.textDim}; font-size: 16px;
  position: relative;
}
.rp-rail-icon:hover { background: ${T.card}; color: ${T.text}; }
.rp-rail-icon .rail-tip {
  position: absolute; right: calc(100% + 8px); top: 50%; transform: translateY(-50%);
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 7px;
  padding: 4px 9px; font-size: 11px; font-weight: 600; color: ${T.text};
  white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .13s;
}
.rp-rail-icon:hover .rail-tip { opacity: 1; }

/* WayFinder constellation mini-logo */
.wf-constellation {
  width: 36px; height: 36px; border-radius: 10px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, #12082a, #0a0416);
  border: 1px solid rgba(192,132,252,.25);
  transition: all .15s; position: relative;
}
.wf-constellation:hover {
  border-color: rgba(192,132,252,.6);
  box-shadow: 0 0 16px rgba(124,58,237,.35);
}
.wf-constellation svg { overflow: visible; }
/* stars pulse */
.wf-star { animation: wfStarPulse 3s ease-in-out infinite; }
.wf-star:nth-child(2) { animation-delay: .6s; }
.wf-star:nth-child(3) { animation-delay: 1.2s; }
.wf-star:nth-child(4) { animation-delay: 1.8s; }
.wf-star:nth-child(5) { animation-delay: 2.4s; }
@keyframes wfStarPulse {
  0%,100% { opacity: .6; r: 1.5; }
  50%      { opacity: 1;  r: 2.2; }
}

/* ==========================================
   COMMUNITY SPACES
   ========================================== */

.comm-space-layout {
  display: flex; height: 100%; overflow: hidden;
}

/* channel sidebar */
.cs-sidebar {
  width: 220px; min-width: 220px; background: ${T.deep};
  border-right: 1px solid ${T.border}; display: flex; flex-direction: column;
  overflow: hidden;
}
.cs-sidebar-header {
  padding: 16px 14px 12px; border-bottom: 1px solid ${T.border}; flex-shrink: 0;
}
.cs-comm-name {
  font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 15px;
  letter-spacing: -.3px; margin-bottom: 3px; display: flex; align-items: center; gap: 7px;
}
.cs-comm-online { font-size: 11px; color: ${T.textDim}; display: flex; align-items: center; gap: 5px; }
.cs-channel-list { flex: 1; overflow-y: auto; padding: 8px 6px; }
.cs-channel-list::-webkit-scrollbar { width: 3px; }
.cs-channel-list::-webkit-scrollbar-thumb { background: ${T.border}; }
.cs-section-label {
  font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
  color: ${T.textDim}; padding: 8px 8px 4px; display: flex; align-items: center;
  justify-content: space-between;
}
.cs-channel {
  display: flex; align-items: center; gap: 7px; padding: 6px 8px; border-radius: 7px;
  cursor: pointer; transition: all .12s; color: ${T.textDim}; font-size: 13px; font-weight: 500;
  margin-bottom: 1px; position: relative;
}
.cs-channel:hover { background: ${T.card}; color: ${T.text}; }
.cs-channel.active { background: ${T.accentLo}; color: var(--a); }
.cs-channel-icon { font-size: 13px; opacity: .6; flex-shrink: 0; width: 16px; text-align: center; }
.cs-channel-name { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cs-channel-badge {
  font-size: 9px; font-weight: 800; padding: 1px 5px; border-radius: 99px;
  background: var(--r); color: #fff; flex-shrink: 0;
}
/* voice channel members */
.cs-voice-members { padding: 2px 8px 4px 32px; }
.cs-voice-member {
  display: flex; align-items: center; gap: 6px; padding: 3px 4px;
  font-size: 12px; color: ${T.textDim}; border-radius: 5px;
}
.cs-voice-member.speaking { color: var(--g); }
.cs-vm-dot { width: 6px; height: 6px; border-radius: 50%; background: ${T.textDim}; flex-shrink: 0; }
.cs-voice-member.speaking .cs-vm-dot { background: var(--g); animation: blink 1s ease-in-out infinite; }
.cs-voice-member.speaking .cs-vm-name { color: var(--g); }
.cs-vm-name { font-size: 12px; }
.cs-vm-mic { font-size: 11px; opacity: .5; }

/* channel member list sidebar (right) */
.cs-members {
  width: 180px; min-width: 180px; background: ${T.deep};
  border-left: 1px solid ${T.border}; overflow-y: auto; padding: 12px 8px;
}
.cs-members::-webkit-scrollbar { width: 3px; }
.cs-members-section { margin-bottom: 16px; }
.cs-members-label {
  font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
  color: ${T.textDim}; padding: 0 6px 8px;
}
.cs-member {
  display: flex; align-items: center; gap: 8px; padding: 6px 6px;
  border-radius: 8px; cursor: pointer; transition: all .12s;
}
.cs-member:hover { background: ${T.card}; }
.cs-member-av {
  width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 10px; font-weight: 700; color: #fff; position: relative;
}
.cs-member-status {
  position: absolute; bottom: -1px; right: -1px; width: 8px; height: 8px;
  border-radius: 50%; border: 2px solid ${T.deep};
}
.cs-member-name { font-size: 12px; font-weight: 600; }
.cs-member-role { font-size: 10px; color: ${T.textDim}; }

/* text channel main area */
.cs-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; min-width: 0; }
.cs-main-header {
  padding: 12px 18px; border-bottom: 1px solid ${T.border}; flex-shrink: 0;
  display: flex; align-items: center; gap: 10px; background: ${T.surface};
}
.cs-main-channel-name {
  font-weight: 700; font-size: 15px; display: flex; align-items: center; gap: 6px;
}
.cs-main-topic { font-size: 12px; color: ${T.textDim}; margin-left: 6px; }

/* messages */
.cs-messages {
  flex: 1; overflow-y: auto; padding: 16px 18px;
  display: flex; flex-direction: column; gap: 2px;
}
.cs-messages::-webkit-scrollbar { width: 4px; }
.cs-messages::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 2px; }
.cs-msg {
  display: flex; gap: 12px; padding: 4px 6px; border-radius: 8px;
  transition: background .1s; align-items: flex-start;
}
.cs-msg:hover { background: ${T.card}; }
.cs-msg.grouped { padding-top: 1px; }
.cs-msg-av {
  width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700; color: #fff; margin-top: 2px;
}
.cs-msg.grouped .cs-msg-av { visibility: hidden; }
.cs-msg-body { flex: 1; min-width: 0; }
.cs-msg-header { display: flex; align-items: baseline; gap: 8px; margin-bottom: 3px; }
.cs-msg.grouped .cs-msg-header { display: none; }
.cs-msg-name { font-size: 14px; font-weight: 700; }
.cs-msg-time { font-size: 11px; color: ${T.textDim}; font-family: 'JetBrains Mono', monospace; }
.cs-msg-text { font-size: 14px; color: ${T.textMid}; line-height: 1.55; word-break: break-word; }
.cs-msg-reactions { display: flex; gap: 5px; margin-top: 5px; flex-wrap: wrap; }
.cs-reaction {
  display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 99px;
  font-size: 12px; cursor: pointer; transition: all .12s;
}
.cs-reaction:hover { border-color: ${T.accent}55; background: ${T.accentLo}; }
.cs-reaction.mine { background: ${T.accentLo}; border-color: ${T.accent}44; }

/* date separator */
.cs-date-sep {
  display: flex; align-items: center; gap: 10px; padding: 12px 0; margin: 4px 0;
}
.cs-date-sep::before, .cs-date-sep::after {
  content: ''; flex: 1; height: 1px; background: ${T.border};
}
.cs-date-text { font-size: 10px; font-weight: 700; color: ${T.textDim}; letter-spacing: 1px; white-space: nowrap; }

/* message input */
.cs-input-bar {
  padding: 12px 18px; flex-shrink: 0; background: ${T.surface};
  border-top: 1px solid ${T.border};
}
.cs-input-wrap {
  display: flex; align-items: flex-end; gap: 10px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 12px;
  padding: 10px 14px; transition: border-color .14s;
}
.cs-input-wrap:focus-within { border-color: ${T.accent}55; box-shadow: 0 0 0 3px ${T.accentLo}; }
.cs-input {
  flex: 1; background: none; border: none; outline: none;
  color: ${T.text}; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px;
  resize: none; max-height: 120px; min-height: 22px; line-height: 1.5;
}
.cs-input::placeholder { color: ${T.textDim}; }
.cs-input-actions { display: flex; gap: 6px; align-items: center; flex-shrink: 0; }
.cs-input-btn {
  width: 30px; height: 30px; border-radius: 8px; border: none; cursor: pointer;
  background: none; color: ${T.textDim}; font-size: 16px; display: flex; align-items: center;
  justify-content: center; transition: all .13s;
}
.cs-input-btn:hover { background: ${T.surface}; color: ${T.text}; }
.cs-send {
  width: 34px; height: 34px; border-radius: 9px; border: none; cursor: pointer;
  background: linear-gradient(135deg, var(--a), var(--p)); color: #000; font-size: 16px;
  display: flex; align-items: center; justify-content: center; transition: all .14s;
  font-weight: 700; flex-shrink: 0;
}
.cs-send:hover { filter: brightness(1.1); transform: translateY(-1px); }

/* voice channel UI */
.cs-voice-main {
  flex: 1; display: flex; flex-direction: column; align-items: center;
  justify-content: center; gap: 32px; padding: 40px;
  background: radial-gradient(ellipse 60% 50% at 50% 40%, rgba(0,200,150,.05) 0%, transparent 70%);
}
.cv-room {
  width: 100%; max-width: 600px; background: ${T.card}; border: 1px solid ${T.border};
  border-radius: 20px; overflow: hidden;
}
.cv-room-header {
  padding: 16px 20px; border-bottom: 1px solid ${T.border};
  display: flex; align-items: center; gap: 10px;
  background: linear-gradient(90deg, ${T.greenLo}, transparent);
}
.cv-live-badge {
  display: flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 99px;
  background: ${T.greenLo}; border: 1px solid ${T.green}44; color: var(--g);
  font-size: 11px; font-weight: 700; margin-left: auto;
}
.cv-participants { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 12px; padding: 20px; }
.cv-participant {
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  padding: 14px 10px; background: ${T.surface}; border-radius: 14px;
  border: 1px solid ${T.border}; transition: all .14s; cursor: pointer;
  position: relative;
}
.cv-participant:hover { border-color: ${T.borderHi}; }
.cv-participant.speaking {
  border-color: ${T.green}66;
  box-shadow: 0 0 0 2px ${T.green}33;
}
.cv-av {
  width: 52px; height: 52px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; font-weight: 700; color: #fff; position: relative;
}
.cv-av-ring {
  position: absolute; inset: -3px; border-radius: 50%;
  border: 2px solid var(--g); opacity: 0; transition: opacity .2s;
}
.cv-participant.speaking .cv-av-ring { opacity: 1; animation: cv-ring-pulse 1s ease-in-out infinite; }
@keyframes cv-ring-pulse { 0%,100%{transform:scale(1);opacity:.8} 50%{transform:scale(1.06);opacity:.5} }
.cv-name { font-size: 12px; font-weight: 600; text-align: center; }
.cv-mic-off { position: absolute; top: 8px; right: 8px; font-size: 12px; }
.cv-controls {
  display: flex; gap: 10px; justify-content: center; padding: 16px 20px;
  border-top: 1px solid ${T.border};
}
.cv-ctrl {
  display: flex; align-items: center; gap: 7px; padding: 9px 18px;
  border-radius: 10px; font-size: 13px; font-weight: 600; cursor: pointer;
  transition: all .14s; border: 1px solid ${T.border}; background: ${T.surface};
  color: ${T.textMid};
}
.cv-ctrl:hover { border-color: ${T.borderHi}; color: ${T.text}; }
.cv-ctrl.active { background: ${T.greenLo}; border-color: ${T.green}44; color: var(--g); }
.cv-ctrl.danger { border-color: ${T.red}44; color: ${T.red}; }
.cv-ctrl.danger:hover { background: ${T.redLo}; }

/* =========================================
   PROFILE BANNER CUSTOMISATION
   ========================================= */
.banner-editor {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 16px;
  padding: 20px; margin-bottom: 20px;
}
.banner-editor-preview {
  height: 140px; border-radius: 12px; overflow: hidden; position: relative;
  margin-bottom: 16px; cursor: pointer;
}
.banner-editor-preview img {
  width: 100%; height: 100%; object-fit: cover; display: block;
}
.banner-upload-overlay {
  position: absolute; inset: 0; background: rgba(0,0,0,.5);
  display: flex; align-items: center; justify-content: center;
  opacity: 0; transition: opacity .15s; border-radius: 12px;
  font-size: 13px; font-weight: 600; color: #fff; gap: 7px;
}
.banner-editor-preview:hover .banner-upload-overlay { opacity: 1; }
.banner-presets {
  display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px;
}
.banner-preset {
  width: 52px; height: 36px; border-radius: 8px; cursor: pointer;
  border: 2px solid transparent; transition: all .14s; flex-shrink: 0;
}
.banner-preset:hover { transform: scale(1.06); }
.banner-preset.active { border-color: #fff; box-shadow: 0 0 0 2px ${T.accent}; }
.banner-section-label {
  font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
  color: ${T.textDim}; margin-bottom: 8px; display: block;
}
.banner-patterns {
  display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px;
}
.banner-pattern {
  width: 52px; height: 36px; border-radius: 8px; cursor: pointer;
  border: 2px solid ${T.border}; transition: all .14s; overflow: hidden;
  position: relative;
}
.banner-pattern.active { border-color: var(--a); }
.banner-pattern:hover { border-color: ${T.borderHi}; }

/* photo avatar upload */
.photo-upload-ring {
  position: relative; cursor: pointer; display: inline-block;
}
.photo-upload-ring:hover .photo-upload-overlay { opacity: 1; }
.photo-upload-overlay {
  position: absolute; inset: 0; border-radius: 50%;
  background: rgba(0,0,0,.55); display: flex; align-items: center;
  justify-content: center; opacity: 0; transition: opacity .15s;
  font-size: 20px; cursor: pointer;
}
.photo-upload-ring:hover .photo-upload-overlay,
div:hover > .photo-hover-overlay { opacity: 1 !important; }

/* =========================================
   XP BAR — profile + dock user
   ========================================= */
.xp-bar-wrap {
  margin-top: 6px; min-width: 180px;
}
.xp-bar-labels {
  display: flex; justify-content: space-between; align-items: baseline;
  margin-bottom: 4px;
}
.xp-bar-level {
  font-family: 'Outfit', sans-serif; font-weight: 900; font-size: 13px;
  color: var(--gold); letter-spacing: -.3px;
}
.xp-bar-next { font-size: 10px; color: ${T.textDim}; font-family: 'JetBrains Mono', monospace; }
.xp-bar-track {
  height: 5px; background: rgba(255,255,255,.08); border-radius: 99px; overflow: hidden;
  position: relative;
}
.xp-bar-fill {
  height: 100%; border-radius: 99px; position: relative;
  background: linear-gradient(90deg, var(--gold), var(--a));
  transition: width .6s cubic-bezier(.34,1.56,.64,1);
}
.xp-bar-fill::after {
  content: ''; position: absolute; top: 0; right: 0; bottom: 0; width: 20px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.4));
  border-radius: 99px;
}
.xp-bar-sub {
  font-size: 10px; color: ${T.textDim}; margin-top: 4px;
  font-family: 'JetBrains Mono', monospace;
}

/* =========================================
   GAMES HUB — dedicated section
   ========================================= */
.games-hub { padding: 24px 28px; max-width: 1100px; margin: 0 auto; }
.games-hub-header {
  display: flex; align-items: center; gap: 14px; margin-bottom: 24px; flex-wrap: wrap;
}
.games-hub-search {
  flex: 1; max-width: 320px; display: flex; align-items: center; gap: 8px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 10px;
  padding: 9px 13px; transition: all .14s;
}
.games-hub-search:focus-within { border-color: rgba(157,110,255,.4); box-shadow: 0 0 0 3px rgba(124,58,237,.1); }
.games-hub-search input { flex:1; background:none; border:none; outline:none; color:${T.text}; font-size:13px; font-family:'Plus Jakarta Sans',sans-serif; }
.games-hub-search input::placeholder { color:${T.textDim}; }
.games-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px;
}
.game-hub-card {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 18px;
  overflow: hidden; cursor: pointer; transition: all .2s; position: relative;
}
.game-hub-card:hover { border-color: var(--ghc-color, ${T.borderHi}); transform: translateY(-2px); box-shadow: 0 12px 40px rgba(0,0,0,.3); }
.ghc-banner {
  height: 90px; position: relative; overflow: hidden;
  background: linear-gradient(135deg, var(--ghc-color, ${T.accent})22, var(--ghc-color, ${T.accent})06);
  display: flex; align-items: center; justify-content: center;
}
.ghc-emoji { font-size: 48px; opacity: .7; }
.ghc-following-badge {
  position: absolute; top: 10px; right: 10px;
  background: rgba(0,0,0,.6); backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.15); border-radius: 99px;
  padding: 3px 10px; font-size: 10px; font-weight: 700; color: #fff;
}
.ghc-following-badge.following { background: ${T.greenLo}; border-color: ${T.green}44; color: var(--g); }
.ghc-body { padding: 14px 16px; }
.ghc-name { font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 16px; letter-spacing: -.3px; margin-bottom: 4px; }
.ghc-meta { font-size: 12px; color: ${T.textDim}; display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.ghc-online { display: flex; align-items: center; gap: 5px; }
.ghc-online-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--ghc-color, ${T.green}); animation: blink 2s ease-in-out infinite; }
.ghc-tags { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 12px; }
.ghc-tag { font-size: 10px; padding: 2px 8px; border-radius: 99px; background: ${T.surface}; border: 1px solid ${T.border}; color: ${T.textDim}; }
.ghc-footer { display: flex; align-items: center; justify-content: space-between; }
.ghc-rank { font-size: 11px; color: var(--ghc-color, ${T.accent}); font-weight: 600; }

/* =========================================
   SPACES PAGE — 3-tab restructure
   ========================================= */
.spaces-search {
  padding: 16px 28px 0; max-width: 1100px; margin: 0 auto;
}
.spaces-search-bar {
  display: flex; align-items: center; gap: 9px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 12px;
  padding: 10px 16px; transition: all .14s; margin-bottom: 0;
}
.spaces-search-bar:focus-within { border-color: rgba(157,110,255,.4); box-shadow: 0 0 0 3px rgba(124,58,237,.1); }
.spaces-search-bar input { flex:1; background:none; border:none; outline:none; color:${T.text}; font-size:14px; font-family:'Plus Jakarta Sans',sans-serif; }
.spaces-search-bar input::placeholder { color:${T.textDim}; }

/* =========================================
   PARENT DOCK BUTTON — shield accounts
   ========================================= */
.dock-parent-btn {
  display: flex; flex-direction: column; align-items: center; gap: 3px;
  padding: 6px 12px; border-radius: 12px; cursor: pointer; transition: all .15s;
  background: ${T.greenLo}; border: 1px solid ${T.green}33; position: relative;
}
.dock-parent-btn:hover { background: rgba(0,200,150,.18); border-color: ${T.green}66; }
.dock-parent-icon { font-size: 18px; line-height: 1; }
.dock-parent-label { font-size: 10px; font-weight: 700; color: var(--g); white-space: nowrap; }
.dock-parent-pip {
  position: absolute; top: 4px; right: 8px; width: 7px; height: 7px;
  border-radius: 50%; background: var(--g); border: 1.5px solid ${T.bg};
  animation: blink 2s ease-in-out infinite;
}

/* ==========================================
   LEGAL MODAL  -  ToS / Privacy Policy
   ========================================== */
.legal-modal-wrap {
  position: fixed; inset: 0; z-index: 10000;
  background: rgba(0,0,0,.75); backdrop-filter: blur(12px);
  display: flex; align-items: center; justify-content: center;
  padding: 20px; animation: appIn .2s ease;
}
.legal-modal {
  background: #0c0e1a; border: 1px solid rgba(255,255,255,.08);
  border-radius: 20px; width: 100%; max-width: 720px;
  max-height: 88vh; display: flex; flex-direction: column;
  box-shadow: 0 40px 100px rgba(0,0,0,.8);
  animation: ulCardIn .3s cubic-bezier(.16,1,.3,1);
}
.legal-modal-header {
  padding: 20px 28px 18px; border-bottom: 1px solid rgba(255,255,255,.07);
  display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
}
.legal-modal-title {
  font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 18px; letter-spacing: -.4px;
  background: linear-gradient(135deg,#c084fc,#5bc8ff);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.legal-modal-close {
  width: 32px; height: 32px; border-radius: 8px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,.05); color: rgba(255,255,255,.4); font-size: 16px;
  transition: all .13s; border: 1px solid rgba(255,255,255,.07); flex-shrink: 0;
}
.legal-modal-close:hover { background: rgba(255,255,255,.1); color: #fff; }
.legal-modal-meta {
  padding: 10px 28px; background: rgba(124,58,237,.06);
  border-bottom: 1px solid rgba(255,255,255,.05); flex-shrink: 0;
  font-size: 11px; color: rgba(255,255,255,.3); display: flex; gap: 20px;
  font-family: 'JetBrains Mono', monospace; letter-spacing: .5px;
}
.legal-modal-body {
  flex: 1; overflow-y: auto; padding: 28px 28px 0;
  scroll-behavior: smooth;
}
.legal-modal-body::-webkit-scrollbar { width: 4px; }
.legal-modal-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,.12); border-radius: 2px; }
/* Legal content typography */
.legal-h1 {
  font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 22px;
  letter-spacing: -.5px; margin: 0 0 6px; color: #fff;
}
.legal-h2 {
  font-family: 'Outfit', sans-serif; font-weight: 700; font-size: 16px;
  letter-spacing: -.2px; margin: 28px 0 10px; color: #fff;
  padding-top: 28px; border-top: 1px solid rgba(255,255,255,.06);
}
.legal-h2:first-of-type { border-top: none; padding-top: 0; }
.legal-p {
  font-size: 13.5px; color: rgba(255,255,255,.55); line-height: 1.8;
  margin: 0 0 14px;
}
.legal-ul {
  margin: 0 0 14px; padding-left: 0; list-style: none;
}
.legal-ul li {
  font-size: 13.5px; color: rgba(255,255,255,.5); line-height: 1.7;
  padding: 4px 0 4px 18px; position: relative;
}
.legal-ul li::before {
  content: ''; position: absolute; left: 4px; top: 13px;
  width: 5px; height: 5px; border-radius: 50%; background: rgba(192,132,252,.5);
}
.legal-highlight {
  background: rgba(124,58,237,.1); border: 1px solid rgba(124,58,237,.2);
  border-radius: 10px; padding: 14px 16px; margin: 0 0 18px;
  font-size: 13px; color: rgba(255,255,255,.65); line-height: 1.7;
}
.legal-highlight strong { color: #c084fc; }
.legal-age-banner {
  background: linear-gradient(135deg, rgba(255,23,68,.1), rgba(124,58,237,.08));
  border: 1px solid rgba(255,23,68,.25); border-radius: 12px;
  padding: 16px 18px; margin: 0 0 24px;
  display: flex; gap: 12px; align-items: flex-start;
}
.legal-age-banner-icon { font-size: 22px; flex-shrink: 0; }
.legal-age-banner-text { font-size: 13px; color: rgba(255,255,255,.7); line-height: 1.65; }
.legal-age-banner-text strong { color: #ff4d6a; font-weight: 700; }
/* Footer */
.legal-modal-footer {
  padding: 20px 28px; border-top: 1px solid rgba(255,255,255,.07);
  flex-shrink: 0; display: flex; align-items: center;
  justify-content: space-between; gap: 12px; flex-wrap: wrap;
}
.legal-scroll-note { font-size: 11px; color: rgba(255,255,255,.25); flex: 1; }
.legal-agree-btn {
  padding: 11px 28px; border-radius: 11px; border: none; cursor: pointer;
  background: linear-gradient(135deg, #7c3aed, #a78bfa);
  color: #fff; font-family: 'Outfit', sans-serif; font-weight: 700;
  font-size: 14px; transition: all .16s;
  box-shadow: 0 4px 20px rgba(124,58,237,.4);
}
.legal-agree-btn:hover { filter: brightness(1.1); transform: translateY(-1px); }
.legal-decline-btn {
  padding: 11px 20px; border-radius: 11px; cursor: pointer;
  background: transparent; border: 1px solid rgba(255,255,255,.1);
  color: rgba(255,255,255,.4); font-size: 13px; font-weight: 600; transition: all .14s;
}
.legal-decline-btn:hover { border-color: rgba(255,255,255,.2); color: rgba(255,255,255,.6); }


/* ==========================================
   SETTINGS PAGE
   ========================================== */
.settings-shell { max-width: 720px; margin: 0 auto; padding: 28px 28px 60px; }
.settings-section {
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 18px;
  overflow: hidden; margin-bottom: 20px;
}
.settings-section-head {
  padding: 18px 22px 14px; border-bottom: 1px solid ${T.border};
  display: flex; align-items: center; gap: 10px;
}
.settings-section-icon { font-size: 18px; flex-shrink: 0; }
.settings-section-title { font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 15px; letter-spacing: -.2px; }
.settings-section-sub   { font-size: 11px; color: ${T.textDim}; margin-top: 1px; }
.settings-row {
  display: flex; align-items: center; gap: 14px; padding: 14px 22px;
  border-bottom: 1px solid ${T.border};
}
.settings-row:last-child { border-bottom: none; }
.settings-row-info { flex: 1; min-width: 0; }
.settings-row-label { font-size: 13px; font-weight: 600; margin-bottom: 2px; }
.settings-row-sub   { font-size: 11px; color: ${T.textDim}; line-height: 1.5; }
.settings-row-action { flex-shrink: 0; }
.settings-input {
  width: 100%; background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 10px;
  padding: 10px 13px; color: ${T.text}; font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 13px; outline: none; transition: border-color .13s; box-sizing: border-box;
}
.settings-input:focus { border-color: ${T.accent}60; box-shadow: 0 0 0 3px ${T.accentLo}; }
.settings-input::placeholder { color: ${T.textDim}; }
.settings-toggle {
  width: 42px; height: 24px; border-radius: 99px; cursor: pointer;
  background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.15);
  position: relative; transition: all .2s; flex-shrink: 0;
}
.settings-toggle.on { background: ${T.accent}; border-color: ${T.accent}; }
.settings-toggle-knob {
  position: absolute; top: 2px; left: 2px; width: 18px; height: 18px;
  border-radius: 50%; background: #fff; transition: transform .2s;
  box-shadow: 0 1px 4px rgba(0,0,0,.3);
}
.settings-toggle.on .settings-toggle-knob { transform: translateX(18px); }
.settings-danger-btn {
  padding: 9px 18px; border-radius: 10px; border: 1px solid ${T.red}44;
  background: ${T.redLo}; color: ${T.red}; font-size: 13px; font-weight: 700;
  cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; transition: all .14s;
}
.settings-danger-btn:hover { background: ${T.red}22; border-color: ${T.red}88; }
.settings-save-btn {
  padding: 10px 24px; border-radius: 11px; border: none; cursor: pointer;
  background: linear-gradient(135deg, #7c3aed, #a78bfa); color: #fff;
  font-family: 'Outfit', sans-serif; font-weight: 700; font-size: 14px;
  transition: all .16s; box-shadow: 0 4px 16px rgba(124,58,237,.4);
}
.settings-save-btn:hover { filter: brightness(1.08); transform: translateY(-1px); }
.settings-save-btn:disabled { opacity: .45; cursor: not-allowed; transform: none; }

/* Edit profile inline in profile page */
.edit-profile-wrap { padding: 24px 28px; max-width: 600px; }
.edit-profile-avatar-row { display: flex; align-items: center; gap: 18px; margin-bottom: 28px; }
.edit-profile-av {
  width: 72px; height: 72px; border-radius: 50%; flex-shrink: 0;
  background: linear-gradient(135deg,#9d6eff,#00e5ff);
  display: flex; align-items: center; justify-content: center;
  font-size: 22px; font-weight: 700; color: #fff; position: relative; overflow: hidden;
}
.edit-profile-av img { width: 100%; height: 100%; object-fit: cover; }
.edit-field { margin-bottom: 18px; }
.edit-field label { display: block; font-size: 12px; font-weight: 700; color: ${T.textMid}; margin-bottom: 7px; letter-spacing: .3px; }
.edit-field-hint { font-size: 11px; color: ${T.textDim}; margin-top: 4px; }
.edit-char-count { font-size: 10px; color: ${T.textDim}; text-align: right; margin-top: 3px; }
/* ==========================================
   WAYFINDER TOUR
   ========================================== */

/* Overlay */
.tour-overlay {
  position: fixed; inset: 0; z-index: 9990;
  pointer-events: all;
  transition: background .5s ease;
}

/* Spotlight cutout via box-shadow */
.tour-spotlight {
  position: fixed; z-index: 9991;
  border-radius: 14px;
  box-shadow:
    0 0 0 4px rgba(192,132,252,.6),
    0 0 0 6px rgba(124,58,237,.25),
    0 0 40px rgba(124,58,237,.3),
    0 0 0 9999px rgba(3,4,12,.82);
  pointer-events: none;
  transition: all .5s cubic-bezier(.4,0,.2,1);
}
.tour-spotlight.intro {
  box-shadow: 0 0 0 9999px rgba(3,4,12,.92);
  border-radius: 0;
}
.tour-spotlight.pill { border-radius: 99px; }

/* WayFinder card */
.tour-card {
  position: fixed; z-index: 9995;
  bottom: 32px; right: 32px;
  width: 340px;
  background: linear-gradient(135deg, #0e0820 0%, #070410 100%);
  border: 1px solid rgba(192,132,252,.22);
  border-radius: 18px;
  box-shadow: 0 24px 60px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.04) inset;
  animation: tourCardIn .45s cubic-bezier(.16,1,.3,1);
  overflow: hidden;
}
@keyframes tourCardIn {
  from { opacity:0; transform: translateY(16px) scale(.97); }
  to   { opacity:1; transform: translateY(0) scale(1); }
}
.tour-card::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(192,132,252,.5), rgba(91,200,255,.3), transparent);
}
.tour-card-head {
  display: flex; align-items: center; gap: 10px;
  padding: 16px 18px 12px;
}
.tour-wf-orb {
  width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0;
  background: radial-gradient(circle at 35% 35%, #2a0e54, #0e0420);
  border: 1px solid rgba(192,132,252,.3);
  display: flex; align-items: center; justify-content: center;
  position: relative;
}
.tour-wf-orb svg { overflow: visible; }
.tour-wf-name {
  font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 13px;
  color: #c084fc; letter-spacing: .2px;
}
.tour-wf-status {
  font-size: 10px; color: rgba(192,132,252,.45); margin-top: 1px;
  font-family: 'JetBrains Mono', monospace; letter-spacing: .5px;
}
.tour-card-body {
  padding: 0 18px 14px;
  font-size: 14px; color: rgba(255,255,255,.75); line-height: 1.65;
  min-height: 52px;
}
.tour-card-body em { color: #c084fc; font-style: normal; font-weight: 600; }
.tour-card-body strong { color: #5bc8ff; font-weight: 700; }
.tour-card-foot {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 18px; border-top: 1px solid rgba(255,255,255,.06);
}
.tour-dots { display: flex; gap: 5px; align-items: center; }
.tour-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: rgba(255,255,255,.15); transition: all .2s;
}
.tour-dot.active {
  background: #c084fc; width: 18px; border-radius: 3px;
  box-shadow: 0 0 8px rgba(192,132,252,.6);
}
.tour-dot.done { background: rgba(192,132,252,.4); }
.tour-actions { display: flex; gap: 8px; }
.tour-skip {
  font-size: 12px; color: rgba(255,255,255,.25); cursor: pointer;
  padding: 6px 10px; border-radius: 8px; transition: all .14s;
}
.tour-skip:hover { color: rgba(255,255,255,.5); background: rgba(255,255,255,.05); }
.tour-next {
  display: flex; align-items: center; gap: 6px;
  padding: 8px 16px; border-radius: 10px; border: none; cursor: pointer;
  background: linear-gradient(135deg, #7c3aed, #a78bfa);
  color: #fff; font-family: 'Outfit', sans-serif; font-weight: 700;
  font-size: 13px; transition: all .16s; letter-spacing: -.1px;
  box-shadow: 0 4px 16px rgba(124,58,237,.45);
}
.tour-next:hover { filter: brightness(1.1); transform: translateY(-1px); }
.tour-next.finish { background: linear-gradient(135deg, #00c896, #00e5d4); color: #000; }
.tour-next.finish:hover { box-shadow: 0 4px 20px rgba(0,200,150,.45); }

/* Typewriter cursor */
@keyframes tourBlink { 0%,100%{opacity:1} 50%{opacity:0} }
.tour-cursor {
  display: inline-block; width: 2px; height: 14px;
  background: #c084fc; margin-left: 2px; vertical-align: middle;
  animation: tourBlink .7s ease-in-out infinite;
  border-radius: 1px;
}

/* Intro card — centred, no spotlight */
.tour-card.center {
  bottom: 50%; right: 50%;
  transform: translate(50%, 50%);
  left: auto; width: 380px;
}
.tour-card.center.animating { animation: tourCardIn .5s cubic-bezier(.16,1,.3,1); }

/* Finish confetti burst */
@keyframes tourConfetti {
  0%   { transform: translate(0,0) rotate(0deg) scale(1); opacity:1; }
  100% { transform: translate(var(--cx),var(--cy)) rotate(var(--cr)) scale(0); opacity:0; }
}
.tour-confetti-piece {
  position: fixed; z-index: 9999; width: 8px; height: 8px; border-radius: 2px;
  animation: tourConfetti .9s ease-out forwards;
  pointer-events: none;
}

/* ==========================================
   ONBOARDING  -  Game Selection
   ========================================== */
.onboard-wrap {
  position: fixed; inset: 0; z-index: 9985;
  background: #050409; display: flex; align-items: center; justify-content: center;
  padding: 24px; animation: appIn .4s ease;
}
.onboard-card {
  width: 100%; max-width: 780px; max-height: 88vh;
  display: flex; flex-direction: column;
}
.onboard-head { text-align: center; margin-bottom: 28px; }
.onboard-title {
  font-family: 'Outfit', sans-serif; font-weight: 900;
  font-size: clamp(26px,4vw,38px); letter-spacing: -.8px; margin-bottom: 8px;
}
.onboard-title em { font-style: normal; background: linear-gradient(135deg,#c084fc,#5bc8ff); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
.onboard-sub { font-size: 15px; color: rgba(255,255,255,.35); font-weight: 300; }
.onboard-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(150px,1fr));
  gap: 12px; overflow-y: auto; padding: 4px 2px; flex: 1;
}
.onboard-grid::-webkit-scrollbar { width: 4px; }
.onboard-grid::-webkit-scrollbar-thumb { background: rgba(255,255,255,.1); border-radius: 2px; }
.onboard-game {
  background: rgba(255,255,255,.03); border: 1.5px solid rgba(255,255,255,.08);
  border-radius: 16px; padding: 16px 12px; cursor: pointer; text-align: center;
  transition: all .18s; position: relative; overflow: hidden;
}
.onboard-game:hover { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.15); transform: translateY(-2px); }
.onboard-game.selected {
  border-color: #a78bfa; background: rgba(124,58,237,.12);
  box-shadow: 0 0 0 1px rgba(167,139,250,.3), 0 8px 24px rgba(124,58,237,.2);
}
.onboard-game-emoji { font-size: 36px; margin-bottom: 8px; display: block; }
.onboard-game-name { font-size: 12px; font-weight: 700; line-height: 1.3; }
.onboard-game-check {
  position: absolute; top: 8px; right: 8px; width: 18px; height: 18px;
  border-radius: 50%; background: #7c3aed; border: 2px solid #a78bfa;
  display: flex; align-items: center; justify-content: center;
  font-size: 10px; color: #fff; font-weight: 800;
  transform: scale(0); transition: transform .2s cubic-bezier(.34,1.56,.64,1);
}
.onboard-game.selected .onboard-game-check { transform: scale(1); }
.onboard-foot { margin-top: 24px; display: flex; align-items: center; justify-content: space-between; }
.onboard-count { font-size: 13px; color: rgba(255,255,255,.35); }
.onboard-count span { color: #c084fc; font-weight: 700; }

/* ==========================================
   NOTIFICATIONS
   ========================================== */
.notif-bell-wrap { position: relative; }
.notif-bell {
  width: 36px; height: 36px; border-radius: 10px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08);
  font-size: 18px; transition: all .14s; position: relative;
}
.notif-bell:hover { background: rgba(255,255,255,.09); border-color: rgba(255,255,255,.15); }
.notif-pip {
  position: absolute; top: 4px; right: 4px; width: 8px; height: 8px;
  border-radius: 50%; background: #ff4d6a; border: 1.5px solid #050409;
  animation: blink 2s ease-in-out infinite;
}
.notif-panel {
  position: fixed; top: 64px; right: 16px; width: 360px; max-height: 520px;
  background: #0c0e1a; border: 1px solid rgba(255,255,255,.09);
  border-radius: 18px; overflow: hidden; z-index: 200;
  box-shadow: 0 24px 60px rgba(0,0,0,.7);
  animation: ulCardIn .25s cubic-bezier(.16,1,.3,1);
  display: flex; flex-direction: column;
}
.notif-panel-head {
  padding: 16px 18px 12px; border-bottom: 1px solid rgba(255,255,255,.06);
  display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
}
.notif-panel-title { font-family:'Outfit',sans-serif; font-weight:800; font-size:16px; }
.notif-actions { display:flex; gap:10px; }
.notif-action-btn { font-size:11px; color:rgba(255,255,255,.35); cursor:pointer; font-weight:600; transition:color .13s; }
.notif-action-btn:hover { color:rgba(255,255,255,.7); }
.notif-list { flex:1; overflow-y:auto; }
.notif-list::-webkit-scrollbar { width:3px; }
.notif-list::-webkit-scrollbar-thumb { background:rgba(255,255,255,.1); border-radius:2px; }
.notif-item {
  display:flex; gap:11px; padding:13px 18px; cursor:pointer; transition:background .12s;
  border-bottom:1px solid rgba(255,255,255,.04); position:relative;
}
.notif-item:hover { background:rgba(255,255,255,.03); }
.notif-item.unread { background:rgba(124,58,237,.05); }
.notif-item.unread::before { content:''; position:absolute; left:6px; top:50%; transform:translateY(-50%); width:4px; height:4px; border-radius:50%; background:#c084fc; }
.notif-icon { width:36px; height:36px; border-radius:50%; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:16px; }
.notif-body { flex:1; min-width:0; }
.notif-text { font-size:13px; line-height:1.5; color:rgba(255,255,255,.75); }
.notif-text strong { color:#fff; font-weight:700; }
.notif-time { font-size:11px; color:rgba(255,255,255,.3); margin-top:2px; font-family:'JetBrains Mono',monospace; }
.notif-empty { padding:40px 20px; text-align:center; color:rgba(255,255,255,.25); font-size:13px; }

/* ==========================================
   DIRECT MESSAGES
   ========================================== */
.dm-layout { display:flex; height:100%; overflow:hidden; }
.dm-sidebar {
  width:260px; min-width:260px; border-right:1px solid rgba(255,255,255,.06);
  display:flex; flex-direction:column; background:rgba(255,255,255,.01);
}
.dm-sidebar-head {
  padding:18px 16px 12px; border-bottom:1px solid rgba(255,255,255,.06);
  display:flex; align-items:center; justify-content:space-between; flex-shrink:0;
}
.dm-sidebar-title { font-family:'Outfit',sans-serif; font-weight:800; font-size:16px; }
.dm-new-btn {
  width:28px; height:28px; border-radius:8px; background:rgba(124,58,237,.2);
  border:1px solid rgba(124,58,237,.4); display:flex; align-items:center;
  justify-content:center; cursor:pointer; font-size:16px; color:#a78bfa; transition:all .14s;
}
.dm-new-btn:hover { background:rgba(124,58,237,.35); }
.dm-search { padding:10px 12px; border-bottom:1px solid rgba(255,255,255,.05); flex-shrink:0; }
.dm-search-input {
  width:100%; background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08);
  border-radius:9px; padding:8px 12px; color:#fff; font-size:13px; outline:none;
  font-family:'Plus Jakarta Sans',sans-serif; box-sizing:border-box;
}
.dm-search-input:focus { border-color:rgba(124,58,237,.5); }
.dm-search-input::placeholder { color:rgba(255,255,255,.25); }
.dm-conv-list { flex:1; overflow-y:auto; padding:6px; }
.dm-conv-list::-webkit-scrollbar { width:3px; }
.dm-conv-list::-webkit-scrollbar-thumb { background:rgba(255,255,255,.1); }
.dm-conv-item {
  display:flex; gap:10px; padding:10px 10px; border-radius:11px; cursor:pointer;
  transition:background .12s; align-items:center; margin-bottom:2px;
}
.dm-conv-item:hover { background:rgba(255,255,255,.05); }
.dm-conv-item.active { background:rgba(124,58,237,.12); }
.dm-conv-av { width:38px; height:38px; border-radius:50%; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:700; color:#fff; position:relative; }
.dm-conv-online { position:absolute; bottom:0; right:0; width:9px; height:9px; border-radius:50%; border:2px solid #0c0e1a; }
.dm-conv-info { flex:1; min-width:0; }
.dm-conv-name { font-size:13px; font-weight:700; display:flex; justify-content:space-between; align-items:baseline; }
.dm-conv-time { font-size:10px; color:rgba(255,255,255,.3); font-family:'JetBrains Mono',monospace; font-weight:400; }
.dm-conv-preview { font-size:12px; color:rgba(255,255,255,.35); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:1px; }
.dm-conv-pip { width:7px; height:7px; border-radius:50%; background:#c084fc; flex-shrink:0; }
/* DM thread */
.dm-thread { flex:1; display:flex; flex-direction:column; overflow:hidden; min-width:0; }
.dm-thread-head {
  padding:13px 18px; border-bottom:1px solid rgba(255,255,255,.06);
  display:flex; align-items:center; gap:11px; flex-shrink:0; background:rgba(255,255,255,.01);
}
.dm-thread-av { width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:700; color:#fff; flex-shrink:0; }
.dm-thread-name { font-weight:700; font-size:15px; }
.dm-thread-status { font-size:11px; color:rgba(255,255,255,.35); margin-top:1px; }
.dm-messages { flex:1; overflow-y:auto; padding:16px 18px; display:flex; flex-direction:column; gap:3px; }
.dm-messages::-webkit-scrollbar { width:4px; }
.dm-messages::-webkit-scrollbar-thumb { background:rgba(255,255,255,.1); }
.dm-msg { display:flex; gap:9px; max-width:80%; }
.dm-msg.me { align-self:flex-end; flex-direction:row-reverse; }
.dm-msg-av { width:28px; height:28px; border-radius:50%; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:700; color:#fff; margin-top:2px; }
.dm-msg.grouped .dm-msg-av { visibility:hidden; }
.dm-bubble {
  padding:9px 13px; border-radius:14px; font-size:13.5px; line-height:1.55;
  background:rgba(255,255,255,.07); color:rgba(255,255,255,.85); max-width:100%;
}
.dm-msg.me .dm-bubble { background:rgba(124,58,237,.3); border:1px solid rgba(124,58,237,.3); color:#fff; border-radius:14px 4px 14px 14px; }
.dm-msg:not(.me) .dm-bubble { border-radius:4px 14px 14px 14px; }
.dm-msg-time { font-size:10px; color:rgba(255,255,255,.2); text-align:right; margin-top:2px; font-family:'JetBrains Mono',monospace; }
.dm-msg.me .dm-msg-time { text-align:right; }
.dm-context-banner {
  margin:12px 18px 0; padding:10px 14px; border-radius:10px;
  background:rgba(124,58,237,.08); border:1px solid rgba(124,58,237,.2);
  font-size:12px; color:rgba(255,255,255,.5); display:flex; gap:8px; align-items:flex-start; flex-shrink:0;
}
.dm-input-bar { padding:12px 18px; flex-shrink:0; border-top:1px solid rgba(255,255,255,.06); }
.dm-input-wrap {
  display:flex; align-items:flex-end; gap:9px; background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.09); border-radius:14px; padding:10px 14px; transition:all .14s;
}
.dm-input-wrap:focus-within { border-color:rgba(124,58,237,.45); box-shadow:0 0 0 3px rgba(124,58,237,.1); }
.dm-input { flex:1; background:none; border:none; outline:none; color:#fff; font-size:14px; font-family:'Plus Jakarta Sans',sans-serif; resize:none; max-height:100px; min-height:22px; line-height:1.5; }
.dm-input::placeholder { color:rgba(255,255,255,.2); }
.dm-send { width:32px; height:32px; border-radius:9px; border:none; cursor:pointer; background:linear-gradient(135deg,#7c3aed,#a78bfa); color:#fff; font-size:15px; display:flex; align-items:center; justify-content:center; transition:all .14s; flex-shrink:0; font-weight:700; }
.dm-send:hover { filter:brightness(1.12); transform:translateY(-1px); }
.dm-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; color:rgba(255,255,255,.2); }
.dm-empty-icon { font-size:44px; }

/* ==========================================
   SEARCH
   ========================================== */
.search-panel {
  position:fixed; top:64px; left:50%; transform:translateX(-50%);
  width:min(640px,95vw); max-height:560px; background:#0c0e1a;
  border:1px solid rgba(255,255,255,.09); border-radius:18px; overflow:hidden; z-index:200;
  box-shadow:0 24px 60px rgba(0,0,0,.7); display:flex; flex-direction:column;
  animation:ulCardIn .2s cubic-bezier(.16,1,.3,1);
}
.search-input-row {
  padding:14px 16px; border-bottom:1px solid rgba(255,255,255,.06);
  display:flex; align-items:center; gap:10px; flex-shrink:0;
}
.search-main-input {
  flex:1; background:none; border:none; outline:none; color:#fff;
  font-size:15px; font-family:'Plus Jakarta Sans',sans-serif;
}
.search-main-input::placeholder { color:rgba(255,255,255,.25); }
.search-close-btn { font-size:20px; cursor:pointer; color:rgba(255,255,255,.3); transition:color .13s; }
.search-close-btn:hover { color:#fff; }
.search-results { flex:1; overflow-y:auto; }
.search-results::-webkit-scrollbar { width:3px; }
.search-results::-webkit-scrollbar-thumb { background:rgba(255,255,255,.1); }
.search-section-label { padding:10px 16px 4px; font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:rgba(255,255,255,.25); }
.search-result-item {
  display:flex; gap:11px; padding:10px 16px; cursor:pointer; transition:background .12s; align-items:center;
}
.search-result-item:hover { background:rgba(255,255,255,.04); }
.search-result-icon { width:34px; height:34px; border-radius:9px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:18px; }
.search-result-name { font-size:13px; font-weight:700; }
.search-result-sub { font-size:11px; color:rgba(255,255,255,.35); margin-top:1px; }
.search-result-tag { margin-left:auto; font-size:10px; padding:2px 7px; border-radius:99px; background:rgba(255,255,255,.06); color:rgba(255,255,255,.4); font-weight:600; flex-shrink:0; }
.search-empty { padding:32px 20px; text-align:center; color:rgba(255,255,255,.25); font-size:13px; }
.search-suggestions { padding:8px 0; }
.search-sug-label { padding:8px 16px 4px; font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:rgba(255,255,255,.2); }
.search-sug-row { display:flex; flex-wrap:wrap; gap:7px; padding:4px 16px 12px; }
.search-sug-pill { padding:5px 13px; border-radius:99px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08); font-size:12px; color:rgba(255,255,255,.45); cursor:pointer; transition:all .13s; }
.search-sug-pill:hover { background:rgba(255,255,255,.09); color:#fff; }

/* ==========================================
   CLIP UPLOAD MODAL
   ========================================== */
.clip-upload-wrap { position:fixed; inset:0; z-index:9993; background:rgba(0,0,0,.72); backdrop-filter:blur(14px); display:flex; align-items:center; justify-content:center; padding:20px; animation:appIn .2s ease; }
.clip-upload-modal { background:#0c0e1a; border:1px solid rgba(255,255,255,.09); border-radius:22px; width:100%; max-width:560px; overflow:hidden; box-shadow:0 40px 100px rgba(0,0,0,.8); animation:ulCardIn .3s cubic-bezier(.16,1,.3,1); }
.cup-head { padding:20px 24px 16px; border-bottom:1px solid rgba(255,255,255,.07); display:flex; align-items:center; justify-content:space-between; }
.cup-title { font-family:'Outfit',sans-serif; font-weight:800; font-size:17px; }
.cup-close { width:30px; height:30px; border-radius:8px; background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08); display:flex; align-items:center; justify-content:center; cursor:pointer; font-size:15px; color:rgba(255,255,255,.4); transition:all .13s; }
.cup-close:hover { background:rgba(255,255,255,.1); color:#fff; }
.cup-steps { display:flex; padding:0 24px; gap:0; border-bottom:1px solid rgba(255,255,255,.06); }
.cup-step { padding:11px 0; font-size:12px; font-weight:700; color:rgba(255,255,255,.25); border-bottom:2px solid transparent; flex:1; text-align:center; transition:all .14s; }
.cup-step.active { color:#c084fc; border-bottom-color:#c084fc; }
.cup-step.done { color:rgba(0,200,150,.7); }
.cup-body { padding:24px; }
/* drop zone */
.cup-drop {
  border:2px dashed rgba(255,255,255,.12); border-radius:16px; padding:40px 20px;
  text-align:center; cursor:pointer; transition:all .18s;
}
.cup-drop:hover, .cup-drop.drag { border-color:rgba(124,58,237,.6); background:rgba(124,58,237,.06); }
.cup-drop-icon { font-size:40px; margin-bottom:12px; display:block; }
.cup-drop-title { font-weight:700; font-size:15px; margin-bottom:5px; }
.cup-drop-sub { font-size:12px; color:rgba(255,255,255,.35); }
.cup-preview { border-radius:14px; overflow:hidden; margin-bottom:16px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08); padding:16px; display:flex; gap:14px; align-items:center; }
.cup-preview-thumb { width:80px; height:56px; border-radius:9px; background:rgba(124,58,237,.15); display:flex; align-items:center; justify-content:center; font-size:28px; flex-shrink:0; }
.cup-preview-info { flex:1; min-width:0; }
.cup-field { margin-bottom:16px; }
.cup-field label { display:block; font-size:12px; font-weight:700; color:rgba(255,255,255,.45); margin-bottom:7px; letter-spacing:.3px; }
.cup-input { width:100%; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.09); border-radius:11px; padding:11px 14px; color:#fff; font-size:14px; outline:none; font-family:'Plus Jakarta Sans',sans-serif; transition:all .14s; box-sizing:border-box; }
.cup-input:focus { border-color:rgba(124,58,237,.5); box-shadow:0 0 0 3px rgba(124,58,237,.1); }
.cup-input::placeholder { color:rgba(255,255,255,.2); }
.cup-foot { padding:0 24px 20px; display:flex; gap:10px; justify-content:flex-end; }

/* ==========================================
   ADMIN DASHBOARD + MOD TOOLS
   ========================================== */

/* Layout */
.admin-wrap { padding: 24px 28px; max-width: 1200px; margin: 0 auto; }
.admin-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 28px; flex-wrap: wrap; gap: 12px;
}
.admin-title {
  font-family: 'Outfit', sans-serif; font-weight: 900; font-size: 24px;
  letter-spacing: -.5px; display: flex; align-items: center; gap: 10px;
}
.admin-badge {
  font-size: 10px; font-weight: 800; padding: 3px 9px; border-radius: 99px;
  background: rgba(255,80,0,.15); color: #ff7a3c;
  border: 1px solid rgba(255,80,0,.3); letter-spacing: 1px; text-transform: uppercase;
}
.admin-live-dot {
  width: 8px; height: 8px; border-radius: 50%; background: #00c896;
  animation: blink 1.5s ease-in-out infinite; flex-shrink: 0;
}
.admin-tabs {
  display: flex; gap: 0; border-bottom: 1px solid rgba(255,255,255,.07);
  margin-bottom: 24px; overflow-x: auto;
}
.admin-tabs::-webkit-scrollbar { display: none; }
.admin-tab {
  padding: 10px 20px; font-size: 13px; font-weight: 600; cursor: pointer;
  color: rgba(255,255,255,.35); border-bottom: 2px solid transparent;
  transition: all .14s; white-space: nowrap;
}
.admin-tab:hover { color: rgba(255,255,255,.7); }
.admin-tab.active { color: #ff7a3c; border-bottom-color: #ff7a3c; }

/* Stat cards */
.admin-stats { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px,1fr)); gap: 14px; margin-bottom: 24px; }
.admin-stat {
  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07);
  border-radius: 14px; padding: 16px 18px; position: relative; overflow: hidden;
}
.admin-stat::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: var(--stat-color, rgba(255,255,255,.1));
}
.admin-stat-icon { font-size: 22px; margin-bottom: 10px; display: block; }
.admin-stat-val {
  font-family: 'Outfit', sans-serif; font-weight: 900; font-size: 28px;
  letter-spacing: -1px; line-height: 1; margin-bottom: 4px;
  color: var(--stat-color, #fff);
}
.admin-stat-label { font-size: 12px; color: rgba(255,255,255,.35); font-weight: 500; }
.admin-stat-delta {
  font-size: 11px; font-weight: 700; margin-top: 6px;
  display: flex; align-items: center; gap: 4px;
}
.admin-stat-delta.up { color: #00c896; }
.admin-stat-delta.down { color: #ff4d6a; }

/* Grid panels */
.admin-grid { display: grid; gap: 16px; }
.admin-grid-2 { grid-template-columns: 1fr 1fr; }
.admin-grid-3 { grid-template-columns: 2fr 1fr; }
@media (max-width: 900px) { .admin-grid-2, .admin-grid-3 { grid-template-columns: 1fr; } }

.admin-panel {
  background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.07);
  border-radius: 16px; overflow: hidden;
}
.admin-panel-head {
  padding: 14px 18px 12px; border-bottom: 1px solid rgba(255,255,255,.06);
  display: flex; align-items: center; justify-content: space-between;
}
.admin-panel-title { font-size: 13px; font-weight: 700; letter-spacing: .2px; }
.admin-panel-body { padding: 16px 18px; }

/* Chart bar */
.chart-bar-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
.chart-bar-label { font-size: 12px; color: rgba(255,255,255,.5); width: 100px; flex-shrink: 0; text-align: right; }
.chart-bar-track { flex: 1; height: 8px; background: rgba(255,255,255,.06); border-radius: 99px; overflow: hidden; }
.chart-bar-fill { height: 100%; border-radius: 99px; transition: width .6s cubic-bezier(.34,1.56,.64,1); }
.chart-bar-val { font-size: 11px; color: rgba(255,255,255,.4); font-family: 'JetBrains Mono', monospace; width: 48px; flex-shrink: 0; }

/* Sparkline chart (canvas-based) */
.admin-sparkline { width: 100%; height: 80px; display: block; }

/* Activity feed */
.activity-item {
  display: flex; gap: 10px; padding: 8px 0;
  border-bottom: 1px solid rgba(255,255,255,.04); align-items: flex-start;
}
.activity-item:last-child { border-bottom: none; }
.activity-icon { width: 28px; height: 28px; border-radius: 8px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 13px; }
.activity-text { flex: 1; min-width: 0; font-size: 12px; color: rgba(255,255,255,.6); line-height: 1.5; }
.activity-text strong { color: rgba(255,255,255,.9); font-weight: 600; }
.activity-time { font-size: 10px; color: rgba(255,255,255,.25); font-family: 'JetBrains Mono', monospace; flex-shrink: 0; margin-top: 2px; }

/* ── MOD QUEUE ── */
.mod-queue { display: flex; flex-direction: column; gap: 0; }
.mod-report {
  border-bottom: 1px solid rgba(255,255,255,.05); cursor: pointer; transition: background .12s;
}
.mod-report:hover { background: rgba(255,255,255,.02); }
.mod-report-head {
  display: flex; align-items: center; gap: 12px; padding: 14px 18px;
}
.mod-priority {
  font-size: 9px; font-weight: 800; padding: 3px 8px; border-radius: 99px;
  letter-spacing: 1px; text-transform: uppercase; flex-shrink: 0;
}
.mod-priority.p1 { background: rgba(255,23,68,.15); color: #ff4d6a; border: 1px solid rgba(255,23,68,.3); }
.mod-priority.p2 { background: rgba(255,122,60,.12); color: #ff7a3c; border: 1px solid rgba(255,122,60,.25); }
.mod-priority.p3 { background: rgba(255,204,0,.08); color: #ffcc00; border: 1px solid rgba(255,204,0,.2); }
.mod-sla {
  font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700;
  margin-left: auto; flex-shrink: 0;
}
.mod-sla.urgent { color: #ff4d6a; animation: blink 1s ease-in-out infinite; }
.mod-sla.warn { color: #ff7a3c; }
.mod-sla.ok { color: rgba(255,255,255,.3); }

/* Expanded report */
.mod-report-expand {
  padding: 0 18px 16px; animation: appIn .2s ease;
}
.mod-content-box {
  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07);
  border-radius: 10px; padding: 12px 14px; margin-bottom: 12px;
  font-size: 13px; color: rgba(255,255,255,.6); line-height: 1.6;
}
.mod-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
.mod-action-btn {
  padding: 7px 14px; border-radius: 9px; font-size: 12px; font-weight: 700;
  cursor: pointer; border: 1px solid; transition: all .14s; font-family: 'Plus Jakarta Sans', sans-serif;
}
.mod-action-btn.warn  { color: #ffcc00; border-color: rgba(255,204,0,.3); background: rgba(255,204,0,.06); }
.mod-action-btn.warn:hover  { background: rgba(255,204,0,.14); }
.mod-action-btn.suspend { color: #ff7a3c; border-color: rgba(255,122,60,.3); background: rgba(255,122,60,.06); }
.mod-action-btn.suspend:hover { background: rgba(255,122,60,.14); }
.mod-action-btn.ban   { color: #ff4d6a; border-color: rgba(255,23,68,.3); background: rgba(255,23,68,.06); }
.mod-action-btn.ban:hover  { background: rgba(255,23,68,.14); }
.mod-action-btn.dismiss { color: rgba(255,255,255,.4); border-color: rgba(255,255,255,.12); background: rgba(255,255,255,.04); }
.mod-action-btn.dismiss:hover { background: rgba(255,255,255,.09); color: rgba(255,255,255,.7); }
.mod-action-btn.escalate { color: #c084fc; border-color: rgba(192,132,252,.3); background: rgba(192,132,252,.06); }
.mod-action-btn.escalate:hover { background: rgba(192,132,252,.14); }

/* WayFinder mod assessment */
.mod-wf-panel {
  background: linear-gradient(135deg, #0e0820, #07040f);
  border: 1px solid rgba(192,132,252,.18); border-radius: 11px;
  padding: 13px 15px; margin-bottom: 12px;
}
.mod-wf-head { display: flex; align-items: center; gap: 8px; margin-bottom: 9px; }
.mod-wf-name { font-size: 11px; font-weight: 700; color: #c084fc; letter-spacing: .5px; text-transform: uppercase; }
.mod-wf-text { font-size: 12.5px; color: rgba(255,255,255,.6); line-height: 1.65; }
.mod-wf-text em { color: #c084fc; font-style: normal; font-weight: 600; }
.mod-wf-text strong { color: #fff; }

/* User history row */
.mod-user-row { display: flex; gap: 12px; align-items: center; padding: 10px 14px; background: rgba(255,255,255,.02); border-radius: 9px; margin-bottom: 10px; }

/* Watch list */
.watch-item {
  display: flex; gap: 12px; align-items: center; padding: 12px 18px;
  border-bottom: 1px solid rgba(255,255,255,.05); transition: background .12s;
}
.watch-item:hover { background: rgba(255,255,255,.02); }
.watch-badge { font-size: 9px; font-weight: 800; padding: 2px 7px; border-radius: 99px; letter-spacing: .5px; text-transform: uppercase; }
.watch-badge.escalating { background: rgba(255,122,60,.12); color: #ff7a3c; border: 1px solid rgba(255,122,60,.25); }
.watch-badge.pattern    { background: rgba(255,204,0,.08); color: #ffcc00; border: 1px solid rgba(255,204,0,.2); }
.watch-badge.borderline { background: rgba(124,58,237,.1); color: #c084fc; border: 1px solid rgba(124,58,237,.25); }

/* -- PLACEHOLDER -- */
.page-placeholder {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  height: 100%; padding: 60px 20px; text-align: center;
}
.placeholder-icon { font-size: 48px; margin-bottom: 14px; opacity: .4; }
.placeholder-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; letter-spacing: -.2px; color: ${T.textDim}; }
.placeholder-sub { font-size: 13px; color: ${T.textDim}; margin-top: 6px; }

/* -- MODAL -- */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.75); z-index: 100;
  display: flex; align-items: center; justify-content: center; padding: 20px;
  backdrop-filter: blur(6px); animation: mIn .2s ease;
}
@keyframes mIn { from{opacity:0} to{opacity:1} }
.modal {
  background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 18px;
  width: 100%; max-width: 520px; overflow: hidden;
  animation: mSlide .25s cubic-bezier(.16,1,.3,1);
  box-shadow: 0 30px 80px #00000090;
}
@keyframes mSlide { from{opacity:0;transform:translateY(24px) scale(.97)} to{opacity:1;transform:none} }
.modal-header {
  padding: 20px 22px 16px; border-bottom: 1px solid ${T.border};
  display: flex; align-items: center; justify-content: space-between;
}
.modal-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; }
.modal-close { background: none; border: none; color: ${T.textDim}; cursor: pointer; font-size: 20px; padding: 2px 6px; border-radius: 6px; transition: all .13s; }
.modal-close:hover { background: ${T.card}; color: ${T.text}; }
.modal-body { padding: 20px 22px; max-height: 70vh; overflow-y: auto; }
.modal-footer { padding: 14px 22px; border-top: 1px solid ${T.border}; display: flex; justify-content: flex-end; gap: 10px; }

.form-group { margin-bottom: 16px; }
.form-label { font-size: 12px; font-weight: 700; color: ${T.textMid}; margin-bottom: 6px; display: block; letter-spacing: .3px; }
.form-input {
  width: 100%; background: ${T.card}; border: 1px solid ${T.border}; border-radius: 10px;
  padding: 10px 13px; color: ${T.text}; font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 13px; outline: none; transition: border-color .13s;
}
.form-input:focus { border-color: ${T.accent}60; box-shadow: 0 0 0 3px ${T.accentLo}; }
.form-input::placeholder { color: ${T.textDim}; }
textarea.form-input { resize: vertical; min-height: 80px; }
.form-hint { font-size: 11px; color: ${T.textDim}; margin-top: 4px; }

.platform-connect-row {
  display: flex; align-items: center; gap: 10px; padding: 12px;
  background: ${T.card}; border: 1px solid ${T.border}; border-radius: 11px; margin-bottom: 8px;
  transition: border-color .13s;
}
.platform-connect-row:hover { border-color: ${T.borderHi}; }
.pc-icon { font-size: 22px; flex-shrink: 0; }
.pc-info { flex: 1; }
.pc-name { font-size: 13px; font-weight: 700; }
.pc-desc { font-size: 11px; color: ${T.textDim}; }
.pc-action { flex-shrink: 0; }

/* Emoji picker for community */
.emoji-grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 6px; margin-top: 8px; }
.emoji-opt {
  aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
  font-size: 22px; border-radius: 8px; cursor: pointer; transition: all .13s; background: ${T.card};
  border: 1px solid transparent;
}
.emoji-opt:hover { background: ${T.cardHov}; border-color: ${T.borderHi}; transform: scale(1.1); }
.emoji-opt.selected { border-color: var(--a); background: ${T.accentLo}; }

/* Color accent picker */
.color-grid { display: flex; gap: 8px; margin-top: 6px; }
.color-swatch {
  width: 28px; height: 28px; border-radius: 50%; cursor: pointer; transition: all .14s;
  border: 2px solid transparent;
}
.color-swatch:hover { transform: scale(1.15); }
.color-swatch.selected { border-color: ${T.text}; box-shadow: 0 0 0 2px ${T.bg}; }
`;


// ─────────────────────────────────────────────────────────────
//  ARDEN ICON SYSTEM  —  constellation-style SVG icons
//  All 24×24 viewBox, thin strokes, node dots, purple/gold palette
// ─────────────────────────────────────────────────────────────
const ICONS = {
  // Navigation / section
  feed:       <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.3"/><path d="M9.5 9L9.5 15L15.5 12Z" fill="#fde68a" opacity=".9"/><circle cx="21" cy="4" r="1.8" fill="#c084fc"/></svg>,
  discuss:    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 5Q3 3 5 3L16 3Q18 3 18 5L18 11Q18 13 16 13L8 13L5 16L5 13Q3 13 3 11Z" stroke="currentColor" strokeWidth="1.3"/><path d="M7 14L18 14Q20 14 20 16L20 19Q20 21 18 21L9 21" stroke="#5bc8ff" strokeWidth="1" strokeLinecap="round"/><circle cx="21" cy="21" r="1.4" fill="#5bc8ff" opacity=".8"/></svg>,
  messages:   <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/><path d="M2 7L12 14L22 7" stroke="currentColor" strokeWidth="1.3"/><circle cx="20" cy="5" r="2.5" fill="#050409"/><circle cx="20" cy="5" r="1.8" fill="#00e5ff"/></svg>,
  realm:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="20" r="1.5" fill="#ff4d6a"/><line x1="12" y1="18.5" x2="12" y2="15" stroke="#ff4d6a" strokeWidth="1.2"/><path d="M8.5 14Q12 10.5 15.5 14" stroke="#ff7a3c" strokeWidth="1.1" fill="none" strokeLinecap="round"/><path d="M5.5 11.5Q12 5.5 18.5 11.5" stroke="#ff4d6a" strokeWidth="1.1" fill="none" opacity=".6" strokeLinecap="round"/><path d="M3 9Q12 1.5 21 9" stroke="#c084fc" strokeWidth="1" fill="none" opacity=".35" strokeLinecap="round"/></svg>,
  spaces:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><line x1="12" y1="5" x2="5" y2="17" stroke="currentColor" strokeWidth="1" opacity=".5"/><line x1="12" y1="5" x2="19" y2="17" stroke="currentColor" strokeWidth="1" opacity=".5"/><line x1="5" y1="17" x2="19" y2="17" stroke="#5bc8ff" strokeWidth="1" opacity=".4"/><circle cx="12" cy="5" r="2.5" fill="#c084fc"/><circle cx="5" cy="17" r="2" fill="#a78bfa"/><circle cx="19" cy="17" r="2" fill="#5bc8ff"/><circle cx="12" cy="13" r="1.2" fill="#fde68a" opacity=".7"/></svg>,
  ranks:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="1.5" y="13" width="6" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.1" opacity=".6"/><rect x="9" y="9" width="6" height="12" rx="1.2" stroke="#fde68a" strokeWidth="1.2"/><rect x="16.5" y="15" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.1" opacity=".6"/><circle cx="12" cy="7" r="2.2" fill="#fde68a"/><circle cx="12" cy="7" r="1.1" fill="white"/></svg>,
  shop:       <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 10L12 3L17 10Z" stroke="#fde68a" strokeWidth="1.2" strokeLinejoin="round"/><path d="M5 11L7 10L17 10L19 11L12 21Z" stroke="#fde68a" strokeWidth="1.2" strokeLinejoin="round"/><line x1="5" y1="11" x2="19" y2="11" stroke="#fde68a" strokeWidth="1.2"/><circle cx="12" cy="3" r="1.5" fill="#fde68a"/></svg>,
  safety:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2L21 6L21 12Q21 18 12 22Q3 18 3 12L3 6Z" stroke="#00c896" strokeWidth="1.2" fill="none" strokeLinejoin="round"/><path d="M8.5 12L11 15L15.5 9" stroke="#00e5d4" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="2" r="1.4" fill="#00c896" opacity=".8"/></svg>,
  wayfinder:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><line x1="12" y1="3" x2="20" y2="8" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/><line x1="20" y1="8" x2="17" y2="17" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/><line x1="17" y1="17" x2="7" y2="20" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/><line x1="7" y1="20" x2="4" y2="11" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/><line x1="4" y1="11" x2="12" y2="3" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/><circle cx="12" cy="3" r="2.2" fill="#c084fc"/><circle cx="20" cy="8" r="1.7" fill="#a78bfa"/><circle cx="17" cy="17" r="1.7" fill="#5bc8ff"/><circle cx="7" cy="20" r="1.7" fill="#a78bfa"/><circle cx="4" cy="11" r="2.2" fill="#c084fc"/></svg>,
  dev:        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="8" y="8" width="8" height="8" rx="1.5" stroke="#c084fc" strokeWidth="1.2"/><line x1="12" y1="8" x2="12" y2="3" stroke="#c084fc" strokeWidth="1" strokeLinecap="round"/><line x1="16" y1="12" x2="21" y2="12" stroke="#a78bfa" strokeWidth="1" strokeLinecap="round"/><line x1="12" y1="16" x2="12" y2="21" stroke="#c084fc" strokeWidth="1" strokeLinecap="round"/><line x1="8" y1="12" x2="3" y2="12" stroke="#a78bfa" strokeWidth="1" strokeLinecap="round"/><circle cx="12" cy="3" r="1.5" fill="#c084fc"/><circle cx="12" cy="12" r="1.4" fill="#fde68a" opacity=".8"/></svg>,
  profile:    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.3"/><path d="M4 20Q4 15 12 15Q20 15 20 20" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round"/><circle cx="12" cy="8" r="1.5" fill="#c084fc" opacity=".5"/></svg>,
  parent:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="3" stroke="#00c896" strokeWidth="1.2"/><circle cx="17" cy="8" r="2.2" stroke="#00c896" strokeWidth="1.1" opacity=".65"/><path d="M3 20Q3 15 9 15Q15 15 15 20" stroke="#00c896" strokeWidth="1.2" fill="none" strokeLinecap="round"/><path d="M15 16Q16 14 19 14Q22 14 22 17" stroke="#00c896" strokeWidth="1" fill="none" opacity=".6" strokeLinecap="round"/></svg>,

  // Actions
  search:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.4"/><line x1="15.5" y1="15.5" x2="21" y2="21" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><circle cx="10.5" cy="10.5" r="1.5" fill="#c084fc" opacity=".5"/></svg>,
  share:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="18" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.3"/><circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.3"/><circle cx="18" cy="19" r="2.5" stroke="currentColor" strokeWidth="1.3"/><line x1="8.4" y1="10.7" x2="15.6" y2="6.3" stroke="currentColor" strokeWidth="1.2"/><line x1="8.4" y1="13.3" x2="15.6" y2="17.7" stroke="currentColor" strokeWidth="1.2"/></svg>,
  save:       <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 3H19Q21 3 21 5V21L12 17L3 21V5Q3 3 5 3Z" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinejoin="round"/><line x1="9" y1="3" x2="9" y2="10" stroke="currentColor" strokeWidth="1.1" opacity=".5"/><line x1="15" y1="3" x2="15" y2="10" stroke="currentColor" strokeWidth="1.1" opacity=".5"/></svg>,
  report:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 3L19 3L21 3V15L12 12L3 15V3Z" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinejoin="round"/><line x1="12" y1="7" x2="12" y2="11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><circle cx="12" cy="13.5" r="1" fill="currentColor"/></svg>,
  customise:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.3"/><path d="M12 2V5M12 19V22M2 12H5M19 12H22M4.9 4.9L7 7M17 17L19.1 19.1M4.9 19.1L7 17M17 7L19.1 4.9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><circle cx="12" cy="12" r="1.2" fill="#fde68a" opacity=".7"/></svg>,
  camera:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/><circle cx="12" cy="14" r="4" stroke="currentColor" strokeWidth="1.2"/><path d="M8 7L10 4H14L16 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="14" r="1.5" fill="#c084fc" opacity=".5"/></svg>,
  upload:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 16V4M8 8L12 4L16 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 17V19Q4 21 6 21H18Q20 21 20 19V17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><circle cx="12" cy="4" r="1.4" fill="#c084fc"/></svg>,
  link:       <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  video:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="15" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/><path d="M17 9L22 6V18L17 15Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M7 9L7 15L13 12Z" fill="#fde68a" opacity=".8"/></svg>,
  photo:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.3"/><circle cx="8" cy="9" r="2" stroke="currentColor" strokeWidth="1.2"/><path d="M2 17L7 13L11 16L15 12L22 17" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  screen:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="1.2"/><circle cx="12" cy="10" r="2.5" stroke="#c084fc" strokeWidth="1.2"/><path d="M11 10L11 12L13 11Z" fill="#c084fc"/></svg>,
  gif:        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="2" stroke="#00e5ff" strokeWidth="1.3"/><text x="6" y="15.5" fontSize="7" fontWeight="700" fill="#00e5ff" fontFamily="monospace">GIF</text><circle cx="20" cy="4" r="1.5" fill="#00e5ff"/></svg>,

  // Status / utility
  bell:       <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 22Q9.5 22 9.5 20H14.5Q14.5 22 12 22Z" stroke="currentColor" strokeWidth="1.2"/><path d="M5 18V11Q5 6 12 6Q19 6 19 11V18Z" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinejoin="round"/><line x1="12" y1="6" x2="12" y2="3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  pin:        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L15 8L21 9L17 13L18 19L12 16L6 19L7 13L3 9L9 8Z" stroke="#fde68a" strokeWidth="1.3" fill="none" strokeLinejoin="round"/><circle cx="12" cy="10" r="1.5" fill="#fde68a" opacity=".7"/></svg>,
  lock:       <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="4" y="11" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.3"/><path d="M8 11V7Q8 4 12 4Q16 4 16 7V11" stroke="currentColor" strokeWidth="1.3" fill="none"/><circle cx="12" cy="17" r="1.5" fill="currentColor" opacity=".6"/></svg>,
  coin:       <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#fde68a" strokeWidth="1.3"/><circle cx="12" cy="12" r="5" stroke="#fde68a" strokeWidth="1" opacity=".5"/><circle cx="12" cy="12" r="2" fill="#fde68a" opacity=".8"/></svg>,
  check:      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#00c896" strokeWidth="1.3"/><path d="M7.5 12L11 15.5L16.5 8.5" stroke="#00e5d4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  speaker:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 9H9L14 5V19L9 15H5Q4 15 4 14V10Q4 9 5 9Z" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinejoin="round"/><path d="M17 9Q19.5 11 19.5 12Q19.5 13 17 15" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round"/></svg>,
  muted:      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 9H9L14 5V19L9 15H5Q4 15 4 14V10Q4 9 5 9Z" stroke="#ff4d6a" strokeWidth="1.3" fill="none" strokeLinejoin="round"/><line x1="18" y1="9" x2="22" y2="13" stroke="#ff4d6a" strokeWidth="1.4" strokeLinecap="round"/><line x1="22" y1="9" x2="18" y2="13" stroke="#ff4d6a" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  deafen:     <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 3Q18 3 18 9V13" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round"/><path d="M6 9Q6 4 12 3" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round"/><path d="M4 18Q4 21 12 21Q20 21 20 18" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round"/><line x1="4" y1="4" x2="20" y2="20" stroke="#ff4d6a" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  emoji_btn:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.3"/><circle cx="9" cy="10" r="1.2" fill="currentColor"/><circle cx="15" cy="10" r="1.2" fill="currentColor"/><path d="M8 15Q10 18 14 18Q16 17.5 16 15" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round"/></svg>,
  signout:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 21H5Q3 21 3 19V5Q3 3 5 3H9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,

  // Settings
  key:        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="8" cy="12" r="5" stroke="#fde68a" strokeWidth="1.3"/><line x1="13" y1="12" x2="21" y2="12" stroke="#fde68a" strokeWidth="1.3" strokeLinecap="round"/><line x1="19" y1="12" x2="19" y2="15" stroke="#fde68a" strokeWidth="1.3" strokeLinecap="round"/><line x1="21" y1="12" x2="21" y2="14" stroke="#fde68a" strokeWidth="1.3" strokeLinecap="round"/><circle cx="8" cy="12" r="2" fill="#fde68a" opacity=".5"/></svg>,
  trash:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><line x1="4" y1="7" x2="20" y2="7" stroke="#ff4d6a" strokeWidth="1.3" strokeLinecap="round"/><path d="M6 7V19Q6 21 8 21H16Q18 21 18 19V7" stroke="#ff4d6a" strokeWidth="1.3" strokeLinejoin="round"/><path d="M9 7V4H15V7" stroke="#ff4d6a" strokeWidth="1.3" strokeLinejoin="round"/><line x1="10" y1="11" x2="10" y2="17" stroke="#ff4d6a" strokeWidth="1.1" strokeLinecap="round"/><line x1="14" y1="11" x2="14" y2="17" stroke="#ff4d6a" strokeWidth="1.1" strokeLinecap="round"/></svg>,
  settings:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.3"/><path d="M12 2V5M12 19V22M2 12H5M19 12H22M4.9 4.9L7 7M17 17L19.1 19.1M4.9 19.1L7 17M17 7L19.1 4.9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>,
  age_gate:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#ff4d6a" strokeWidth="1.3"/><line x1="12" y1="7" x2="12" y2="13" stroke="#ff4d6a" strokeWidth="1.5" strokeLinecap="round"/><circle cx="12" cy="16" r="1.2" fill="#ff4d6a"/></svg>,
  privacy:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3Q18 3 21 5L21 11Q21 18 12 21Q3 18 3 11L3 5Q6 3 12 3Z" stroke="currentColor" strokeWidth="1.3" fill="none"/><circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.2"/><line x1="12" y1="13.5" x2="12" y2="17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  warning:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3L22 20H2Z" stroke="#ff7a3c" strokeWidth="1.3" fill="none" strokeLinejoin="round"/><line x1="12" y1="10" x2="12" y2="15" stroke="#ff7a3c" strokeWidth="1.4" strokeLinecap="round"/><circle cx="12" cy="17.5" r="1" fill="#ff7a3c"/></svg>,
  support:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.3"/><path d="M9 10Q9 7 12 7Q15 7 15 10Q15 12 12 13V15" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round"/><circle cx="12" cy="18" r="1.2" fill="currentColor"/></svg>,
};

// Helper: renders a named icon at given size with optional color override  
const Icon = ({ name, size = 18, color, style = {} }) => {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center",
      width:size, height:size, flexShrink:0, color: color || "inherit", ...style }}>
      {icon}
    </span>
  );
};


// ---------------------------------------------
//  DATA
// ---------------------------------------------
const GAMERTAG = "URBN LGND";

const FEED_ITEMS = [
  {
    id:1, type:"video", postType:"media", user:"VoidSniperX", role:"creator",
    tag:"Apex Legends", tagColor:"#f87171",
    avatar:"VS", avatarBg:"linear-gradient(135deg,#f87171,#9d6eff)",
    time:"2h ago", likes:3820, comments:291, shares:148,
    title:"Clutch 1v3 to seal the ring — Olympus ranked 🎯",
    // Simulated video with gradient poster frame + play state
    mediaBg:"linear-gradient(160deg,#1a0505 0%,#3a0a0a 40%,#25081a 100%)",
    mediaEmoji:"🎯", duration:"0:47", views:"124K",
    caption:"Season 23 ranked finally hitting different. Ring 4 Olympus, 3 squads left, full HP. Watch what happens 👀 #ApexLegends #Ranked",
    liked:false,
  },
  {
    id:2, type:"photo", postType:"media", user:"KiraFlames", role:"creator",
    tag:"Elden Ring", tagColor:"#ffcc00",
    avatar:"KF", avatarBg:"linear-gradient(135deg,#d97706,#ffcc00)",
    time:"3h ago", likes:9310, comments:842, shares:412,
    title:"New Malenia no-hit route drops today ⚔️",
    mediaBg:"linear-gradient(160deg,#150900 0%,#3a1800 50%,#2a1400 100%)",
    mediaEmoji:"⚔️", mediaLabel:"SCREENSHOT",
    caption:"3 months. 2,000+ attempts. Finally cracked the perfect no-hit route for any build. Full breakdown dropping today at 6PM EST. RT to spread ⚔️ #EldenRing #Malenia",
    liked:false,
  },
  {
    id:3, type:"gif", postType:"media", user:"NovaDrift", role:"gamer",
    tag:"League of Legends", tagColor:"#9d6eff",
    avatar:"ND", avatarBg:"linear-gradient(135deg,#4c1d95,#9d6eff)",
    time:"5h ago", likes:2100, comments:188, shares:94,
    title:"Yone outplay of the week 🔥",
    mediaBg:"linear-gradient(160deg,#0c0419 0%,#1a0840 50%,#180932 100%)",
    mediaEmoji:"⚡", mediaLabel:"GIF",
    caption:"Bro this Yone player is NOT human. How do you even react to this 😭 tag someone who needs to see this #LeagueofLegends #Yone",
    liked:false,
  },
  {
    id:4, type:"dev", postType:"dev", user:"Bungie", role:"dev",
    tag:"Destiny 2", tagColor:"#00e5ff",
    avatar:"🅱", avatarBg:"linear-gradient(135deg,#0a1e35,#00e5ff)",
    time:"6h ago", likes:21400, comments:4103, shares:2210,
    title:"EPISODE HERESY — Full Patch Notes & New Exotic Reveal",
    mediaBg:"linear-gradient(160deg,#040d1a 0%,#081827 100%)",
    mediaEmoji:"🌌",
    body:"Season of the Heretic is here. New exotic weapons, revamped dungeon loot pool, and massive buildcrafting changes the community has been asking for. Full notes below 👇",
    caption:"The most requested changes from the community, all in one patch. Thread below 👇",
    liked:false,
  },
  {
    id:5, type:"photo", postType:"media", user:"URBN LGND", role:"creator",
    tag:"Destiny 2", tagColor:"#00e5ff",
    avatar:"DEFAULT_USER", avatarBg:"linear-gradient(135deg,#9d6eff,#00e5ff)",
    time:"8h ago", likes:1240, comments:97, shares:33,
    title:"Flawless run — Lighthouse achieved 🌟",
    mediaBg:"linear-gradient(160deg,#040d1a 0%,#0a1a30 50%,#081827 100%)",
    mediaEmoji:"🌟", mediaLabel:"SCREENSHOT",
    caption:"7-0. First flawless of the season. The new Arc Warlock build is absolutely unreal in Trials. Build guide coming this weekend 🙏 #Destiny2 #Trials",
    liked:false,
  },
  {
    id:6, type:"video", postType:"media", user:"TacticalOwl", role:"gamer",
    tag:"Apex Legends", tagColor:"#f87171",
    avatar:"TO", avatarBg:"linear-gradient(135deg,#0e7490,#00e5ff)",
    time:"10h ago", likes:887, comments:64, shares:28,
    title:"Best rotation guide for E-District this season",
    mediaBg:"linear-gradient(160deg,#0a1520 0%,#0e2030 100%)",
    mediaEmoji:"🗺️", duration:"8:24", views:"18K",
    caption:"Everyone's running the wrong rotations on E-District. Here's the actual pro route that avoids the death funnel at Fragment. Save this one.",
    liked:false,
  },
  {
    id:7, type:"gif", postType:"media", user:"LightSeeker", role:"gamer",
    tag:"Destiny 2", tagColor:"#00e5ff",
    avatar:"LS", avatarBg:"linear-gradient(135deg,#1a3a5c,#00e5ff)",
    time:"12h ago", likes:3401, comments:221, shares:189,
    title:"This new exotic is genuinely broken 💀",
    mediaBg:"linear-gradient(160deg,#050818 0%,#0a1230 100%)",
    mediaEmoji:"💥", mediaLabel:"GIF",
    caption:"They shipped this. They actually shipped this. Bungie I am begging you to look at your damage numbers 😭 #Destiny2 #Broken",
    liked:false,
  },
  // ── Discussion posts (merged from Discussions) ──
  {
    id:"d1", postType:"discussion", type:"discussion",
    user:"NovaDrift", role:"creator", avatar:"ND", avatarBg:"linear-gradient(135deg,#4c1d95,#9d6eff)",
    tag:"Destiny 2", tagColor:"#00e5ff", time:"1h ago",
    title:"Best endgame Warlock build for Episode Heresy? Void or Arc?",
    body:"I've been running Void since Lightfall but the new Arc fragment synergies are looking really powerful. Anyone deep-tested Arc Warlock at GM nightfalls or master raids yet?",
    flair:"question", votes:2847, likes:2847, comments:341, shares:84, liked:false,
    replies:[
      {id:1,author:"VoidSniperX",av:"VS",avBg:"linear-gradient(135deg,#f87171,#9d6eff)",role:"gamer",text:"Arc is cracked right now. Fallen Sunstar + Spark of Beacons absolutely shreds GMs.",time:"45m ago",likes:184,liked:false},
      {id:2,author:"Bungie_CM",av:"🅱",avBg:"linear-gradient(135deg,#0a1e35,#00e5ff)",role:"dev",text:"We're monitoring the Arc Warlock numbers — performing above expected. Expect a minor tune next patch.",time:"30m ago",likes:3102,liked:false},
    ],
  },
  {
    id:"d2", postType:"discussion", type:"discussion",
    user:"RiftWatcher", role:"gamer", avatar:"RW", avatarBg:"linear-gradient(135deg,#6d28d9,#9d6eff)",
    tag:"League of Legends", tagColor:"#9d6eff", time:"3h ago",
    title:"Patch 14.9 jungle changes are the best thing Riot's done all year",
    body:"The objective bounty rework completely changes early game decision-making. Junglers finally matter again and it's not just Hecarim/Vi every game. The camp respawn timing changes reward good pathing.",
    flair:"hot", votes:1923, likes:1923, comments:892, shares:210, liked:false,
    replies:[
      {id:1,author:"ProJungler99",av:"PJ",avBg:"linear-gradient(135deg,#1e3a5f,#3b82f6)",role:"gamer",text:"Fully agree. The bounty tracking makes you think about pathing instead of auto-piloting.",time:"2h ago",likes:441,liked:false},
    ],
  },
  {
    id:"d3", postType:"discussion", type:"discussion",
    user:"KiraFlames", role:"creator", avatar:"KF", avatarBg:"linear-gradient(135deg,#d97706,#ffcc00)",
    tag:"Elden Ring", tagColor:"#ffcc00", time:"6h ago",
    title:"Complete Malenia no-hit guide — every attack pattern with frame data",
    body:"After 3 months and 2,000+ attempts I've documented every single Malenia attack pattern, optimal dodge timing, iframe windows, and a full no-hit route for any class/weapon.",
    flair:"guide", votes:8241, likes:8241, comments:1204, shares:632, liked:false, pinned:true,
    replies:[
      {id:1,author:"TarnishedKnight",av:"TK",avBg:"linear-gradient(135deg,#78350f,#d97706)",role:"gamer",text:"The best Malenia resource I've ever seen. The Scarlet Aeonia timing chart alone saved me hours.",time:"5h ago",likes:612,liked:false},
    ],
  },
  {
    id:"d4", postType:"discussion", type:"discussion",
    user:"VoidSniperX", role:"creator", avatar:"VS", avatarBg:"linear-gradient(135deg,#f87171,#9d6eff)",
    tag:"Apex Legends", tagColor:"#f87171", time:"12h ago",
    title:"Apex Season 23 rank distribution is broken — Pred lobbies are unplayable",
    body:"The new RP system compressed everyone into Plat/Diamond and the lobby quality at Masters+ is genuinely the worst it's been in 3 seasons. The LP loss penalty also feels disproportionate.",
    flair:"hot", votes:3109, likes:3109, comments:567, shares:188, liked:false,
    replies:[
      {id:1,author:"ApexPredator_K",av:"AP",avBg:"linear-gradient(135deg,#991b1b,#f87171)",role:"gamer",text:"Been saying this for weeks. The LP loss penalty also feels disproportionate for coordinated squads.",time:"10h ago",likes:511,liked:false},
    ],
  },


];

const PLATFORMS = [
  { id:"xbox", icon:"feed", name:"Xbox", handle:"URBN_LGND#1847", color:"#107c10", linked:true },
  { id:"ps", icon:"🕹️", name:"PlayStation", handle:"URBN_LGND_PSN", color:"#0070d1", linked:true },
  { id:"steam", icon:"screen", name:"Steam", handle:"URBN LGND", color:"#1b2838", linked:true },
  { id:"epic", icon:"🎯", name:"Epic Games", handle:"Not connected", color:"#2f2f2f", linked:false },
  { id:"riot", icon:"dev", name:"Riot Games", handle:"Not connected", color:"#d13639", linked:false },
  { id:"battlenet", icon:"⚔️", name:"Battle.net", handle:"Not connected", color:"#0074e0", linked:false },
];

const SOCIALS = [
  { id:"twitch", icon:"📺", name:"Twitch", handle:"@razerzephyr", color:"#9146ff", linked:true },
  { id:"youtube", icon:"▶️", name:"YouTube", handle:"@URBN LGNDGaming", color:"#ff0000", linked:true },
  { id:"twitter", icon:"𝕏", name:"X / Twitter", handle:"@URBN LGND_", color:"#e7e9ea", linked:true },
  { id:"tiktok", icon:"🎵", name:"TikTok", handle:"Not linked", color:"#ee1d52", linked:false },
  { id:"discord", icon:"discuss", name:"Discord", handle:"Not linked", color:"#5865f2", linked:false },
  { id:"instagram", icon:"photo", name:"Instagram", handle:"Not linked", color:"#e1306c", linked:false },
];

const COMMUNITIES = [
  { id:1, name:"Apex IGL Academy", desc:"High-level IGL strategy, comps and ranked grind. Diamond+ players welcome.", emoji:"🎯", color:"#f87171", members:"12.4K", tags:["Ranked","Strategy"], joined:true },
  { id:2, name:"Destiny Builders", desc:"Theorycraft builds, farm guides, and endgame content. All power levels.", emoji:"🌌", color:"#00e5ff", members:"34.1K", tags:["PvE","Builds"], joined:true },
  { id:3, name:"Indie Dev Lounge", desc:"Indie developers sharing progress, feedback loops and launch support.", emoji:"🛠️", color:"#ffcc00", members:"5.8K", tags:["Devs","Feedback"], joined:false },
  { id:4, name:"FromSoftware Fans", desc:"Lore deep dives, challenge runs, and community art for all FS games.", emoji:"safety", color:"#9d6eff", members:"88.2K", tags:["Lore","Art"], joined:false },
  { id:5, name:"Content Creator Hub", desc:"Tips, collab opportunities, and growth strategies for gaming creators.", emoji:"video", color:"#ff8c42", members:"21.7K", tags:["Growth","Collab"], joined:false },
];

const TRENDING = [
  { name:"#HereticSeason", count:"84.2K posts" },
  { name:"#EldenRingDLC", count:"61.7K posts" },
  { name:"#ApexS23Ranked", count:"49.1K posts" },
  { name:"#ArdenBeta", count:"31.5K posts" },
];

const SHOP4 = [
  { e:"⚔️", n:"Malenia War Helm", g:"Elden Ring", p:120, ft:true },
  { e:"👻", n:"Ghost Shell", g:"Destiny 2", p:80, ft:false },
  { e:"🔥", n:"Octane Trail", g:"Apex Legends", p:60, ft:false },
  { e:"🧙", n:"Witch Frame", g:"Path of Exile", p:95, ft:false },
];

const GAMES_LIST = [
  { name:"Apex Legends",      dot:"#f87171", online:"142K" },
  { name:"Destiny 2",         dot:"#00e5ff", online:"89K" },
  { name:"Elden Ring",        dot:"#ffcc00", online:"54K" },
  { name:"League of Legends", dot:"#9d6eff", online:"201K" },
  { name:"Diablo IV",         dot:"#ff8c42", online:"37K" },
];

// Extended game card data  -  feeds the new game card components
const GAME_CARDS = [
  {
    id: "apex", name: "Apex Legends", emoji: "🎯", color: "#f87171",
    online: "142K", rank: "Diamond III", platform: "EA / Steam",
    clips: [
      { title:"Clutch 1v3 to seal the ring  -  ranked ⚡", user:"VoidSniperX", views:"124K", emoji:"🎯", bg:"linear-gradient(135deg,#1a0505,#25081a)" },
      { title:"Horizon zip-line into triple knock 🔥",   user:"KiraFlames",  views:"38K",  emoji:"💥", bg:"linear-gradient(135deg,#1a0a00,#250c00)" },
    ],
    discussions: [
      { title:"S23 ranked meta  -  best comp for Masters push", user:"ImperialHal", votes:412, comments:89, time:"2h ago" },
      { title:"Conduit vs Lifeline after the patch  -  debate thread", user:"NovaDrift", votes:198, comments:134, time:"5h ago" },
    ],
    lfg: [
      { user:"VoidSniperX", av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)", rank:"Predator", text:"LFG 3-stack ranked grind. Need IGL + support. Mic required. Plat+ only.", tags:["Ranked","3-stack","Mic required"], mode:"Ranked", time:"8m ago" },
      { user:"TacticalOwl", av:"TO", bg:"linear-gradient(135deg,#0e7490,#00e5ff)", rank:"Diamond",  text:"Looking for 2 for ranked. Flexible on legend. Just need communication.", tags:["Ranked","Flexible","Communication"], mode:"Ranked", time:"14m ago" },
      { user:"NovaDrift",   av:"ND", bg:"linear-gradient(135deg,#4c1d95,#9d6eff)", rank:"Platinum", text:"Chill pubs session tonight. No sweat. Experimenting with new legends.", tags:["Pubs","Chill","Learning"], mode:"Pubs", time:"31m ago" },
    ],
  },
  {
    id: "destiny", name: "Destiny 2", emoji: "🌌", color: "#00e5ff",
    online: "89K", rank: "2,847 hours", platform: "Battle.net",
    clips: [
      { title:"Flawless run on Lighthouse  -  full VOD 🌟", user:"URBN LGND", views:"67K", emoji:"🌌", bg:"linear-gradient(135deg,#040d1a,#081827)" },
      { title:"Solo Grandmaster  -  Lightblade in 18 min", user:"LightSeeker", views:"44K", emoji:"dev", bg:"linear-gradient(135deg,#050818,#080c24)" },
    ],
    discussions: [
      { title:"Arc Warlock is the build this episode  -  Fallen Sunstar breakdown", user:"aztecross", votes:2847, comments:341, time:"1h ago" },
      { title:"Episode Heresy lore thread  -  what does it all mean?", user:"LoreKeeper99", votes:891, comments:207, time:"3h ago" },
    ],
    lfg: [
      { user:"VoidWarden", av:"VW", bg:"linear-gradient(135deg,#312e81,#9d6eff)", rank:"Flawless",  text:"LFG Trials of Osiris this weekend. Need 2 for flawless run. 2.5+ KD.", tags:["Trials","Flawless","Weekend"], mode:"Trials", time:"5m ago" },
      { user:"URBN LGND",av:"DEFAULT_USER", bg:"linear-gradient(135deg,#9d6eff,#00e5ff)", rank:"1820 ✦",   text:"Looking for raid team for Root of Nightmares. Know the mechanics, just need group.", tags:["Raid","RoN","Experienced"], mode:"Raid", time:"22m ago" },
      { user:"SolarFlare", av:"SF", bg:"linear-gradient(135deg,#b45309,#ff8c42)", rank:"Crucible",  text:"Comp playlist grind to Legend. Need 2 consistent teammates.", tags:["Comp","Legend push","Consistent"], mode:"Crucible", time:"47m ago" },
    ],
  },
  {
    id: "elden", name: "Elden Ring", emoji: "⚔️", color: "#ffcc00",
    online: "54K", rank: "Elden Lord", platform: "Steam",
    clips: [
      { title:"No-hit Malenia  -  new fastest route breakdown ⚔️", user:"KiraFlames", views:"67K", emoji:"safety", bg:"linear-gradient(135deg,#150900,#2a1400)" },
    ],
    discussions: [
      { title:"DLC final boss tier list  -  community verdict after 1 month", user:"Fextralife", votes:4102, comments:892, time:"6h ago" },
      { title:"Bleed build still S-tier or has the meta shifted?", user:"ShadowBlade", votes:312, comments:156, time:"12h ago" },
    ],
    lfg: [
      { user:"KiraFlames", av:"KF", bg:"linear-gradient(135deg,#d97706,#ffcc00)", rank:"Elden Lord", text:"Co-op for DLC bosses. Helper sign golden. All bosses welcome, especially Midra.", tags:["Co-op","DLC","Helper"], mode:"Co-op", time:"3m ago" },
      { user:"TarnishedOne",av:"TR",bg:"linear-gradient(135deg,#1a1000,#3a2000)", rank:"Tarnished",  text:"Need help with Messmer. First time in DLC, happy to repay the favour.", tags:["Help","DLC","Messmer"], mode:"Co-op", time:"18m ago" },
    ],
  },
];

// LFG mode colours
const LFG_MODE_COLORS = {
  "Ranked":"#f87171", "Pubs":"#00f5a0", "Trials":"#ffcc00",
  "Raid":"#9d6eff", "Crucible":"#00e5ff", "Co-op":"#ff8c42", "Comp":"#ff4d6a",
};

// ---------------------------------------------
//  GUILDGUIDE COMMUNITY CONTEXT
//  Simulates real-time platform knowledge the Guide "reads"
// ---------------------------------------------
const GG_COMMUNITY_CONTEXT = [
  {
    id: "gg1", game: "Destiny 2", creator: "aztecross", creatorAv: "AZ",
    creatorBg: "linear-gradient(135deg,#1a3a5c,#00e5ff)",
    title: "Arc Warlock is the move this episode  -  full Fallen Sunstar build",
    detail: "2,847 upvotes . 341 comments . posted 1h ago",
    community: "Destiny Builders", type: "discussion", hot: true,
  },
  {
    id: "gg2", game: "Apex Legends", creator: "ImperialHal", creatorAv: "IH",
    creatorBg: "linear-gradient(135deg,#7a0a0a,#f87171)",
    title: "S23 ranked meta breakdown  -  best comp for Masters push",
    detail: "4,102 upvotes . 892 comments . posted 3h ago",
    community: "Apex IGL Academy", type: "discussion", hot: true,
  },
  {
    id: "gg3", game: "Elden Ring", creator: "Fextralife", creatorAv: "FX",
    creatorBg: "linear-gradient(135deg,#3a2a00,#ffcc00)",
    title: "Complete DLC boss guide  -  all attack patterns with timestamps",
    detail: "8,241 upvotes . 1,204 comments . posted 6h ago",
    community: "FromSoftware Fans", type: "guide", hot: false,
  },
  {
    id: "gg4", game: "Destiny 2", creator: "Bungie", creatorAv: "🅱",
    creatorBg: "linear-gradient(135deg,#0a1e35,#00e5ff)",
    title: "Episode Heresy  -  official patch notes and sandbox changes",
    detail: "21,400 reactions . 4,103 comments . Official Dev Update",
    community: "Destiny Builders", type: "dev", hot: false,
  },
  {
    id: "gg5", game: "League of Legends", creator: "ProGuides", creatorAv: "PG",
    creatorBg: "linear-gradient(135deg,#1a0a35,#9d6eff)",
    title: "Patch 14.9 tier list  -  every jungle change explained",
    detail: "3,109 upvotes . 567 comments . posted 12h ago",
    community: "Arden", type: "discussion", hot: true,
  },
];

const GG_HISTORY = [
  { q: "Best Arc Warlock build for GMs?", game: "Destiny 2", time: "2h ago", emoji: "🌌" },
  { q: "How do I counter Malenia phase 2?", game: "Elden Ring", time: "Yesterday", emoji: "⚔️" },
  { q: "Apex ranked tips for Diamond push", game: "Apex Legends", time: "2d ago", emoji: "🎯" },
];

const NAV_ITEMS = [
  { icon:"feed",     label:"Feed",     id:"feed" },
  { icon:"dev", label:"Dev Updates", id:"dev", badge:"NEW", bt:"p" },
  { icon:"realm", label:"Realm", id:"realm", badge:"SOON", bt:"p" },
  { icon:"wayfinder", label:"WayFinder", id:"ai" },
  { icon:"spaces", label:"Communities", id:"communities", badge:"2", bt:"r" },
  { icon:"profile", label:"My Profile", id:"profile" },
  { icon:"shop", label:"Shop", id:"shop", badge:"NEW", bt:"g" },
  { icon:"ranks", label:"Leaderboards", id:"lb" },
  { icon:"safety", label:"Safety Centre", id:"safety" },
  { icon:"parent", label:"Parent Dashboard", id:"parent", badge:"•", bt:"g" },
];

const SECTION_TABS = {
  feed:       ["All","Media","Discussions","Dev Updates","Spaces","Following","Trending"],
  dev:         ["All Games","My Games","Pinned"],
  communities: ["My Communities","Discover","Trending"],
  shop:        ["All Items","Trending","New Arrivals","Limited"],
  profile:     ["Overview","Posts","Communities","Achievements"],
};

const SECTION_TITLES = {
  feed:"Feed", dev:"Dev Updates",
  ai:"WayFinder", communities:"Communities", profile:"My Profile",
  shop:"The Shop", lb:"Leaderboards", realm:"Realm", safety:"Safety Centre", parent:"Parent Dashboard", settings:"Settings",
};

// ---------------------------------------------
//  DISCUSSIONS DATA
// ---------------------------------------------
const FLAIRS = [
  { id:"question", label:"Question", color: T.gold,   bg: T.goldLo },
  { id:"hot",      label:"Hot",      color: T.red,    bg: T.redLo },
  { id:"guide",    label:"Guide",    color: T.green,  bg: T.greenLo },
  { id:"news",     label:"News",     color: T.accent, bg: T.accentLo },
  { id:"discuss",  label:"Discuss",  color: T.purple, bg: T.purpleLo },
  { id:"clip",     label:"Clip",     color: T.orange, bg: "#ff8c4215" },
  { id:"update",   label:"Update",   color: T.accent, bg: T.accentLo  },
  { id:"event",    label:"Event",    color: T.gold,   bg: T.goldLo   },
];

const DISCUSSIONS_DATA = [
  {
    id: 1,
    title: "Best endgame Warlock build for Episode Heresy? Void or Arc?",
    excerpt: "I've been running Void since Lightfall but the new Arc fragment synergies look insane. Anyone tested Arc Warlock at high-level content yet?",
    flair: "question", game: "Destiny 2", gameColor: "#00e5ff",
    author: "NovaDrift", authorRole: "creator", authorAv: "ND", authorAvBg: "linear-gradient(135deg,#4c1d95,#9d6eff)",
    votes: 2847, comments: 341, time: "1h ago", pinned: false,
    replies: [
      { id:1, author:"VoidSniperX", av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"gamer", text:"Arc is cracked right now. Fallen Sunstar + Spark of Beacons absolutely shreds GMs. I've been hitting 200k+ DPS on bosses easily.", time:"45m ago", likes:184, liked:false },
      { id:2, author:"Bungie_CM", av:"🅱", avBg:"linear-gradient(135deg,#0a1e35,#00e5ff)", role:"dev", text:"We're monitoring the Arc Warlock numbers closely  -  definitely performing above expected in our internal data too. Expect a minor tune next patch.", time:"30m ago", likes:3102, liked:false },
      { id:3, author:"KiraFlames", av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", text:"Void is still more consistent for solo players imo. Arc requires precise timing with the ionic traces but the ceiling is much higher.", time:"22m ago", likes:97, liked:false },
    ],
    body: "I've been running Void since Lightfall but the new Arc fragment synergies are looking really powerful. Anyone deep-tested Arc Warlock at GM nightfalls or master raids yet? Trying to decide before committing to an exotic armor grind."
  },
  {
    id: 2,
    title: "Patch 14.9 jungle changes are the best thing Riot's done all year",
    excerpt: "The objective bounty rework completely changes early game decision-making. Junglers finally matter again and it's not just Hecarim/Vi every game.",
    flair: "hot", game: "League of Legends", gameColor: "#9d6eff",
    author: "RiftWatcher", authorRole: "gamer", authorAv: "RW", authorAvBg: "linear-gradient(135deg,#6d28d9,#9d6eff)",
    votes: 1923, comments: 892, time: "3h ago", pinned: false,
    replies: [
      { id:1, author:"ProJungler99", av:"PJ", avBg:"linear-gradient(135deg,#1e3a5f,#3b82f6)", role:"gamer", text:"Fully agree. The bounty tracking actually makes you think about pathing instead of just auto-piloting the same route every game.", time:"2h ago", likes:441, liked:false },
      { id:2, author:"NovaDrift", av:"ND", avBg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"creator", text:"Yi is back though and that's never a good sign lol. The low-elo experience is gonna be rough for a few patches.", time:"1h ago", likes:238, liked:false },
    ],
    body: "The objective bounty rework in 14.9 completely changes early game decision-making. Junglers finally matter again and it's not just Hecarim/Vi every game. The camp respawn timing changes are subtle but they reward good pathing in a way the old system never did."
  },
  {
    id: 3,
    title: "Complete Malenia no-hit guide  -  every attack pattern with frame data",
    excerpt: "After 3 months and 2,000+ attempts I've documented every single Malenia attack, the optimal dodge timing, and the full no-hit route for any class.",
    flair: "guide", game: "Elden Ring", gameColor: "#ffcc00",
    author: "KiraFlames", authorRole: "creator", authorAv: "KF", authorAvBg: "linear-gradient(135deg,#d97706,#ffcc00)",
    votes: 8241, comments: 1204, time: "6h ago", pinned: true,
    replies: [
      { id:1, author:"TarnishedKnight", av:"TK", avBg:"linear-gradient(135deg,#78350f,#d97706)", role:"gamer", text:"This is genuinely the best resource for Malenia I've ever seen. The Scarlet Aeonia timing chart alone saved me countless hours.", time:"5h ago", likes:612, liked:false },
      { id:2, author:"URBN LGND", av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", text:"Bookmarked. The phase 2 flower detonation timing is what's always getting me. Finally a clear frame window to work with.", time:"4h ago", likes:88, liked:false },
    ],
    body: "After 3 months and over 2,000 attempts I've documented every single Malenia attack pattern, optimal dodge timing, iframe windows, and a full no-hit route that works for any class/weapon. Sharing everything I know."
  },
  {
    id: 4,
    title: "Arden Tournament Brackets are here — run your own community competition",
    excerpt: "Create a bracket, invite players, track scores, and crown a winner — all without leaving Arden. Community-run. No third-party tools needed.",
    flair: "update", game: "Platform", gameColor: "#9d6eff",
    author: "ArdenTeam", authorRole: "dev", authorAv: "🔮", authorAvBg: "linear-gradient(135deg,#1a0840,#9d6eff)",
    votes: 4821, comments: 312, time: "1d ago", pinned: true,
    replies: [
      { id:1, author:"EsportsOrg_G2", av:"G2", avBg:"linear-gradient(135deg,#111,#333)", role:"dev", text:"This is massive. We've been running community tournaments on spreadsheets. Native brackets change everything for grassroots esports.", time:"22h ago", likes:891, liked:false },
      { id:2, author:"URBN LGND", av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", text:"Already set one up for my Apex community — took about 2 minutes. The auto-seeding based on leaderboard rank is a great touch.", time:"18h ago", likes:234, liked:false },
      { id:3, author:"VoidSniperX", av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"gamer", text:"Can you make them public so the whole Arden community can watch the bracket progress? Would be sick for big community events.", time:"12h ago", likes:567, liked:false },
    ],
    body: "Community tournaments just got a lot easier. Create a bracket directly in any Community Space — set the game, format (single elimination, double elimination, round robin), max participants, and check-in window. Arden auto-seeds based on leaderboard rank or you can seed manually. Scores are self-reported with screenshot verification, or linked directly to supported game APIs. The winning bracket posts to the community feed automatically when the competition ends."
  },
  {
    id: 5,
    title: "🏆 Arden Community Showdown — Season 1 Registration Open",
    excerpt: "The first official cross-community Arden tournament. Open to all games. Register your team before Sunday midnight.",
    flair: "event", game: "Platform", gameColor: "#ffcc00",
    author: "ArdenTeam", authorRole: "dev", authorAv: "🔮", authorAvBg: "linear-gradient(135deg,#1a0840,#9d6eff)",
    votes: 2914, comments: 188, time: "12h ago", pinned: true,
    replies: [
      { id:1, author:"EsportsOrg_G2", av:"G2", avBg:"linear-gradient(135deg,#111,#333)", role:"dev", text:"G2 will be sending a community team. Great initiative from Arden — this is how you build a real esports ecosystem from the ground up.", time:"11h ago", likes:741, liked:false },
      { id:2, author:"KiraFlames", av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", text:"Registered an Elden Ring team. Finally a tournament that isn't just FPS games — love this.", time:"9h ago", likes:312, liked:false },
    ],
    body: "The Arden Community Showdown is our first cross-game community tournament. Register a team of up to 5, pick your game (Apex Legends, Destiny 2, Elden Ring, or League of Legends), and compete for the Season 1 Showdown badge and 500 Arden Coins per player. Brackets auto-generate Sunday night. First matches start Monday. Full format and rules in the comments below."
  },
  {
    id: "5b",
    title: "Apex Season 23 rank distribution is broken  -  Pred lobbies are unplayable",
    excerpt: "The new RP system compressed everyone into Plat/Diamond and the lobby quality at Masters+ is genuinely the worst it's been in 3 seasons.",
    flair: "hot", game: "Apex Legends", gameColor: "#f87171",
    author: "VoidSniperX", authorRole: "creator", authorAv: "VS", authorAvBg: "linear-gradient(135deg,#f87171,#9d6eff)",
    votes: 3109, comments: 567, time: "12h ago", pinned: false,
    replies: [
      { id:1, author:"ApexPredator_K", av:"AP", avBg:"linear-gradient(135deg,#991b1b,#f87171)", role:"gamer", text:"Been saying this for weeks. The LP loss penalty also feels disproportionate for coordinated squads vs solo queue.", time:"10h ago", likes:511, liked:false },
    ],
    body: "The new RP system in Season 23 compressed too many players into the Plat/Diamond brackets. Above Masters+ the lobby matchmaking quality has tanked  -  you're getting Diamond 1 players in Pred lobbies consistently. This needs a Respawn response."
  },
  {
    id: 6,
    title: "Indie devs  -  what's your single biggest challenge right now?",
    excerpt: "Running a poll as part of a community report. Visibility, funding, crunch, marketing, or something else entirely?",
    flair: "discuss", game: "Indie Dev", gameColor: T.orange,
    author: "IndieLauncher", authorRole: "dev", authorAv: "IL", authorAvBg: "linear-gradient(135deg,#92400e,#ff8c42)",
    votes: 412, comments: 88, time: "1d ago", pinned: false,
    replies: [
      { id:1, author:"PixelForge_Dev", av:"PF", avBg:"linear-gradient(135deg,#065f46,#00f5a0)", role:"dev", text:"Visibility without a marketing budget. You can build something brilliant but if you can't get it in front of eyeballs it doesn't matter.", time:"22h ago", likes:204, liked:false },
    ],
    body: "Running a community research poll for a report on indie dev challenges in 2025. Trying to understand if it's visibility, funding, crunch culture, marketing budgets, or platform discoverability that's the biggest wall. All responses appreciated."
  },
];

// ---------------------------------------------
//  POST DISCUSSION MODAL
// ---------------------------------------------
const GAME_OPTIONS_LIST = ["Apex Legends","Destiny 2","Elden Ring","League of Legends","Diablo IV","Path of Exile","Indie Dev","Platform","Other"];

function PostDiscussionModal({ onClose, onPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [flair, setFlair] = useState("discuss");
  const [game, setGame] = useState("");


  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 560 }}>
        <div className="modal-header">
          <div className="modal-title">Start a Discussion</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Flair</label>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
              {FLAIRS.map(f => (
                <div key={f.id} onClick={() => setFlair(f.id)} style={{
                  padding:"5px 12px", borderRadius:99, fontSize:12, fontWeight:700,
                  cursor:"pointer", transition:"all .13s",
                  background: flair===f.id ? f.bg : T.card,
                  color: flair===f.id ? f.color : T.textDim,
                  border: `1px solid ${flair===f.id ? f.color+"55" : T.border}`,
                }}>
                  {f.label}
                </div>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Game / Topic</label>
            <select className="form-input" value={game} onChange={e => setGame(e.target.value)}
              style={{ appearance:"none", cursor:"pointer" }}>
              <option value="">Select a game or topic</option>
              {GAME_OPTIONS_LIST.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input className="form-input" placeholder="What do you want to discuss?" value={title} onChange={e => setTitle(e.target.value)} maxLength={200} />
            <div className="form-hint">{title.length}/200</div>
          </div>
          <div className="form-group">
            <label className="form-label">Body <span style={{color:T.textDim,fontWeight:400}}>(optional)</span></label>
            <textarea className="form-input" style={{minHeight:100}} placeholder="Add more context, details, or your thoughts..." value={body} onChange={e => setBody(e.target.value)} />
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={!title.trim() || !game}
            onClick={() => { onPost({ title, body, flair, game }); onClose(); }}>
            Post Discussion
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------
//  DISCUSSIONS PAGE
// ---------------------------------------------

// ---------------------------------------------
//  TOURNAMENTS DATA
// ---------------------------------------------
const TOURNAMENTS_DATA = [
  {
    id: 1, name: "Arden Apex Open #12", game: "Apex Legends", gameColor: "#f87171",
    emoji: "🎯", format: "Trios · Double Elimination", prizePool: "500 AC",
    startDate: "Mar 28", registrationDeadline: "Mar 26", maxTeams: 32,
    registeredTeams: 24, status: "open", organiser: "ArdenStaff", hosted: true,
    bracket: [
      { round: "Quarter-finals", matches: [
        { t1: "VoidSnipers",  t2: "NovaDrift",    score1: null,  score2: null,  complete: false },
        { t1: "KiraForce",   t2: "ApexPreds",    score1: null,  score2: null,  complete: false },
        { t1: "SolarFlame",  t2: "TacticalOwl",  score1: null,  score2: null,  complete: false },
        { t1: "URBN LGND", t2: "LightSeeker",  score1: null,  score2: null,  complete: false },
      ]},
      { round: "Semi-finals",  matches: [
        { t1: "TBD", t2: "TBD", score1: null, score2: null, complete: false },
        { t1: "TBD", t2: "TBD", score1: null, score2: null, complete: false },
      ]},
      { round: "Final",        matches: [
        { t1: "TBD", t2: "TBD", score1: null, score2: null, complete: false },
      ]},
    ],
  },
  {
    id: 2, name: "Elden Ring Speed Run Cup", game: "Elden Ring", gameColor: "#ffcc00",
    emoji: "⚔️", format: "Solo · Any%", prizePool: "300 AC + Exclusive Badge",
    startDate: "Apr 5", registrationDeadline: "Apr 3", maxTeams: 64,
    registeredTeams: 41, status: "open", organiser: "KiraFlames", hosted: false,
    bracket: null,
  },
  {
    id: 3, name: "Destiny 2 Trials Invitational", game: "Destiny 2", gameColor: "#00e5ff",
    emoji: "🌌", format: "Trios · Round Robin", prizePool: "1000 AC",
    startDate: "Feb 15", registrationDeadline: "Feb 13", maxTeams: 16,
    registeredTeams: 16, status: "completed", organiser: "ArdenStaff", hosted: true,
    bracket: null,
  },
];

const DISC_TABS = ["Discussions", "Tournaments"];

function DiscussionsPage({ onPost }) {
  const [posts, setPosts] = useState(DISCUSSIONS_DATA);
  const [votes, setVotes] = useState({});
  const [openThread, setOpenThread] = useState(null);
  const [filter, setFilter] = useState("All");
  const [commentLikes, setCommentLikes] = useState({});
  const [replyText, setReplyText] = useState("");
  const [showPostModal, setShowPostModal] = useState(false);
  const [discTab, setDiscTab] = useState("Discussions");


  const FILTERS = ["All","Hot","Questions","Guides","Updates","Events","Dev Posts","My Games"];

  const vote = (id, dir) => {
    setVotes(p => {
      const cur = p[id];
      return { ...p, [id]: cur === dir ? null : dir };
    });
  };

  const voteCount = (post) => {
    const v = votes[post.id];
    return post.votes + (v === "up" ? 1 : v === "down" ? -1 : 0);
  };

  const likeComment = (cid) => setCommentLikes(p => ({ ...p, [cid]: !p[cid] }));

  const handlePost = async (data) => {
    const postData = {
      author: "URBN LGND",
      avatar_bg: "linear-gradient(135deg,#9d6eff,#00e5ff)",
      type: "discussion",
      post_type: "discussion",
      title: data.title,
      body: data.body || data.title,
      tag: data.game || "Arden",
      tag_color: T.accent,
      flair: data.flair,
      likes: 0, comments: 0, shares: 0,
      liked: false, pinned: false,
    };
    const { data: saved } = await supabase.from('posts').insert([postData]).select().single();
    if (saved) setPosts(p => [saved, ...p]);
  };

  const filteredPosts = posts.filter(p => {
    if (filter === "Hot") return p.flair === "hot";
    if (filter === "Questions") return p.flair === "question";
    if (filter === "Guides") return p.flair === "guide";
    if (filter === "Dev Posts") return p.authorRole === "dev";
    if (filter === "Updates") return p.flair === "update";
    if (filter === "Events") return p.flair === "event";
    return true;
  });

  // pinned first
  const sorted = [...filteredPosts].sort((a,b) => (b.pinned?1:0)-(a.pinned?1:0));

  if (openThread) {
    const post = posts.find(p => p.id === openThread);
    if (!post) { setOpenThread(null); return null; }
    const flair = FLAIRS.find(f => f.id === post.flair);
    return (
      <div className="discuss-layout">
        <div className="discuss-main">
          <div className="thread-view">
            <div className="thread-back" onClick={() => setOpenThread(null)}>← Back to Discussions</div>

            <div className="thread-post">
              <div className="thread-post-header">
                <div className="thread-post-top">
                  <div className="thread-post-vote">
                    <button className={`vote-up${votes[post.id]==="up"?" on":""}`} onClick={() => vote(post.id,"up")}>▲</button>
                    <div className={`vote-num${votes[post.id]==="up"?" up":votes[post.id]==="down"?" down":""}`}>{voteCount(post).toLocaleString()}</div>
                    <button className={`vote-down${votes[post.id]==="down"?" on":""}`} onClick={() => vote(post.id,"down")}>▼</button>
                  </div>
                  <div className="thread-post-content">
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10, flexWrap:"wrap" }}>
                      {flair && <span className="dt-flair" style={{background:flair.bg,color:flair.color,border:`1px solid ${flair.color}44`}}>{flair.label}</span>}
                      <span className="dt-game-tag">{post.game}</span>
                      {post.pinned && <span className="dt-pinned"><Icon name="pin" size={12}/> Pinned</span>}
                    </div>
                    <div className="thread-title">{post.title}</div>
                    <div className="thread-body-text">{post.body}</div>
                  </div>
                </div>
              </div>
              <div className="thread-post-meta">
                <div className="dt-author">
                  <div className="dt-avatar" style={{background:post.authorAvBg,width:24,height:24}}>{post.authorAv}</div>
                  <span className="dt-author-name">
                    {post.author}
                    {post.authorRole==="dev" && <span className="role-tag" style={{background:T.purpleLo,color:T.purple}}>DEV</span>}
                    {post.authorRole==="creator" && <span className="role-tag" style={{background:T.accentLo,color:T.accent}}>CREATOR</span>}
                  </span>
                </div>
                <span className="dt-stat">{post.time}</span>
                <button className="thread-action-btn"><Icon name="share" size={14}/> Share</button>
                <button className="thread-action-btn"><Icon name="save" size={14}/> Save</button>
                <button className="thread-action-btn"><Icon name="report" size={14}/> Report</button>
              </div>
            </div>

            {/* Comments */}
            <div className="comments-section">
              <div className="comments-header"><Icon name="discuss" size={14}/> {post.replies.length} Comment{post.replies.length !== 1 ? "s" : ""}</div>

              <div className="comment-compose">
                <textarea className="comment-compose-input" placeholder="Share your thoughts..."
                  value={replyText} onChange={e => setReplyText(e.target.value)} />
                <div className="comment-compose-footer">
                  <span style={{fontSize:11,color:T.textDim}}>Markdown supported</span>
                  <button className="btn btn-ghost btn-sm" onClick={() => setReplyText("")}>Clear</button>
                  <button className="btn btn-primary btn-sm" disabled={!replyText.trim()}
                    onClick={() => {
                      if (!replyText.trim()) return;
                      setPosts(prev => prev.map(p => p.id === post.id ? {
                        ...p, comments: p.comments+1,
                        replies: [...p.replies, {
                          id: Date.now(), author:"URBN LGND", av:"DEFAULT_USER",
                          avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator",
                          text: replyText.trim(), time:"just now", likes:0, liked:false
                        }]
                      } : p));
                      setReplyText("");
                    }}>
                    Comment
                  </button>
                </div>
              </div>

              {post.replies.map((r, i) => (
                <div key={r.id} className="comment-item" style={{animationDelay:`${i*0.06}s`,animation:"itemIn .25s ease both"}}>
                  <div className="comment-avatar" style={{background:r.av==="DEFAULT_USER"?"transparent":r.avBg,overflow:"hidden",padding:r.av==="DEFAULT_USER"?0:undefined}}>{r.av==="DEFAULT_USER"?<DefaultAvatar size={28}/>:r.av}</div>
                  <div className="comment-body">
                    <div className="comment-meta">
                      <span className="comment-author">
                        {r.author}
                        {r.role==="dev" && <span style={{fontSize:9,fontWeight:700,padding:"1px 4px",borderRadius:3,background:T.purpleLo,color:T.purple,marginLeft:5}}>DEV</span>}
                        {r.role==="creator" && <span style={{fontSize:9,fontWeight:700,padding:"1px 4px",borderRadius:3,background:T.accentLo,color:T.accent,marginLeft:5}}>CREATOR</span>}
                      </span>
                      <span className="comment-time">{r.time}</span>
                    </div>
                    <div className="comment-text">{r.text}</div>
                    <div className="comment-actions">
                      <button className={`comment-act${commentLikes[r.id]?" liked":""}`} onClick={() => likeComment(r.id)}>
                        {commentLikes[r.id] ? <Icon name="ranks" size={13} color={T.accent}/> : "♡"} {r.likes + (commentLikes[r.id]?1:0)}
                      </button>
                      <button className="comment-act">↩ Reply</button>
                      <button className="comment-act">⋯</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Thread sidebar */}
        <div className="discuss-sidebar">
          <div className="ds-section">
            <div className="ds-title">About this Post</div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {[
                ["ranks","Votes", voteCount(post).toLocaleString()],
                ["discuss","Comments", post.replies.length],
                ["⏱","Posted", post.time],
                ["feed","Game", post.game],
              ].map(([ic,lbl,val]) => (
                <div key={lbl} style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <span style={{fontSize:12,color:T.textDim,display:"flex",alignItems:"center",gap:4}}><Icon name={ic} size={12}/> {lbl}</span>
                  <span style={{fontSize:12,fontWeight:600}}>{val}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="ds-section">
            <div className="ds-title">More in {post.game}</div>
            {posts.filter(p => p.game===post.game && p.id!==post.id).slice(0,4).map((p,i) => (
              <div key={p.id} className="ds-active-row" onClick={() => setOpenThread(p.id)}>
                <div className="ds-active-num">0{i+1}</div>
                <div className="ds-active-title">{p.title}</div>
                <div className="ds-active-comments"><Icon name="discuss" size={11}/>{p.comments}</div>
              </div>
            ))}
            {posts.filter(p => p.game===post.game && p.id!==post.id).length === 0 && (
              <div style={{fontSize:12,color:T.textDim}}>No other posts in {post.game} yet.</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {showPostModal && <PostDiscussionModal onClose={() => setShowPostModal(false)} onPost={handlePost} />}
      <div className="discuss-layout">
        <div className="discuss-main">
          {/* Page-level tab switcher: Discussions | Tournaments */}
          <div style={{display:"flex",gap:0,borderBottom:`1px solid ${T.border}`,padding:"0 20px",flexShrink:0}}>
            {DISC_TABS.map(t => (
              <div key={t} onClick={() => setDiscTab(t)} style={{
                padding:"12px 18px", fontSize:13, fontWeight:700, cursor:"pointer",
                color: discTab===t ? T.accent : T.textDim,
                borderBottom: `2px solid ${discTab===t ? T.accent : "transparent"}`,
                transition:"all .13s", whiteSpace:"nowrap",
              }}>{t === "Tournaments" ? "Tournaments" : t}</div>
            ))}
          </div>

          {discTab === "Discussions" && (
          <div style={{padding:"14px 20px 0",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:8,overflowX:"auto"}}>
            {FILTERS.map(f => (
              <div key={f} className={`filter-chip${filter===f?" active":""}`} onClick={() => setFilter(f)}>{f}</div>
            ))}
            <button className="btn btn-primary" style={{marginLeft:"auto",marginBottom:14,flexShrink:0}} onClick={() => setShowPostModal(true)}>
              + New Post
            </button>
          </div>
          )}

          <div className="discuss-list" style={{display: discTab === "Tournaments" ? "none" : undefined}}>
            {sorted.map(post => {
              const flair = FLAIRS.find(f => f.id === post.flair);
              const vc = voteCount(post);
              return (
                <div key={post.id} className="dt-row">
                  <div className="dt-vote">
                    <button className={`vote-up${votes[post.id]==="up"?" on":""}`} onClick={e => { e.stopPropagation(); vote(post.id,"up"); }}>▲</button>
                    <div className={`vote-num${votes[post.id]==="up"?" up":votes[post.id]==="down"?" down":""}`}>{vc >= 1000 ? (vc/1000).toFixed(1)+"k" : vc}</div>
                    <button className={`vote-down${votes[post.id]==="down"?" on":""}`} onClick={e => { e.stopPropagation(); vote(post.id,"down"); }}>▼</button>
                  </div>
                  <div className="dt-body" onClick={() => setOpenThread(post.id)}>
                    <div className="dt-top">
                      {post.pinned && <span className="dt-pinned"><Icon name="pin" size={12}/></span>}
                      {flair && <span className="dt-flair" style={{background:flair.bg,color:flair.color,border:`1px solid ${flair.color}44`}}>{flair.label}</span>}
                      <span className="dt-game-tag" style={{color:post.gameColor,borderColor:post.gameColor+"33",background:post.gameColor+"0d"}}>{post.game}</span>
                    </div>
                    <div className="dt-title">{post.title}</div>
                    {post.excerpt && <div className="dt-excerpt">{post.excerpt}</div>}
                    <div className="dt-meta">
                      <div className="dt-author">
                        <div className="dt-avatar" style={{background:post.authorAvBg}}>{post.authorAv}</div>
                        <span className="dt-author-name">
                          {post.author}
                          {post.authorRole==="dev" && <span className="role-tag" style={{background:T.purpleLo,color:T.purple}}>DEV</span>}
                          {post.authorRole==="creator" && <span className="role-tag" style={{background:T.accentLo,color:T.accent}}>CREATOR</span>}
                        </span>
                      </div>
                      <span className="dt-stat"><Icon name="discuss" size={12}/> {post.comments}</span>
                      <span className="dt-time">{post.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tournaments inline view */}
          {discTab === "Tournaments" && (
            <div className="page-inner" style={{padding:"20px"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,flexWrap:"wrap",gap:10}}>
                <div>
                  <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:20,letterSpacing:"-.4px"}}>Community Tournaments</div>
                  <div style={{fontSize:13,color:T.textDim,marginTop:2}}>Compete, organise, and track brackets — all in Arden.</div>
                </div>
                <button style={{padding:"9px 18px",borderRadius:10,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#7c3aed,#a78bfa)",color:"#fff",fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:13}}>+ Create Tournament</button>
              </div>
              {TOURNAMENTS_DATA.map(t => (
                <div key={t.id} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:16,marginBottom:14,overflow:"hidden"}}>
                  <div style={{height:3,background:`linear-gradient(90deg,${t.gameColor},${t.gameColor}44)`}} />
                  <div style={{padding:"16px 20px"}}>
                    <div style={{display:"flex",alignItems:"flex-start",gap:14,flexWrap:"wrap"}}>
                      <div style={{fontSize:32,flexShrink:0}}>{t.emoji}</div>
                      <div style={{flex:1,minWidth:200}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                          <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:16,letterSpacing:"-.3px"}}>{t.name}</div>
                          {t.hosted && <span style={{fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:99,background:"rgba(124,58,237,.15)",color:"#c084fc",border:"1px solid rgba(124,58,237,.3)"}}>ARDEN HOSTED</span>}
                          <span style={{fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:99,
                            background:t.status==="open"?"rgba(0,200,150,.12)":t.status==="completed"?"rgba(255,255,255,.06)":"rgba(255,204,0,.1)",
                            color:t.status==="open"?T.green:t.status==="completed"?T.textDim:T.gold,
                            border:`1px solid ${t.status==="open"?T.green+"44":t.status==="completed"?T.border:T.gold+"33"}`
                          }}>{t.status.toUpperCase()}</span>
                        </div>
                        <div style={{fontSize:12,color:T.textDim,display:"flex",gap:14,flexWrap:"wrap"}}>
                          <span><Icon name="feed"   size={12}/> {t.game}</span>
                          <span><Icon name="dev" size={12}/> {t.format}</span>
                          <span><Icon name="ranks"  size={12}/> {t.prizePool}</span>
                          <span>Starts {t.startDate}</span>
                        </div>
                      </div>
                      {t.status === "open" && (
                        <div style={{flexShrink:0,textAlign:"right"}}>
                          <div style={{fontSize:11,color:T.textDim,marginBottom:4}}>Teams registered</div>
                          <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:22,color:t.gameColor}}>
                            {t.registeredTeams}<span style={{fontSize:13,color:T.textDim,fontWeight:400}}>/{t.maxTeams}</span>
                          </div>
                          <div style={{height:4,background:"rgba(255,255,255,.08)",borderRadius:99,marginTop:6,width:120}}>
                            <div style={{height:"100%",borderRadius:99,background:t.gameColor,width:`${Math.round(t.registeredTeams/t.maxTeams*100)}%`,transition:"width .6s"}}/>
                          </div>
                          <button style={{marginTop:10,padding:"7px 16px",borderRadius:9,border:`1px solid ${t.gameColor}66`,background:`${t.gameColor}14`,color:t.gameColor,fontWeight:700,fontSize:12,cursor:"pointer"}}>Register Team</button>
                        </div>
                      )}
                    </div>
                    {t.bracket && (
                      <div style={{marginTop:16,paddingTop:14,borderTop:`1px solid ${T.border}`}}>
                        <div style={{fontSize:11,fontWeight:700,letterSpacing:1.5,color:T.textDim,marginBottom:12,textTransform:"uppercase"}}>Bracket</div>
                        <div style={{display:"flex",gap:16,overflowX:"auto",paddingBottom:8}}>
                          {t.bracket.map((round, ri) => (
                            <div key={ri} style={{flexShrink:0,minWidth:160}}>
                              <div style={{fontSize:10,fontWeight:700,color:T.textDim,letterSpacing:1,marginBottom:8}}>{round.round.toUpperCase()}</div>
                              {round.matches.map((m, mi) => (
                                <div key={mi} style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:8,marginBottom:6,overflow:"hidden",fontSize:12}}>
                                  <div style={{padding:"5px 10px",display:"flex",justifyContent:"space-between",borderBottom:`1px solid ${T.border}`}}>
                                    <span>{m.t1}</span><span style={{color:T.accent,fontWeight:700}}>{m.score1 ?? "-"}</span>
                                  </div>
                                  <div style={{padding:"5px 10px",display:"flex",justifyContent:"space-between"}}>
                                    <span>{m.t2}</span><span style={{color:T.accent,fontWeight:700}}>{m.score2 ?? "-"}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div style={{textAlign:"center",padding:"24px 20px",color:T.textDim,fontSize:13}}>
                Want to run your own? <span style={{color:T.accent,fontWeight:600,cursor:"pointer"}}>Create a tournament free →</span>
              </div>
            </div>
          )}
        </div>

        {/* Discussions sidebar */}
        <div className="discuss-sidebar">
          <div className="ds-section">
            <div className="ds-title">Community Stats</div>
            <div className="ds-stat-row">
              <div className="ds-stat-item"><div className="ds-stat-num" style={{color:T.accent}}>24.1K</div><div className="ds-stat-label">Posts</div></div>
              <div className="ds-stat-item"><div className="ds-stat-num" style={{color:T.green}}>8.4K</div><div className="ds-stat-label">Online</div></div>
              <div className="ds-stat-item"><div className="ds-stat-num" style={{color:T.gold}}>312K</div><div className="ds-stat-label">Members</div></div>
            </div>
          </div>
          <div className="ds-section">
            <div className="ds-title">Browse by Game</div>
            <div className="ds-tag-cloud">
              {["Apex Legends","Destiny 2","Elden Ring","LoL","Diablo IV","Path of Exile","Indie Dev","Platform"].map(g => (
                <div key={g} className="ds-tag">{g}</div>
              ))}
            </div>
          </div>
          <div className="ds-section">
            <div className="ds-title">Most Active Today</div>
            {sorted.slice(0,5).map((p,i) => (
              <div key={p.id} className="ds-active-row" onClick={() => setOpenThread(p.id)}>
                <div className="ds-active-num">0{i+1}</div>
                <div className="ds-active-title">{p.title}</div>
                <div className="ds-active-comments"><Icon name="discuss" size={11}/>{p.comments}</div>
              </div>
            ))}
          </div>
          <div className="ds-section">
            <div className="ds-title">Post Guidelines</div>
            {["Be respectful to all players","Tag your game correctly","No spoilers without warning","Credit original creators","Keep self-promo minimal"].map((r,i) => (
              <div key={i} style={{display:"flex",gap:8,marginBottom:7,fontSize:12,color:T.textMid,alignItems:"flex-start"}}>
                <span style={{color:T.accent,flexShrink:0,marginTop:1}}>✦</span>{r}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------
//  LEADERBOARDS DATA
// ---------------------------------------------
const AP_LEADERS = [
  { rank:1,  name:"KiraFlames",    sub:"Creator . Elden Ring",      av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", score:"148,920 AP", delta:"+2,140",  dir:"up",   me:false, platform:"Twitch" },
  { rank:2,  name:"VoidSniperX",   sub:"Creator . Apex Legends",    av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"creator", score:"134,500 AP", delta:"+980",    dir:"up",   me:false, platform:"YouTube" },
  { rank:3,  name:"EsportsOrg_G2", sub:"Developer . Platform",      av:"G2", avBg:"linear-gradient(135deg,#111,#444)",       role:"dev",     score:"128,200 AP", delta:" - ",       dir:"same", me:false, platform:"Official" },
  { rank:4,  name:"URBN LGND",   sub:"Creator . Apex / Destiny",  av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", score:"112,450 AP", delta:"+3,210",  dir:"up",   me:true,  platform:"Twitch" },
  { rank:5,  name:"NovaDrift",     sub:"Creator . League",          av:"ND", avBg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"creator", score:"98,300 AP",  delta:"-1,200",  dir:"down", me:false, platform:"YouTube" },
  { rank:6,  name:"TarnishedKnight",sub:"Gamer . Elden Ring",       av:"TK", avBg:"linear-gradient(135deg,#78350f,#d97706)", role:"gamer",   score:"87,140 AP",  delta:"+540",    dir:"up",   me:false, platform:"Steam" },
  { rank:7,  name:"RiftWatcher",   sub:"Gamer . League",            av:"RW", avBg:"linear-gradient(135deg,#6d28d9,#9d6eff)", role:"gamer",   score:"74,900 AP",  delta:"+210",    dir:"up",   me:false, platform:"Xbox" },
  { rank:8,  name:"PixelForge_Dev",sub:"Developer . Indie",         av:"PF", avBg:"linear-gradient(135deg,#065f46,#00f5a0)", role:"dev",     score:"68,750 AP",  delta:"-400",    dir:"down", me:false, platform:"Steam" },
  { rank:9,  name:"ApexPredator_K",sub:"Gamer . Apex Legends",      av:"AP", avBg:"linear-gradient(135deg,#991b1b,#f87171)", role:"gamer",   score:"61,020 AP",  delta:"+1,800",  dir:"up",   me:false, platform:"PSN" },
  { rank:10, name:"IndieLauncher", sub:"Developer . Indie",         av:"IL", avBg:"linear-gradient(135deg,#92400e,#ff8c42)", role:"dev",     score:"54,440 AP",  delta:"+620",    dir:"up",   me:false, platform:"Steam" },
];

const CLIP_LEADERS = [
  { rank:1,  name:"KiraFlames",    sub:"3.2M views this week",      av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", score:"3.2M views",  delta:"+840K",  dir:"up",   me:false },
  { rank:2,  name:"VoidSniperX",   sub:"2.8M views this week",      av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"creator", score:"2.8M views",  delta:"+120K",  dir:"up",   me:false },
  { rank:3,  name:"NovaDrift",     sub:"1.9M views this week",      av:"ND", avBg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"creator", score:"1.9M views",  delta:"+340K",  dir:"up",   me:false },
  { rank:4,  name:"URBN LGND",   sub:"1.1M views this week",      av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", score:"1.1M views",  delta:"+280K",  dir:"up",   me:true  },
  { rank:5,  name:"RiftWatcher",   sub:"890K views this week",      av:"RW", avBg:"linear-gradient(135deg,#6d28d9,#9d6eff)", role:"gamer",   score:"890K views",  delta:"-40K",   dir:"down", me:false },
  { rank:6,  name:"TarnishedKnight",sub:"740K views this week",     av:"TK", avBg:"linear-gradient(135deg,#78350f,#d97706)", role:"gamer",   score:"740K views",  delta:"+90K",   dir:"up",   me:false },
  { rank:7,  name:"ApexPredator_K",sub:"610K views this week",      av:"AP", avBg:"linear-gradient(135deg,#991b1b,#f87171)", role:"gamer",   score:"610K views",  delta:" - ",      dir:"same", me:false },
  { rank:8,  name:"IndieLauncher", sub:"420K views this week",      av:"IL", avBg:"linear-gradient(135deg,#92400e,#ff8c42)", role:"dev",     score:"420K views",  delta:"+55K",   dir:"up",   me:false },
];

const DISCUSS_LEADERS = [
  { rank:1,  name:"KiraFlames",    sub:"41.2K upvotes received",     av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", score:"41.2K votes", delta:"+8,400", dir:"up",   me:false },
  { rank:2,  name:"Bungie_CM",     sub:"38.9K upvotes received",     av:"🅱", avBg:"linear-gradient(135deg,#0a1e35,#00e5ff)", role:"dev",     score:"38.9K votes", delta:"+12K",   dir:"up",   me:false },
  { rank:3,  name:"URBN LGND",   sub:"29.1K upvotes received",     av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", score:"29.1K votes", delta:"+2,100", dir:"up",   me:true  },
  { rank:4,  name:"VoidSniperX",   sub:"22.4K upvotes received",     av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"creator", score:"22.4K votes", delta:"+900",   dir:"up",   me:false },
  { rank:5,  name:"PixelForge_Dev",sub:"18.0K upvotes received",     av:"PF", avBg:"linear-gradient(135deg,#065f46,#00f5a0)", role:"dev",     score:"18.0K votes", delta:"-300",   dir:"down", me:false },
  { rank:6,  name:"TarnishedKnight",sub:"14.7K upvotes received",    av:"TK", avBg:"linear-gradient(135deg,#78350f,#d97706)", role:"gamer",   score:"14.7K votes", delta:"+1,200", dir:"up",   me:false },
];

const GAME_LB_DATA = {
  "Apex Legends": [
    { rank:1,  name:"VoidSniperX",    sub:"Predator . 2.8 KD",   av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"creator", score:"Pred #114",   delta:"↑12",  dir:"up",  me:false, gameRank:"Predator" },
    { rank:2,  name:"ApexPredator_K", sub:"Predator . 3.1 KD",   av:"AP", avBg:"linear-gradient(135deg,#991b1b,#f87171)", role:"gamer",   score:"Pred #219",   delta:"↑4",   dir:"up",  me:false, gameRank:"Predator" },
    { rank:3,  name:"URBN LGND",    sub:"Predator . 2.4 KD",   av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", score:"Pred #381",   delta:"↑28",  dir:"up",  me:true,  gameRank:"Predator" },
    { rank:4,  name:"NovaDrift",      sub:"Masters . 1.9 KD",    av:"ND", avBg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"creator", score:"Masters",     delta:"↓2",   dir:"down",me:false, gameRank:"Masters" },
    { rank:5,  name:"KiraFlames",     sub:"Diamond . 1.6 KD",    av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", score:"Diamond I",   delta:" - ",    dir:"same",me:false, gameRank:"Diamond" },
  ],
  "Destiny 2": [
    { rank:1,  name:"NovaDrift",      sub:"Flawless . 4,200 hrs",av:"ND", avBg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"creator", score:"4,200 hrs",   delta:"+80",  dir:"up",  me:false, gameRank:"Flawless" },
    { rank:2,  name:"URBN LGND",    sub:"Flawless . 3,800 hrs",av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", score:"3,800 hrs",   delta:"+120", dir:"up",  me:true,  gameRank:"Flawless" },
    { rank:3,  name:"TarnishedKnight",sub:"2,100 hrs",            av:"TK", avBg:"linear-gradient(135deg,#78350f,#d97706)", role:"gamer",   score:"2,100 hrs",   delta:"+40",  dir:"up",  me:false, gameRank:"Godslayer" },
    { rank:4,  name:"VoidSniperX",    sub:"1,900 hrs",            av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"creator", score:"1,900 hrs",   delta:"+20",  dir:"up",  me:false, gameRank:"Dredgen" },
    { rank:5,  name:"KiraFlames",     sub:"1,400 hrs",            av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", score:"1,400 hrs",   delta:"+10",  dir:"up",  me:false, gameRank:"Dredgen" },
  ],
  "Elden Ring": [
    { rank:1,  name:"KiraFlames",     sub:"No-hit runs: 12",      av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", score:"12 no-hits",  delta:"+2",   dir:"up",  me:false, gameRank:"Elden Lord" },
    { rank:2,  name:"TarnishedKnight",sub:"No-hit runs: 7",       av:"TK", avBg:"linear-gradient(135deg,#78350f,#d97706)", role:"gamer",   score:"7 no-hits",   delta:"+1",   dir:"up",  me:false, gameRank:"Elden Lord" },
    { rank:3,  name:"URBN LGND",    sub:"No-hit runs: 3",       av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", score:"3 no-hits",   delta:"+1",   dir:"up",  me:true,  gameRank:"Elden Lord" },
    { rank:4,  name:"VoidSniperX",    sub:"No-hit runs: 1",       av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"creator", score:"1 no-hit",    delta:" - ",    dir:"same",me:false, gameRank:"Tarnished" },
    { rank:5,  name:"NovaDrift",      sub:"No-hit runs: 0",       av:"ND", avBg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"creator", score:"0 no-hits",   delta:" - ",    dir:"same",me:false, gameRank:"Tarnished" },
  ],
};

const COMMUNITY_LB = [
  { rank:1,  name:"KiraFlames",    sub:"Top contributor",       av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", score:"9,840 AP",    delta:"+1,200", dir:"up",  me:false },
  { rank:2,  name:"URBN LGND",   sub:"Active member",         av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", score:"7,210 AP",    delta:"+880",   dir:"up",  me:true  },
  { rank:3,  name:"TarnishedKnight",sub:"Top commenter",        av:"TK", avBg:"linear-gradient(135deg,#78350f,#d97706)", role:"gamer",   score:"6,100 AP",    delta:"+440",   dir:"up",  me:false },
  { rank:4,  name:"VoidSniperX",   sub:"Clip poster",           av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"creator", score:"4,980 AP",    delta:"-200",   dir:"down",me:false },
  { rank:5,  name:"NovaDrift",     sub:"Discussion starter",    av:"ND", avBg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"creator", score:"3,760 AP",    delta:"+90",    dir:"up",  me:false },
];

const FRIENDS_LB = [
  { rank:1,  name:"KiraFlames",    sub:"Friend . Creator",      av:"KF", avBg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"creator", score:"148,920 AP",  delta:"+2,140", dir:"up",  me:false },
  { rank:2,  name:"URBN LGND",   sub:"You",                   av:"DEFAULT_USER", avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"creator", score:"112,450 AP",  delta:"+3,210", dir:"up",  me:true  },
  { rank:3,  name:"NovaDrift",     sub:"Friend . Creator",      av:"ND", avBg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"creator", score:"98,300 AP",   delta:"-1,200", dir:"down",me:false },
  { rank:4,  name:"TarnishedKnight",sub:"Friend . Gamer",       av:"TK", avBg:"linear-gradient(135deg,#78350f,#d97706)", role:"gamer",   score:"87,140 AP",   delta:"+540",   dir:"up",  me:false },
  { rank:5,  name:"VoidSniperX",   sub:"Friend . Creator",      av:"VS", avBg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"creator", score:"134,500 AP",  delta:"+980",   dir:"up",  me:false },
];

// ---------------------------------------------
//  LEADERBOARDS PAGE
// ---------------------------------------------
function LeaderboardsPage() {
  const [scope,    setScope]    = useState("global");    // global | game | community | friends
  const [category, setCategory] = useState("guild-pts"); // guild-pts | clips | discussions
  const [period,   setPeriod]   = useState("weekly");
  const [game,     setGame]     = useState("Apex Legends");

  const SCOPES = [
    { id:"global",    label:"Global" },
    { id:"game",      label:"By Game" },
    { id:"community", label:"Community" },
    { id:"friends",   label:"Friends" },
  ];
  const CATEGORIES = [
    { id:"guild-pts",   label:"Arden Coins" },
    { id:"feed",       label:"Clip Views" },
    { id:"discussions", label:"Discussions" },
  ];
  const GAMES = ["Apex Legends","Destiny 2","Elden Ring"];

  // pick the right dataset
  const getRows = () => {
    if (scope === "game")      return GAME_LB_DATA[game] || [];
    if (scope === "community") return COMMUNITY_LB;
    if (scope === "friends")   return FRIENDS_LB;
    if (category === "clips")       return CLIP_LEADERS;
    if (category === "discussions") return DISCUSS_LEADERS;
    return AP_LEADERS;
  };

  const rows = getRows();
  const top3 = rows.slice(0, 3);
  const rest = rows.slice(3);
  const meRow = rows.find(r => r.me);

  const roleStyle = (role) => role === "dev"
    ? { bg: T.purpleLo, color: T.purple, label: "DEV" }
    : role === "creator"
    ? { bg: T.accentLo, color: T.accent, label: "CREATOR" }
    : null;

  const podiumOrder = top3.length >= 3 ? [top3[1], top3[0], top3[2]] : top3;
  const podiumHeights = [90, 115, 72];
  const podiumColors  = ["#c0cfe0", T.gold, T.orange];
  const podiumSizes   = [64, 76, 58];

  return (
    <div className="lb-shell">
      <div className="lb-main">

        {/* hero */}
        <div className="lb-hero">
          <div className="lb-hero-grid" />
          <div className="lb-hero-glow" />
          <div className="lb-hero-content">
            <div>
              <div className="lb-hero-title"><Icon name="ranks" size={22}/> Leaderboards</div>
              <div className="lb-hero-sub">See where you stand  -  platform-wide, per game, in your communities, and among friends.</div>
            </div>
            <div className="lb-hero-stats">
              <div className="lb-hero-stat">
                <div className="lb-hero-stat-num" style={{color:T.accent}}>312K</div>
                <div className="lb-hero-stat-label">Players</div>
              </div>
              <div className="lb-hero-stat">
                <div className="lb-hero-stat-num" style={{color:T.green}}>8.4K</div>
                <div className="lb-hero-stat-label">Online Now</div>
              </div>
              <div className="lb-hero-stat">
                <div className="lb-hero-stat-num" style={{color:T.gold}}>↑28</div>
                <div className="lb-hero-stat-label">Your Move</div>
              </div>
            </div>
          </div>
        </div>

        {/* scope tabs */}
        <div className="lb-scope-bar">
          {SCOPES.map(s => (
            <div key={s.id} className={`lb-scope-tab${scope===s.id?" active":""}`} onClick={() => setScope(s.id)}>
              {s.label}
            </div>
          ))}
        </div>

        {/* category + period */}
        <div className="lb-cat-bar">
          {scope === "game" ? (
            GAMES.map(g => (
              <div key={g} className={`lb-cat-pill${game===g?" active":""}`} onClick={() => setGame(g)}>{g}</div>
            ))
          ) : scope === "global" ? (
            CATEGORIES.map(c => (
              <div key={c.id} className={`lb-cat-pill${category===c.id?" active":""}`} onClick={() => setCategory(c.id)}>
                {c.label}
              </div>
            ))
          ) : (
            <div className="lb-cat-pill active">
              {scope === "community" ? "Arden Coins · Apex IGL Academy" : "Arden Coins"}
            </div>
          )}
          <div className="lb-period">
            <span>Period:</span>
            <select value={period} onChange={e => setPeriod(e.target.value)}>
              <option value="weekly">This Week</option>
              <option value="monthly">This Month</option>
              <option value="alltime">All Time</option>
              <option value="season">This Season</option>
            </select>
          </div>
        </div>

        {/* your rank banner */}
        {meRow && (
          <div className="lb-me-banner">
            <div style={{width:36,height:36,borderRadius:"50%",background:meRow.avBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"#fff",flexShrink:0}}>
              {meRow.av}
            </div>
            <div style={{flex:1}}>
              <div className="lb-me-banner-label">Your Rank</div>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div className="lb-me-banner-rank">#{meRow.rank}</div>
                <div className="lb-me-banner-info">{meRow.score} · {meRow.sub}</div>
              </div>
            </div>
            <div style={{textAlign:"right",flexShrink:0}}>
              <div style={{fontSize:11,color:T.textDim}}>This week</div>
              <div style={{fontSize:13,fontWeight:700,color:meRow.dir==="up"?T.green:meRow.dir==="down"?T.red:T.textDim}}>
                {meRow.delta}
              </div>
            </div>
          </div>
        )}

        {/* podium top 3 */}
        {top3.length >= 3 && (
          <div className="lb-podium" style={{paddingBottom:0}}>
            {podiumOrder.map((p, i) => {
              const realRank = p.rank;
              const col = podiumColors[i];
              const sz  = podiumSizes[i];
              const h   = podiumHeights[i];
              return (
                <div key={p.name} className="podium-slot" style={{width: i===1?120:96}}>
                  <div className="podium-avatar-wrap">
                    {realRank === 1 && <div className="podium-crown"><Icon name="ranks" size={18} color="#fde68a"/></div>}
                    <div className="podium-avatar" style={{
                      width:sz, height:sz, background:p.avBg,
                      border:`3px solid ${col}`,
                      boxShadow:`0 0 20px ${col}50`,
                      fontSize: sz>70?24:18,
                    }}>{p.av}</div>
                    <div className="podium-rank-badge" style={{
                      background: realRank===1?T.gold:realRank===2?"#c0cfe0":T.orange,
                      color:"#000", fontFamily:"'Syne',sans-serif",
                    }}>{realRank}</div>
                  </div>
                  <div className="podium-name" style={{color:col}}>{p.name}</div>
                  <div className="podium-score">{p.score}</div>
                  <div className="podium-block" style={{
                    height:h, background:`linear-gradient(180deg,${col}30,${col}12)`,
                    border:`1px solid ${col}40`, borderBottom:"none",
                  }}>
                    {realRank===1?"①":realRank===2?"②":"③"}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* table header */}
        <div className="lb-table">
          <div className="lb-table-header" style={{paddingTop:top3.length>=3?0:4}}>
            <span style={{minWidth:32,textAlign:"center"}}>#</span>
            <span style={{width:36,marginLeft:12}}></span>
            <span style={{flex:1,marginLeft:12}}>Player</span>
            <span style={{minWidth:70,textAlign:"right"}}>Score</span>
            <span style={{minWidth:36,textAlign:"right",marginLeft:12}}>D</span>
          </div>

          {(top3.length >= 3 ? rest : rows).map((row, i) => {
            const rs = roleStyle(row.role);
            const rankClass = row.rank===1?"gold-rank":row.rank===2?"silver-rank":row.rank===3?"bronze-rank":"";
            return (
              <div key={row.name+i} className={`lb-row${row.me?" me":""}`}
                style={{animationDelay:`${i*0.04}s`}}>
                <div className={`lb-rank ${rankClass}`}>
                  {row.rank===1?"①":row.rank===2?"②":row.rank===3?"③":row.rank}
                </div>
                <div className="lb-row-avatar" style={{background:row.av==="DEFAULT_USER"?"transparent":row.avBg,overflow:"hidden",padding:row.av==="DEFAULT_USER"?0:undefined}}>{row.av==="DEFAULT_USER"?<DefaultAvatar size={36}/>:row.av}</div>
                <div className="lb-row-info">
                  <div className="lb-row-name">
                    {row.name}
                    {row.me && <span style={{fontSize:10,fontWeight:700,padding:"1px 6px",borderRadius:5,background:T.accentLo,color:T.accent,border:`1px solid ${T.accent}44`}}>YOU</span>}
                    {rs && <span className="lb-row-badge" style={{background:rs.bg,color:rs.color,border:`1px solid ${rs.color}44`}}>{rs.label}</span>}
                    {row.gameRank && <span style={{fontSize:10,color:T.textDim,fontWeight:600}}>. {row.gameRank}</span>}
                  </div>
                  <div className="lb-row-sub">{row.sub}</div>
                </div>
                <div className="lb-row-score">{row.score}</div>
                <div className={`lb-row-delta ${row.dir}`}>{row.delta}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* aside */}
      <div className="lb-aside">

        {/* verified game ranks */}
        <div className="lb-aside-sec">
          <div className="lb-aside-title">Your Verified Ranks</div>
          {[
            { icon:"feed", name:"Apex Legends", rank:"Predator #381", detail:"S23 . 2.4 KD", color:T.red },
            { icon:"🌌", name:"Destiny 2",    rank:"Flawless",      detail:"Episode Heresy", color:T.accent },
            { icon:"⚔️", name:"Elden Ring",   rank:"Elden Lord",    detail:"3 no-hit runs",  color:T.gold },
          ].map(r => (
            <div key={r.name} className="lb-rank-badge">
              <div className="lb-rank-icon">{r.icon}</div>
              <div style={{flex:1}}>
                <div className="lb-rank-name">{r.name}</div>
                <div style={{fontSize:12,fontWeight:700,color:r.color}}>{r.rank}</div>
                <div className="lb-rank-detail">{r.detail}</div>
              </div>
              <div className="lb-rank-verified">✓</div>
            </div>
          ))}
          <button style={{width:"100%",marginTop:8,padding:"8px",background:T.accentLo,border:`1px dashed ${T.accent}55`,borderRadius:9,color:T.accent,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
            + Connect More Platforms
          </button>
        </div>

        {/* by game */}
        <div className="lb-aside-sec">
          <div className="lb-aside-title">Browse by Game</div>
          {[
            { name:"Apex Legends",      dot:T.red,    count:"4.8K" },
            { name:"Destiny 2",         dot:T.accent, count:"3.2K" },
            { name:"Elden Ring",        dot:T.gold,   count:"2.1K" },
            { name:"League of Legends", dot:T.purple, count:"7.9K" },
            { name:"Diablo IV",         dot:T.orange, count:"1.4K" },
          ].map(g => (
            <div key={g.name} className={`lb-game-row${scope==="game"&&game===g.name?" active":""}`}
              onClick={() => { setScope("game"); setGame(g.name.includes("League")?"Apex Legends":g.name); }}>
              <div className="lb-game-dot" style={{background:g.dot}} />
              <div className="lb-game-name">{g.name}</div>
              <div className="lb-game-count">{g.count}</div>
            </div>
          ))}
        </div>

        {/* your progress bars */}
        <div className="lb-aside-sec">
          <div className="lb-aside-title">Your Activity This Week</div>
          {[
            { label:"Clips Posted",     val:8,  max:20, color:T.accent },
            { label:"Discussion Votes", val:34, max:50, color:T.green  },
            { label:"Comments",         val:17, max:30, color:T.purple },
            { label:"Community Posts",  val:5,  max:10, color:T.gold   },
          ].map(b => (
            <div key={b.label} className="mini-bar-wrap">
              <div className="mini-bar-label">
                <span>{b.label}</span>
                <span style={{color:T.textMid,fontFamily:"'JetBrains Mono',monospace"}}>{b.val}/{b.max}</span>
              </div>
              <div className="mini-bar-track">
                <div className="mini-bar-fill" style={{width:`${(b.val/b.max)*100}%`,background:b.color}} />
              </div>
            </div>
          ))}
          <div style={{marginTop:12,padding:"10px 12px",background:T.accentLo,border:`1px solid ${T.accent}44`,borderRadius:9,textAlign:"center"}}>
            <div style={{fontSize:11,color:T.textDim,marginBottom:3}}>Points to next rank</div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:18,color:T.accent}}>+3,550 AP</div>
            <div style={{fontSize:11,color:T.textDim,marginTop:1}}>to reach Top 3 globally</div>
          </div>
        </div>

        {/* season countdown */}
        <div className="lb-aside-sec">
          <div className="lb-aside-title">Season Resets In</div>
          <div style={{display:"flex",gap:8,justifyContent:"center",margin:"4px 0 6px"}}>
            {[["12","Days"],["08","Hrs"],["34","Min"]].map(([n,l]) => (
              <div key={l} style={{flex:1,textAlign:"center",background:T.card,border:`1px solid ${T.border}`,borderRadius:9,padding:"10px 6px"}}>
                <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:22,color:T.text}}>{n}</div>
                <div style={{fontSize:10,color:T.textDim,textTransform:"uppercase",letterSpacing:1}}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{fontSize:11,color:T.textDim,textAlign:"center",lineHeight:1.5}}>
            Season 23 ends soon. Locked ranks carry your badge into the next season.
          </div>
        </div>

      </div>
    </div>
  );
}

// ---------------------------------------------
//  PROFILE + AVATAR DATA
// ---------------------------------------------
const RARITY_COLORS = { Common:"#7a85aa", Uncommon:"#00f5a0", Rare:"#00e5ff", Epic:"#9d6eff", Legendary:"#ffcc00" };

const AVATAR_ITEMS = {
  frames: [
    { id:"f1",  name:"Void Warden",   emoji:"🌀", source:"Destiny 2",   rarity:"Legendary", owned:true,  price:0   },
    { id:"f2",  name:"Apex Champion", emoji:"🔥", source:"Apex Legends",rarity:"Epic",      owned:true,  price:0   },
    { id:"f3",  name:"Tarnished",     emoji:"safety", source:"Elden Ring",  rarity:"Rare",      owned:true,  price:0   },
    { id:"f4",  name:"Neon Pulse",    emoji:"💠", source:"Arden",    rarity:"Uncommon",  owned:true,  price:0   },
    { id:"f5",  name:"Dragon Scale",  emoji:"🐉", source:"Elden Ring",  rarity:"Legendary", owned:false, price:120 },
    { id:"f6",  name:"Arcane Realm",  emoji:"🔮", source:"PoE",         rarity:"Epic",      owned:false, price:95  },
    { id:"f7",  name:"Starforge",     emoji:"⭐", source:"Arden",    rarity:"Rare",      owned:false, price:60  },
    { id:"f8",  name:"Obsidian",      emoji:"🖤", source:"Arden",    rarity:"Common",    owned:false, price:30  },
  ],
  badges: [
    { id:"b1",  name:"Ghost Shell",   emoji:"👻", source:"Destiny 2",   rarity:"Epic",      owned:true,  price:0   },
    { id:"b2",  name:"Predator",      emoji:"🎯", source:"Apex Legends",rarity:"Legendary", owned:true,  price:0   },
    { id:"b3",  name:"Malenia Mark",  emoji:"🌸", source:"Elden Ring",  rarity:"Legendary", owned:true,  price:0   },
    { id:"b4",  name:"GN Founder",    emoji:"✦",  source:"Arden",    rarity:"Legendary", owned:true,  price:0   },
    { id:"b5",  name:"Witch Badge",   emoji:"🧙", source:"PoE",         rarity:"Epic",      owned:false, price:95  },
    { id:"b6",  name:"Yone Mask",     emoji:"🎭", source:"League",      rarity:"Rare",      owned:false, price:70  },
  ],
  backgrounds: [
    { id:"bg1", name:"Void Traveler", emoji:"🌌", source:"Destiny 2",   rarity:"Legendary", owned:true,  price:0,  gradient:"linear-gradient(135deg,#040d1a,#081827)" },
    { id:"bg2", name:"Olympus Dusk",  emoji:"🌅", source:"Apex Legends",rarity:"Epic",      owned:true,  price:0,  gradient:"linear-gradient(135deg,#1a0505,#25081a)" },
    { id:"bg3", name:"Erdtree Gold",  emoji:"🌳", source:"Elden Ring",  rarity:"Rare",      owned:true,  price:0,  gradient:"linear-gradient(135deg,#150900,#2a1400)" },
    { id:"bg4", name:"Deep Space",    emoji:"🚀", source:"Arden",    rarity:"Common",    owned:true,  price:0,  gradient:"linear-gradient(135deg,#050510,#0a0a20)" },
    { id:"bg5", name:"Neon City",     emoji:"🏙️", source:"Arden",    rarity:"Rare",      owned:false, price:80, gradient:"linear-gradient(135deg,#001a2e,#002a1a)" },
    { id:"bg6", name:"Magma Core",    emoji:"🌋", source:"Diablo IV",   rarity:"Epic",      owned:false, price:100,gradient:"linear-gradient(135deg,#2a0500,#1a0000)" },
  ],
  titles: [
    { id:"t1",  name:"The Zephyr",    emoji:"💨", source:"Arden",    rarity:"Common",    owned:true,  price:0,  color:T.accent  },
    { id:"t2",  name:"Predator",      emoji:"🎯", source:"Apex Legends",rarity:"Legendary", owned:true,  price:0,  color:T.red     },
    { id:"t3",  name:"Elden Lord",    emoji:"safety", source:"Elden Ring",  rarity:"Legendary", owned:true,  price:0,  color:T.gold    },
    { id:"t4",  name:"Dragon Slayer", emoji:"🐉", source:"Elden Ring",  rarity:"Epic",      owned:false, price:35, color:T.orange  },
    { id:"t5",  name:"Void Walker",   emoji:"🌀", source:"Destiny 2",   rarity:"Rare",      owned:false, price:55, color:T.purple  },
  ],
  banners: [
    { id:"bn1", name:"Starfield",     emoji:"🌠", gradient:"radial-gradient(ellipse at 30% 50%, #0a0a2a, #05060e)", owned:true  },
    { id:"bn2", name:"Ember",         emoji:"🔥", gradient:"radial-gradient(ellipse at 70% 40%, #1a0500, #08090d)", owned:true  },
    { id:"bn3", name:"Circuit",       emoji:"dev", gradient:"linear-gradient(135deg, #001a12, #00120a)",             owned:true  },
    { id:"bn4", name:"Neon Grid",     emoji:"💡", gradient:"linear-gradient(135deg, #001025, #00081a)",             owned:false, price:75 },
    { id:"bn5", name:"Arcane",        emoji:"🔮", gradient:"linear-gradient(135deg, #0d0025, #1a002a)",             owned:false, price:90 },
  ],
};

// ---------------------------------------------
//  PROGRESSION SYSTEM DATA
// ---------------------------------------------

// Rarity tiers for achievements
const ACH_RARITY = {
  Bronze:   { color: "#cd7f32", label: "Bronze",   pts: 50  },
  Silver:   { color: "#c0cfe0", label: "Silver",   pts: 150 },
  Gold:     { color: "#ffcc00", label: "Gold",     pts: 500 },
  Platinum: { color: "#00e5ff", label: "Platinum", pts: 1000 },
  Legendary:{ color: "#9d6eff", label: "Legendary",pts: 2500 },
};

const ACHIEVEMENTS = [
  // -- PLATFORM ------------------------------
  { id:1,  cat:"Platform", name:"First Blood",        desc:"Post your very first clip to the feed",              emoji:"🩸", rarity:"Bronze",    unlocked:true,  isNew:false, progress:null,       reward:"Bloodied badge" },
  { id:2,  cat:"Platform", name:"100 Eyes",            desc:"Your clips have been seen 100 times",                emoji:"👁",  rarity:"Bronze",    unlocked:true,  isNew:false, progress:null,       reward:"👁 100 badge + Eye icon on profile" },
  { id:3,  cat:"Platform", name:"1K Vision",           desc:"Reach 1,000 total clip views",                       emoji:"🔭", rarity:"Silver",    unlocked:true,  isNew:false, progress:null,       reward:"🔭 1K badge" },
  { id:4,  cat:"Platform", name:"Going Viral",         desc:"A single clip reaches 10,000 views",                 emoji:"🔥", rarity:"Gold",      unlocked:false, isNew:false, progress:[6200,10000],reward:"Viral flame badge" },
  { id:5,  cat:"Platform", name:"Hundred Thousand",    desc:"Reach 100K total clip views",                        emoji:"💯", rarity:"Gold",      unlocked:false, isNew:false, progress:[67000,100000],reward:"💯 badge + gold profile glow" },
  { id:6,  cat:"Platform", name:"Million Views",       desc:"One million total views across all clips",           emoji:"💫", rarity:"Platinum",  unlocked:false, isNew:false, progress:[null,null],  reward:"Platinum Million badge" },
  { id:7,  cat:"Platform", name:"Wordsmith",           desc:"Post 10 discussions in the community",               emoji:"✍️", rarity:"Bronze",    unlocked:true,  isNew:false, progress:null,       reward:"Quill badge" },
  { id:8,  cat:"Platform", name:"Voice of the Arden",  desc:"Receive 1,000 upvotes across all your discussions",  emoji:"📣", rarity:"Silver",    unlocked:false, isNew:false, progress:[340,1000],  reward:"Megaphone badge" },
  { id:9,  cat:"Platform", name:"Guild Founder",       desc:"Create your first community",                        emoji:"🏰", rarity:"Silver",    unlocked:true,  isNew:false, progress:null,       reward:"Castle badge + Founder title" },
  { id:10, cat:"Platform", name:"The WayFinder",       desc:"Ask ArdenGuide 50 times",                            emoji:"📜", rarity:"Silver",    unlocked:false, isNew:false, progress:[23,50],    reward:"Scholar badge" },
  { id:11, cat:"Platform", name:"Verified Creator",    desc:"Reach 10,000 followers",                             emoji:"✦",  rarity:"Gold",      unlocked:true,  isNew:false, progress:null,       reward:"✦ Creator badge + verified checkmark" },
  { id:12, cat:"Platform", name:"10K Strong",          desc:"Your community reaches 10,000 members",              emoji:"👥", rarity:"Gold",      unlocked:false, isNew:false, progress:[null,null],  reward:"Community badge" },
  { id:13, cat:"Platform", name:"Top of the Arden",    desc:"Reach #1 on any global leaderboard",                 emoji:"👑", rarity:"Legendary", unlocked:false, isNew:false, progress:[null,null],  reward:"Crown badge + King/Queen title" },
  { id:14, cat:"Platform", name:"Century",             desc:"Reach Level 100",                                    emoji:"🌟", rarity:"Legendary", unlocked:false, isNew:false, progress:[42,100],   reward:"Starburst frame + Legend title" },

  // -- APEX LEGENDS -------------------------
  { id:15, cat:"Apex Legends", name:"Into the Arena",  desc:"Link your Apex Legends account",                     emoji:"🎮", rarity:"Bronze",    unlocked:true,  isNew:false, progress:null,       reward:"Apex logo badge" },
  { id:16, cat:"Apex Legends", name:"Predator",        desc:"Reach Apex Predator rank (any season)",              emoji:"🎯", rarity:"Legendary", unlocked:true,  isNew:true,  progress:null,       reward:"Predator badge + Predator title + red profile glow" },
  { id:17, cat:"Apex Legends", name:"First Champion",  desc:"Win your first Apex game",                           emoji:"ranks", rarity:"Bronze",    unlocked:true,  isNew:false, progress:null,       reward:"Champions badge" },
  { id:18, cat:"Apex Legends", name:"20 Bomb",         desc:"Get 20 kills in a single Apex match",                emoji:"💣", rarity:"Gold",      unlocked:false, isNew:false, progress:[null,null],  reward:"Bomb badge" },
  { id:19, cat:"Apex Legends", name:"Masters Climber", desc:"Reach Masters rank",                                 emoji:"🌙", rarity:"Platinum",  unlocked:false, isNew:false, progress:[null,null],  reward:"Masters badge" },

  // -- DESTINY 2 ----------------------------
  { id:20, cat:"Destiny 2",    name:"Into the Light",  desc:"Link your Destiny 2 / Bungie account",               emoji:"🌌", rarity:"Bronze",    unlocked:true,  isNew:false, progress:null,       reward:"Ghost badge" },
  { id:21, cat:"Destiny 2",    name:"Flawless",        desc:"Complete a Flawless Trials run",                     emoji:"🌟", rarity:"Platinum",  unlocked:true,  isNew:false, progress:null,       reward:"Flawless title + solar glow" },
  { id:22, cat:"Destiny 2",    name:"Raid Ready",      desc:"Complete your first raid",                           emoji:"🔫", rarity:"Silver",    unlocked:true,  isNew:false, progress:null,       reward:"Raid badge" },
  { id:23, cat:"Destiny 2",    name:"Guardian Games",  desc:"Reach 1,000 hours in Destiny 2",                    emoji:"⏱",  rarity:"Gold",      unlocked:false, isNew:false, progress:[820,1000],  reward:"Guardian badge" },

  // -- ELDEN RING ---------------------------
  { id:24, cat:"Elden Ring",   name:"Tarnished",       desc:"Link your Elden Ring account",                       emoji:"🗡️", rarity:"Bronze",    unlocked:true,  isNew:false, progress:null,       reward:"Tarnished badge" },
  { id:25, cat:"Elden Ring",   name:"Elden Lord",      desc:"Complete Elden Ring (any ending)",                   emoji:"safety", rarity:"Legendary", unlocked:true,  isNew:true,  progress:null,       reward:"Elden Lord title + gold erdtree glow + crown frame" },
  { id:26, cat:"Elden Ring",   name:"Maidenless",      desc:"Die 100 times",                                      emoji:"💀", rarity:"Bronze",    unlocked:true,  isNew:false, progress:null,       reward:"Skull badge (wear it with pride)" },
  { id:27, cat:"Elden Ring",   name:"No Hit",          desc:"Defeat any Elden Ring boss without taking a hit",    emoji:"🌸", rarity:"Gold",      unlocked:false, isNew:false, progress:[null,null],  reward:"Malenia badge" },
  { id:28, cat:"Elden Ring",   name:"Soulsborne Vet",  desc:"Complete both Elden Ring and Dark Souls III",        emoji:"🏛️", rarity:"Platinum",  unlocked:false, isNew:false, progress:[null,null],  reward:"FromSoftware veteran badge" },
];

// ---------------------------------------------
//  UNLOCK TOAST COMPONENT
// ---------------------------------------------
function UnlockToast({ achievement, onClose }) {
  const [out, setOut] = useState(false);
  const rarity = ACH_RARITY[achievement.rarity] || ACH_RARITY.Bronze;

  useEffect(() => {
    const t = setTimeout(() => { setOut(true); setTimeout(onClose, 500); }, 5500);
    return () => clearTimeout(t);
  }, [onClose]);

  const dismiss = () => { setOut(true); setTimeout(onClose, 500); };

  // Generate random spark positions
  const sparks = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    const dist  = 80 + Math.random() * 80;
    return {
      tx: `${Math.cos(angle) * dist}px`,
      ty: `${Math.sin(angle) * dist}px`,
      color: i % 3 === 0 ? rarity.color : i % 3 === 1 ? T.gold : T.accent,
      dur: `${0.6 + Math.random() * 0.6}s`,
      delay: `${Math.random() * 0.3}s`,
    };
  });

  return (
    <div className={`unlock-overlay${out ? " out" : ""}`} onClick={dismiss}>
      <div className="unlock-card">
        {/* sparks */}
        {sparks.map((s, i) => (
          <div key={i} className="unlock-spark" style={{
            background: s.color,
            top: "50%", left: "50%", marginTop: -3, marginLeft: -3,
            "--tx": s.tx, "--ty": s.ty, "--dur": s.dur, "--delay": s.delay,
          }} />
        ))}

        {/* main ring */}
        <div className="unlock-ring">
          <div className="unlock-ring-glow" style={{
            background: `radial-gradient(circle, ${rarity.color}40 0%, transparent 70%)`,
          }} />
          <svg className="unlock-ring-svg" viewBox="0 0 224 224">
            <circle cx="112" cy="112" r="104" fill="none"
              stroke={rarity.color} strokeWidth="2"
              strokeDasharray="18 7" strokeLinecap="round" opacity=".9"/>
            <circle cx="112" cy="112" r="94" fill="none"
              stroke={rarity.color} strokeWidth="1"
              strokeDasharray="5 12" strokeLinecap="round" opacity=".4"/>
          </svg>
          <div className="unlock-emoji-wrap" style={{
            background: `radial-gradient(circle, ${rarity.color}25 0%, ${T.deep} 70%)`,
            border: `2px solid ${rarity.color}55`,
            boxShadow: `0 0 40px ${rarity.color}50, inset 0 0 20px ${rarity.color}15`,
          }}>
            {achievement.emoji}
          </div>
        </div>

        {/* text */}
        <div className="unlock-label" style={{ color: rarity.color }}>
          ✦ Achievement Unlocked ✦
        </div>
        <div className="unlock-title" style={{
          background: `linear-gradient(135deg, ${T.text}, ${rarity.color})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          {achievement.name}
        </div>
        <div className="unlock-desc" style={{ color: T.textMid }}>
          {achievement.desc}
        </div>

        {/* reward chips */}
        <div className="unlock-reward-row">
          <div className="unlock-reward-chip" style={{
            background: rarity.color + "18", borderColor: rarity.color + "55", color: rarity.color,
          }}>
            <Icon name="ranks" size={14}/> {achievement.rarity}
          </div>
          <div className="unlock-reward-chip" style={{
            background: T.goldLo, borderColor: T.gold + "55", color: T.gold,
          }}>
            <span style={{ fontSize:14, display:"flex",alignItems:"center",justifyContent:"center" }}><Icon name="dev" size={14}/></span> +{ACH_RARITY[achievement.rarity]?.pts || 50} AP
          </div>
          {achievement.reward && (
            <div className="unlock-reward-chip" style={{
              background: T.accentLo, borderColor: T.accent + "44", color: T.accent,
            }}>
              <Icon name="shop" size={14}/> {achievement.reward.split("+")[0].trim()}
            </div>
          )}
        </div>

        <div className="unlock-cta" style={{ color: T.textDim }}>
          Tap anywhere to continue
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------
//  PROGRESS TOAST (small, incremental)
// ---------------------------------------------
function ProgressToast({ data, onClose }) {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => { setOut(true); setTimeout(onClose, 380); }, 4000);
    return () => clearTimeout(t);
  }, [onClose]);
  const pct = data.progress ? Math.round((data.progress[0] / data.progress[1]) * 100) : 0;
  const rarity = ACH_RARITY[data.rarity] || ACH_RARITY.Bronze;
  return (
    <div className={`progress-toast${out ? " out" : ""}`}>
      <div className="pt-header">
        <div className="pt-emoji">{data.emoji}</div>
        <div>
          <div className="pt-title">{data.name}</div>
          <div className="pt-sub">{data.progress[0].toLocaleString()} / {data.progress[1].toLocaleString()}  -  {pct}% complete</div>
        </div>
      </div>
      <div className="pt-bar-track">
        <div className="pt-bar-fill" style={{ width: `${pct}%`, background: rarity.color }} />
      </div>
      <div className="pt-dismiss" onClick={() => { setOut(true); setTimeout(onClose, 380); }}>
        Dismiss ✕
      </div>
    </div>
  );
}

// ---------------------------------------------
//  ACHIEVEMENTS TAB COMPONENT
// ---------------------------------------------
function AchievementsTab({ onUnlock, onProgress }) {
  const [achFilter, setAchFilter] = useState("All");

  const CATS = ["All", "Platform", "Apex Legends", "Destiny 2", "Elden Ring"];
  const unlocked = ACHIEVEMENTS.filter(a => a.unlocked);
  const totalPts = unlocked.reduce((s, a) => s + (ACH_RARITY[a.rarity]?.pts || 50), 0);

  const filtered = achFilter === "All"
    ? ACHIEVEMENTS
    : ACHIEVEMENTS.filter(a => a.cat === achFilter);

  const showcased = unlocked.slice(0, 5); // recently unlocked

  return (
    <div className="ach-page">

      {/* hero banner */}
      <div className="ach-banner">
        <div className="ach-banner-glow" />
        <div>
          <div className="ach-pts-big">{totalPts.toLocaleString()}</div>
          <div className="ach-pts-label">Achievement Points</div>
        </div>
        <div className="ach-progress-col">
          <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:T.textDim,marginBottom:6}}>
            <span style={{fontWeight:600,color:T.textMid}}>{unlocked.length} / {ACHIEVEMENTS.length} unlocked</span>
            <span style={{fontFamily:"'JetBrains Mono',monospace",color:T.gold}}>{Math.round(unlocked.length/ACHIEVEMENTS.length*100)}%</span>
          </div>
          <div className="xp-bar-large">
            <div className="xp-bar-large-fill" style={{width:`${unlocked.length/ACHIEVEMENTS.length*100}%`,background:`linear-gradient(90deg,${T.gold},${T.accent})`}}/>
          </div>
          <div style={{fontSize:11,color:T.textDim,marginTop:6}}>
            {ACHIEVEMENTS.length - unlocked.length} achievements remaining · {(ACHIEVEMENTS.reduce((s,a)=>s+(ACH_RARITY[a.rarity]?.pts||50),0)-totalPts).toLocaleString()} pts available
          </div>
        </div>
        {/* demo buttons */}
        <div style={{display:"flex",flexDirection:"column",gap:7,flexShrink:0,position:"relative",zIndex:1}}>
          <button className="btn btn-primary btn-sm"
            onClick={() => onUnlock && onUnlock(ACHIEVEMENTS.find(a=>a.id===25))}>
            Simulate Unlock
          </button>
          <button className="btn btn-ghost btn-sm"
            onClick={() => onProgress && onProgress(ACHIEVEMENTS.find(a=>a.id===4))}>
            <Icon name="dev" size={14}/> Progress Update
          </button>
        </div>
      </div>

      {/* recently unlocked showcase */}
      <div style={{marginBottom:10,fontSize:11,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",color:T.textDim}}>
        ✦ Recently Unlocked
      </div>
      <div className="ach-showcase">
        {showcased.map(a => {
          const rarity = ACH_RARITY[a.rarity] || ACH_RARITY.Bronze;
          return (
            <div key={a.id} className="ach-showcase-card"
              style={{"--ach-color": rarity.color}}
              onClick={() => onUnlock && onUnlock(a)}>
              <div style={{fontSize:28}}>{a.emoji}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:12,fontWeight:700,marginBottom:2}}>{a.name}</div>
                <div style={{fontSize:10,color:T.textDim,lineHeight:1.4,marginBottom:4}}>{a.desc}</div>
                <div style={{fontSize:10,fontWeight:700,color:rarity.color,textTransform:"uppercase",letterSpacing:".5px"}}>
                  {a.rarity} · +{rarity.pts} pts
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* category filter */}
      <div className="ach-cat-filter">
        {CATS.map(c => (
          <div key={c} className={`ach-cat-pill${achFilter===c?" active":""}`} onClick={() => setAchFilter(c)}>
            {c}
          </div>
        ))}
      </div>

      {/* achievement grid */}
      <div className="ach-grid">
        {filtered.map(a => {
          const rarity = ACH_RARITY[a.rarity] || ACH_RARITY.Bronze;
          return (
            <div key={a.id}
              className={`ach2${a.unlocked ? " unlocked" : " locked"}`}
              style={{"--ach-color": rarity.color}}
              onClick={() => a.unlocked && onUnlock && onUnlock(a)}>
              <div className="ach2-glow" />
              {a.isNew && <div className="ach2-new-badge">NEW</div>}
              {!a.unlocked && <div className="ach2-lock"><Icon name="lock" size={14}/></div>}
              <div className="ach2-emoji">{a.emoji}</div>
              <div className="ach2-name">{a.name}</div>
              <div className="ach2-desc">{a.desc}</div>
              <div className="ach2-pts" style={{color: a.unlocked ? rarity.color : T.textDim}}>
                {a.unlocked ? `+${rarity.pts} pts` : `${rarity.pts} pts`}
              </div>
              <div className="ach2-rarity" style={{color: rarity.color}}>{a.rarity}</div>
              {/* progress bar for in-progress achievements */}
              {!a.unlocked && a.progress && a.progress[0] !== null && (
                <div className="ach2-progress-mini">
                  <div className="ach2-prog-track">
                    <div className="ach2-prog-fill"
                      style={{width:`${(a.progress[0]/a.progress[1])*100}%`,background:rarity.color}}/>
                  </div>
                  <div className="ach2-prog-label">{a.progress[0].toLocaleString()} / {a.progress[1].toLocaleString()}</div>
                </div>
              )}
              {/* reward hint */}
              {a.reward && a.unlocked && (
                <div style={{fontSize:9,color:T.textDim,marginTop:5,fontStyle:"italic",lineHeight:1.4,position:"relative",zIndex:1}}>
                  <Icon name="shop" size={13}/> {a.reward.split("+")[0].trim()}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------
//  PROFILE PAGE
// ---------------------------------------------
function ProfilePage({ onNavigate, onOpenConnect, onGoLive, isLive, onUnlock, onProgress, feedItems: allFeedItems = [] }) {
  const [profilePostFilter, setProfilePostFilter] = useState("all");
  const [profileTab, setProfileTab] = useState("Overview");
  const [customiseTab,  setCustomiseTab]  = useState("Edit Profile");
  const [postFilter, setPostFilter] = useState("all");
  const [builderTab, setBuilderTab]  = useState("Frames");
  const [invFilter,  setInvFilter]   = useState("All");

  // --- saved banner/photo (what actually shows on the profile) ---
  const [savedBannerImg,     setSavedBannerImg]     = useState(null);
  const [savedBannerPreset,  setSavedBannerPreset]  = useState(0);
  const [savedBannerPattern, setSavedBannerPattern] = useState(null);
  const [savedPhotoImg,      setSavedPhotoImg]      = useState(null);

  // --- draft state (live in customise tab, discarded on cancel) ---
  const [draftBannerImg,     setDraftBannerImg]     = useState(null);
  const [draftBannerPreset,  setDraftBannerPreset]  = useState(0);
  const [draftBannerPattern, setDraftBannerPattern] = useState(null);
  const [draftPhotoImg,      setDraftPhotoImg]      = useState(null);
  const [saveSuccess,        setSaveSuccess]        = useState(false);

  const bannerFileRef = useRef(null);
  const photoFileRef  = useRef(null);

  // open customise tab — copy saved → draft
  const openCustomise = () => {
    setDraftBannerImg(savedBannerImg);
    setDraftBannerPreset(savedBannerPreset);
    setDraftBannerPattern(savedBannerPattern);
    setDraftPhotoImg(savedPhotoImg);
    setSaveSuccess(false);
    setProfileTab("Customise");
  };

  // save draft → saved
  const saveCustomise = () => {
    setSavedBannerImg(draftBannerImg);
    setSavedBannerPreset(draftBannerPreset);
    setSavedBannerPattern(draftBannerPattern);
    setSavedPhotoImg(draftPhotoImg);
    setSaveSuccess(true);
    setTimeout(() => { setSaveSuccess(false); setProfileTab("Overview"); }, 1200);
  };

  const cancelCustomise = () => setProfileTab("Overview");

  const BANNER_PRESETS = [
    "linear-gradient(135deg,#0d0a22,#1a0635,#0a1a3a)",
    "linear-gradient(135deg,#7c3aed,#c084fc,#5bc8ff)",
    "linear-gradient(135deg,#1a0608,#3d0a0f,#ff1744)",
    "linear-gradient(135deg,#0a1a0a,#0d3318,#00c896)",
    "linear-gradient(135deg,#1a1000,#3a2800,#ffcc00)",
    "linear-gradient(135deg,#050409,#120820,#1a0635)",
    "linear-gradient(135deg,#0a0a1a,#1a1a3a,#9d6eff)",
    "linear-gradient(135deg,#1a0010,#3d0025,#ff4d6a)",
    "linear-gradient(135deg,#0a0e1a,#0e1a2e,#00e5ff)",
    "linear-gradient(160deg,#0d0a22 0%,#7c3aed 50%,#00e5ff 100%)",
    "linear-gradient(160deg,#1a0608 0%,#ff1744 50%,#ff8c42 100%)",
    "linear-gradient(160deg,#050409 0%,#4c1d95 50%,#c084fc 100%)",
  ];

  const BANNER_PATTERNS = [
    { key:"dots",  label:"Dots",  css:(c)=>`radial-gradient(circle, ${c}33 1px, transparent 1px)`,                                                   size:"28px 28px" },
    { key:"grid",  label:"Grid",  css:(c)=>`linear-gradient(${c}18 1px,transparent 1px),linear-gradient(90deg,${c}18 1px,transparent 1px)`,            size:"30px 30px" },
    { key:"lines", label:"Lines", css:(c)=>`repeating-linear-gradient(45deg,${c}0f 0px,${c}0f 1px,transparent 1px,transparent 10px)`,                  size:"auto"      },
    { key:"waves", label:"Waves", css:(c)=>`repeating-linear-gradient(0deg,transparent,transparent 16px,${c}14 16px,${c}14 17px)`,                     size:"auto"      },
    { key:"cross", label:"Cross", css:(c)=>`linear-gradient(${c}12 1px,transparent 1px),linear-gradient(90deg,${c}12 1px,transparent 1px)`,            size:"16px 16px" },
    { key:"diag",  label:"Diag",  css:(c)=>`repeating-linear-gradient(-45deg,${c}0f 0px,${c}0f 1px,transparent 1px,transparent 8px)`,                  size:"auto"      },
  ];

  // XP / level data
  const LEVEL = 42;
  const XP_CURRENT = 7840;
  const XP_NEXT    = 10000;
  const XP_PCT     = Math.round((XP_CURRENT / XP_NEXT) * 100);

  // helpers to render banner style (used in both hero and customise preview)
  const getBannerStyle = (img, preset, pattern) => {
    if (img) {
      return {
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      };
    }
    return { background: BANNER_PRESETS[preset] };
  };

  const getPatternStyle = (pattern) => {
    if (!pattern) return null;
    const p = BANNER_PATTERNS.find(x => x.key === pattern);
    if (!p) return null;
    return { backgroundImage: p.css("rgba(255,255,255,.9)"), backgroundSize: p.size };
  };

  // equipped state
  const [equipped, setEquipped] = useState({
    frame:      "f2",
    badge:      "b2",
    background: "bg1",
    title:      "t3",
    banner:     "bn1",
  });

  const equip = (slot, id) => setEquipped(p => ({ ...p, [slot]: id }));

  const getItem = (slot, id) => AVATAR_ITEMS[slot + "s"]?.find(i => i.id === id)
    || AVATAR_ITEMS.frames.find(i => i.id === id)
    || AVATAR_ITEMS.badges.find(i => i.id === id)
    || AVATAR_ITEMS.backgrounds.find(i => i.id === id)
    || AVATAR_ITEMS.titles.find(i => i.id === id)
    || AVATAR_ITEMS.banners.find(i => i.id === id);

  const eqFrame  = AVATAR_ITEMS.frames.find(i => i.id === equipped.frame);
  const eqBadge  = AVATAR_ITEMS.badges.find(i => i.id === equipped.badge);
  const eqBg     = AVATAR_ITEMS.backgrounds.find(i => i.id === equipped.background);
  const eqTitle  = AVATAR_ITEMS.titles.find(i => i.id === equipped.title);
  const eqBanner = AVATAR_ITEMS.banners.find(i => i.id === equipped.banner);

  const PROFILE_TABS = ["Overview", "Communities", "Achievements", "Customise", "Connections"];

  // --- edit profile state ---
  const [editDisplayName, setEditDisplayName] = useState("URBN LGND");
  const [editGamertag,    setEditGamertag]    = useState("razerzephyr");
  const [editBio,         setEditBio]         = useState("Diamond III IGL · Destiny 2 raider · Elden Ring no-hitter. Streaming every week. Community first.");
  const [editLocation,    setEditLocation]    = useState("London, UK");
  const [editWebsite,     setEditWebsite]     = useState("razerzephyr.gg");
  const [editSaved,       setEditSaved]       = useState(false);
  const editPhotoRef = useRef(null);

  const handleEditSave = () => {
    setEditSaved(true);
    setTimeout(() => setEditSaved(false), 2000);
  };

  // avatar builder categories
  const BUILDER_TABS = ["Frames","Badges","Backgrounds","Titles","Banners"];
  const builderSlotMap = { Frames:"frames", Badges:"badges", Backgrounds:"backgrounds", Titles:"titles", Banners:"banners" };
  const builderEquipSlot = { Frames:"frame", Badges:"badge", Backgrounds:"background", Titles:"title", Banners:"banner" };

  const allOwned = Object.values(AVATAR_ITEMS).flat().filter(i => i.owned);
  const invFiltered = invFilter === "All" ? allOwned
    : invFilter === "Legendary" || invFilter === "Epic" || invFilter === "Rare" || invFilter === "Uncommon" || invFilter === "Common"
    ? allOwned.filter(i => i.rarity === invFilter)
    : allOwned.filter(i => i.source === invFilter);

  const totalAchPts = ACHIEVEMENTS.filter(a => a.unlocked).reduce((s, a) => s + a.pts, 0);

  return (
    <div className="profile-shell">
      <div className="profile-main">

        {/* -- HERO BANNER -- */}
        <div className="ph2-hero">
          <div className="ph2-banner" style={getBannerStyle(savedBannerImg, savedBannerPreset, savedBannerPattern)}>
            {/* pattern overlay on top of gradient */}
            {!savedBannerImg && savedBannerPattern && (
              <div style={{position:"absolute",inset:0,...getPatternStyle(savedBannerPattern)}}/>
            )}
            {/* ambient glow */}
            {!savedBannerImg && (
              <div style={{position:"absolute",inset:0,
                background:"radial-gradient(ellipse 40% 80% at 20% 50%, rgba(255,255,255,.05) 0%,transparent 60%)"}}/>
            )}
          </div>
          <div className="ph2-banner-overlay" />

          <div className="ph2-hero-actions">
            <button className="btn btn-ghost btn-sm"
              style={{backdropFilter:"blur(8px)",background:"rgba(0,0,0,.5)"}}
              onClick={openCustomise}><Icon name="customise" size={14}/> Customise</button>
            <button className="btn btn-ghost btn-sm"
              style={{backdropFilter:"blur(8px)",background:"rgba(0,0,0,.5)"}}
              onClick={onOpenConnect}><Icon name="share" size={14}/> Connections</button>
            <button className={`go-live-btn btn-sm${isLive?" is-live":""}`}
              style={{backdropFilter:"blur(8px)"}} onClick={onGoLive}>
              <div className="go-live-dot"/>
              {isLive ? "You're Live" : "Go Live"}
            </button>
          </div>

          <div className="ph2-hero-bottom">
            {/* profile photo with upload */}
            <div className="ph2-avatar-ring">
              <svg className="ph2-avatar-frame" viewBox="0 0 116 116" style={{width:106,height:106,position:"absolute",inset:-5}}>
                <circle cx="53" cy="53" r="50" fill="none" stroke={RARITY_COLORS[eqFrame?.rarity]||T.accent}
                  strokeWidth="2.5" strokeDasharray="12 6" strokeLinecap="round" opacity=".8"/>
              </svg>
              <div className="ph2-avatar-img" style={{
                background: savedPhotoImg ? "transparent" : (eqBg?.gradient || "linear-gradient(135deg,#9d6eff,#00e5ff)"),
                boxShadow:`0 0 0 3px ${T.bg}, 0 0 0 5px ${RARITY_COLORS[eqFrame?.rarity]||T.accent}88, 0 8px 32px ${T.accent}30`,
                overflow:"hidden",
              }}>
                {savedPhotoImg
                  ? <img src={savedPhotoImg} alt="avatar" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                  : <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,fontWeight:900,fontFamily:"'Syne',sans-serif",color:"rgba(255,255,255,.9)",textShadow:"0 2px 12px rgba(0,0,0,.5)"}}>{GAMERTAG.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase()}</div>}
              </div>
              <div className="ph2-avatar-badge">{eqBadge?.emoji || "◎"}</div>
              <div className="ph2-avatar-level">LVL {LEVEL}</div>
            </div>

            <div className="ph2-hero-info">
              <div className="ph2-name">
                URBN LGND
                <span style={{fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:99,
                  background:T.accentLo,color:T.accent,border:`1px solid ${T.accent}44`}}>✦ Creator</span>
              </div>
              <div className="ph2-handle">
                <span>@razerzephyr</span>
                <span>.</span>
                <span style={{fontSize:11,fontWeight:700,padding:"2px 9px",borderRadius:99,
                  color:eqTitle?.color||T.accent,border:`1px solid ${eqTitle?.color||T.accent}55`,
                  background:(eqTitle?.color||T.accent)+"15"}}>
                  {eqTitle?.emoji} {eqTitle?.name || "The Zephyr"}
                </span>
                <span>. Member since 2024</span>
              </div>
              {/* XP bar */}
              <div className="xp-bar-wrap">
                <div className="xp-bar-labels">
                  <span className="xp-bar-level">LVL {LEVEL}</span>
                  <span className="xp-bar-next">{XP_CURRENT.toLocaleString()} / {XP_NEXT.toLocaleString()} XP</span>
                </div>
                <div className="xp-bar-track">
                  <div className="xp-bar-fill" style={{width:`${XP_PCT}%`}}/>
                </div>
                <div className="xp-bar-sub">{XP_NEXT - XP_CURRENT} XP to Level {LEVEL + 1}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="ph2-playing-row">
          {[{game:"Apex Legends",rank:"Predator #381",color:"#f87171",emoji:"🎮"}].map(g=>(
            <div key={g.game} className="ph2-playing-pill" style={{background:`${g.color}12`,border:`1px solid ${g.color}35`}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:"#00f5a0",flexShrink:0,boxShadow:"0 0 0 3px rgba(0,245,160,.2)",animation:"blink 2s ease-in-out infinite"}}/>
              <span style={{color:"rgba(255,255,255,.35)",fontWeight:500,fontSize:11}}>Now playing</span>
              <span style={{color:g.color,fontWeight:700}}>{g.emoji} {g.game}</span>
              <span style={{color:"rgba(255,255,255,.2)",fontSize:10,margin:"0 2px"}}>·</span>
              <span style={{color:"rgba(255,255,255,.5)",fontWeight:700,fontSize:11,fontFamily:"'JetBrains Mono',monospace"}}>{g.rank}</span>
            </div>
          ))}
        </div>
        {/* -- PROFILE TABS -- */}
        <div className="ph2-tabs">
          {PROFILE_TABS.map(t => (
            <div key={t} className={`ph2-tab${profileTab===t?" active":""}`} onClick={() => setProfileTab(t)}>{t}</div>
          ))}
        </div>

        {/* -- CUSTOMISE TAB -- */}

        {/* -- OVERVIEW TAB -- */}
        {profileTab === "Overview" && (
          <div className="ph2-body">
            {/* stats */}
            <div className="ph2-stats-row">
              {[["1.2K","Clips"],["48.3K","Followers"],["312","Following"],["112K","Arden Pts"]].map(([n,l]) => (
                <div key={l} className="ph2-stat">
                  <div className="ph2-stat-num">{n}</div>
                  <div className="ph2-stat-lbl">{l}</div>
                </div>
              ))}
            </div>

            {/* bio */}
            <div className="ph2-section">
              <div className="ph2-section-hd">Bio</div>
              <div style={{fontSize:13.5,color:T.textMid,lineHeight:1.7}}>
                Competitive FPS & ARPG player. Apex Predator S21-S23. Content creator, clip poster, and occasional lore nerd 📖 Always down for ranked or theorycraft sessions. Based in the UK 🇬🇧
              </div>
            </div>


            {/* MY POSTS */}
            {(()=>{
              const myPosts=allFeedItems.filter(i=>(i.user||i.author)===GAMERTAG);
              const myMedia=myPosts.filter(i=>i.postType==="media");
              const myDisc=myPosts.filter(i=>i.postType==="discussion");
              const pf = profilePostFilter;
              const setPf = setProfilePostFilter;
              const filtered=pf==="clips"?myMedia:pf==="discuss"?myDisc:myPosts;
              return(
                <div className="ph2-section" style={{marginBottom:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
                    <div className="ph2-section-hd" style={{marginBottom:0,flexShrink:0}}>Posts</div>
                    <div style={{display:"flex",gap:6}}>
                      {[{id:"all",label:"All",n:myPosts.length},{id:"clips",label:"Clips",n:myMedia.length},{id:"discuss",label:"Discuss",n:myDisc.length}].map(f=>(
                        <div key={f.id} onClick={()=>setPf(f.id)} style={{padding:"3px 11px",borderRadius:99,cursor:"pointer",fontSize:10,fontWeight:700,textTransform:"uppercase",background:pf===f.id?T.accentLo:"rgba(255,255,255,.04)",color:pf===f.id?T.accent:T.textDim,border:`1px solid ${pf===f.id?T.accent+"44":"rgba(255,255,255,.07)"}`}}>
                          {f.label} <span style={{opacity:.6}}>{f.n}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {filtered.length===0?(<div style={{textAlign:"center",padding:"40px 0",color:T.textDim,background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.05)",borderRadius:14}}><div style={{fontSize:32,marginBottom:10,opacity:.3}}>📭</div>No posts yet</div>
                  ):filtered.map(item=>(<div key={item.id}><FeedCard item={item} onReport={()=>{}} onHashtag={()=>{}} onDelete={()=>{}} onEdit={()=>{}}/></div>))}
                </div>
              );
            })()}
            
            {/* equipped avatar items */}
            <div className="ph2-section">
              <div className="ph2-section-hd">
                Equipped Items
                <span className="hd-action" onClick={() => setProfileTab("Avatar Builder")}>Customize →</span>
              </div>
              <div className="equipped-strip">
                {[
                  { slot:"frame",      label:"Frame",      item:eqFrame  },
                  { slot:"badge",      label:"Badge",      item:eqBadge  },
                  { slot:"background", label:"Background", item:eqBg     },
                  { slot:"title",      label:"Title",      item:eqTitle  },
                  { slot:"banner",     label:"Banner",     item:eqBanner },
                ].map(({ slot, label, item }) => (
                  <div key={slot} className={`equipped-slot${item?"":"empty"}`}
                    onClick={() => setProfileTab("Avatar Builder")}>
                    {item && <div className="es-equipped-dot" />}
                    <div className="es-emoji">{item?.emoji || "＋"}</div>
                    <div className="es-label">{item?.name || label}</div>
                    {item && <div className="es-rarity" style={{color:RARITY_COLORS[item.rarity]||T.textDim}}>{item.rarity}</div>}
                  </div>
                ))}
              </div>
            </div>

            {/* XP bar */}
            <div className="ph2-section">
              <div className="ph2-section-hd">Level Progress</div>
              <div className="xp-card">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                  <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:18,color:T.gold}}>Level 42</div>
                  <div style={{fontSize:12,color:T.textDim,fontFamily:"'JetBrains Mono',monospace"}}>34,200 / 50,000 XP</div>
                </div>
                <div className="xp-bar-large"><div className="xp-bar-large-fill" style={{width:"68%"}} /></div>
                <div style={{fontSize:11,color:T.textDim}}>15,800 XP to Level 43 . Earn XP by posting clips, commenting, and participating in communities</div>
              </div>
            </div>

            {/* platforms */}
            <div className="ph2-section">
              <div className="ph2-section-hd">
                Platforms & Socials
                <span className="hd-action" onClick={onOpenConnect}>Manage →</span>
              </div>
              <div className="platform-grid">
                {PLATFORMS.map(p => (
                  <div key={p.id} className={`platform-chip${p.linked?" linked":""}`}
                    style={{"--chip-color":p.color}} onClick={onOpenConnect}>
                    <div className="platform-icon">{p.icon}</div>
                    <div className="platform-info">
                      <div className="platform-name">{p.name}</div>
                      <div className="platform-handle">{p.linked?p.handle:"Not connected"}</div>
                    </div>
                    <div className={`platform-status ${p.linked?"connected":"add"}`}>{p.linked?"✓":"+"}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* socials */}
            <div className="ph2-section">
              <div className="ph2-section-hd">Social Links</div>
              <div className="social-grid">
                {SOCIALS.map(s => (
                  <div key={s.id} className={`social-chip${s.linked?" linked":""}`}
                    style={{"--sc":s.color}} onClick={onOpenConnect}>
                    <span>{s.icon}</span><span>{s.linked?s.handle:s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* -- AVATAR BUILDER TAB -- */}

        {/* -- INVENTORY TAB -- */}

        {/* -- ACHIEVEMENTS TAB -- */}
        {profileTab === "Customise" && (
          <div className="ph2-body" style={{paddingTop:0}}>

            {/* ── CUSTOMISE SUB-TABS ── */}
            <div style={{display:"flex",borderBottom:`1px solid ${T.border}`,marginBottom:24,position:"sticky",top:0,background:T.bg,zIndex:2}}>
              {["Edit Profile","Avatar","Inventory"].map(st=>(
                <div key={st} onClick={()=>setCustomiseTab(st)}
                  style={{padding:"12px 20px",fontSize:11,fontWeight:700,cursor:"pointer",
                    color:customiseTab===st?"var(--a)":T.textDim,
                    borderBottom:`2px solid ${customiseTab===st?"var(--a)":"transparent"}`,
                    textTransform:"uppercase",letterSpacing:".5px",fontFamily:"'JetBrains Mono',monospace",
                    transition:"all .13s",whiteSpace:"nowrap"}}>
                  {st}
                </div>
              ))}
            </div>

            {customiseTab === "Edit Profile" && (
              <div className="edit-profile-wrap">

            {/* Avatar change */}
            <div className="edit-profile-avatar-row">
              <div className="edit-profile-av">
                {savedPhotoImg
                  ? <img src={savedPhotoImg} alt="avatar"/>
                  : editDisplayName.slice(0,2).toUpperCase()}
              </div>
              <div>
                <button className="btn btn-ghost btn-sm" onClick={() => editPhotoRef.current?.click()}>
                  <Icon name="camera" size={14}/> Change photo
                </button>
                <input ref={editPhotoRef} type="file" accept="image/*" style={{display:"none"}}
                  onChange={e => {
                    const f = e.target.files?.[0];
                    if (f) setSavedPhotoImg(URL.createObjectURL(f));
                  }}/>
                <div style={{fontSize:11,color:T.textDim,marginTop:5}}>JPG, PNG or WebP · Max 5MB</div>
              </div>
            </div>

            {/* Display name */}
            <div className="edit-field">
              <label>Display name</label>
              <input className="settings-input" maxLength={32}
                value={editDisplayName} onChange={e => setEditDisplayName(e.target.value)}
                placeholder="How you appear to others"/>
              <div className="edit-char-count">{editDisplayName.length}/32</div>
            </div>

            {/* Gamertag / handle */}
            <div className="edit-field">
              <label>Gamertag <span style={{color:T.textDim,fontWeight:400}}>@handle</span></label>
              <div style={{display:"flex",alignItems:"center",gap:0,background:T.surface,border:`1px solid ${T.border}`,borderRadius:10,overflow:"hidden",transition:"border-color .13s"}}
                onFocusCapture={e => e.currentTarget.style.borderColor = T.accent+"60"}
                onBlurCapture={e  => e.currentTarget.style.borderColor = T.border}>
                <span style={{padding:"10px 12px",color:T.textDim,fontSize:13,borderRight:`1px solid ${T.border}`,userSelect:"none"}}>@</span>
                <input style={{flex:1,background:"none",border:"none",outline:"none",padding:"10px 13px",color:T.text,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif"}}
                  maxLength={24} value={editGamertag}
                  onChange={e => setEditGamertag(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g,""))}
                  placeholder="yourgamertag"/>
              </div>
              <div className="edit-field-hint">Lowercase letters, numbers and underscores only · arden.gg/@{editGamertag || "you"}</div>
            </div>

            {/* Bio */}
            <div className="edit-field">
              <label>Bio</label>
              <textarea className="settings-input" rows={3} maxLength={160}
                style={{resize:"none"}} value={editBio}
                onChange={e => setEditBio(e.target.value)}
                placeholder="Tell the community who you are"/>
              <div className="edit-char-count">{editBio.length}/160</div>
            </div>

            {/* Location */}
            <div className="edit-field">
              <label>Location <span style={{color:T.textDim,fontWeight:400}}>optional</span></label>
              <input className="settings-input" maxLength={50}
                value={editLocation} onChange={e => setEditLocation(e.target.value)}
                placeholder="City, Country"/>
            </div>

            {/* Website */}
            <div className="edit-field">
              <label>Website <span style={{color:T.textDim,fontWeight:400}}>optional</span></label>
              <input className="settings-input" maxLength={80}
                value={editWebsite} onChange={e => setEditWebsite(e.target.value)}
                placeholder="yoursite.gg"/>
            </div>

            {/* Save */}
            <div style={{display:"flex",alignItems:"center",gap:12,marginTop:8}}>
              <button className="settings-save-btn" onClick={handleEditSave}
                disabled={!editDisplayName.trim() || !editGamertag.trim()}>
                {editSaved ? "✓ Saved!" : "Save changes"}
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => setProfileTab("Overview")}>
                Cancel
              </button>
            </div>
          </div>
            )}

            {customiseTab === "Avatar" && (
              <div className="avatar-builder">
            {/* live preview */}
            <div className="avb-preview">
              <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:T.textDim,marginBottom:16}}>Live Preview</div>

              <div className="avb-canvas" style={{background:eqBg?.gradient||"linear-gradient(135deg,#9d6eff,#00e5ff)"}}>
                <svg className="avb-canvas-ring" viewBox="0 0 216 216" style={{position:"absolute",inset:-8,width:216,height:216,animation:"frameSpin 10s linear infinite"}}>
                  <circle cx="108" cy="108" r="100" fill="none"
                    stroke={RARITY_COLORS[eqFrame?.rarity]||T.accent} strokeWidth="3"
                    strokeDasharray={eqFrame?.id==="f1"?"20 8":eqFrame?.id==="f2"?"8 4":eqFrame?.id==="f3"?"4 4":"16 4"}
                    strokeLinecap="round" opacity=".9"/>
                </svg>
                <span style={{position:"relative",zIndex:1,fontSize:72,userSelect:"none"}}>RZ</span>
                <div className="avb-canvas-badge">{eqBadge?.emoji||"🎯"}</div>
                {eqTitle && (
                  <div className="avb-canvas-title" style={{
                    color:eqTitle.color, borderColor:eqTitle.color+"55",
                    background:eqTitle.color+"15", bottom:-20,
                  }}>{eqTitle.emoji} {eqTitle.name}</div>
                )}
              </div>

              <div className="avb-name" style={{marginTop:30}}>URBN LGND</div>
              <div className="avb-handle">@razerzephyr</div>

              {/* slot quick-select */}
              <div className="avb-slots">
                {[
                  { key:"frame",      label:"Frame",  item:eqFrame  },
                  { key:"badge",      label:"Badge",  item:eqBadge  },
                  { key:"background", label:"BG",     item:eqBg     },
                  { key:"title",      label:"Title",  item:eqTitle  },
                  { key:"banner",     label:"Banner", item:eqBanner },
                  { key:"add",        label:"More",   item:null     },
                ].map(({key,label,item}) => (
                  <div key={key} className={`avb-slot${builderEquipSlot[BUILDER_TABS.find(t=>t.toLowerCase().startsWith(key.slice(0,3)))]===key?"active":""}`}
                    onClick={() => {
                      const tabMap = {frame:"Frames",badge:"Badges",background:"Backgrounds",title:"Titles",banner:"Banners"};
                      if(tabMap[key]) setBuilderTab(tabMap[key]);
                    }}>
                    <div className="avb-slot-emoji">{item?.emoji||"＋"}</div>
                    <div className="avb-slot-label">{label}</div>
                  </div>
                ))}
              </div>

              <div style={{marginTop:16,width:"100%"}}>
                <div style={{fontSize:11,color:T.textDim,textAlign:"center",marginBottom:10}}>
                  <Icon name="coin" size={16}/> <span style={{color:T.gold,fontWeight:700,fontFamily:"'JetBrains Mono',monospace"}}>2,450 AC</span> available
                </div>
                <button className="btn btn-primary" style={{width:"100%",justifyContent:"center",fontSize:12}}>
                  ✓ Save Loadout
                </button>
              </div>
            </div>

            {/* item panel */}
            <div className="avb-panel">
              <div className="avb-panel-tabs">
                {BUILDER_TABS.map(t => (
                  <div key={t} className={`avb-panel-tab${builderTab===t?" active":""}`} onClick={() => setBuilderTab(t)}>{t}</div>
                ))}
              </div>

              {BUILDER_TABS.map(tab => {
                if (builderTab !== tab) return null;
                const slot  = builderSlotMap[tab];
                const eqKey = builderEquipSlot[tab];
                const items = AVATAR_ITEMS[slot] || [];
                const owned = items.filter(i => i.owned);
                const shop  = items.filter(i => !i.owned);
                return (
                  <div key={tab}>
                    {owned.length > 0 && (
                      <div className="avb-category">
                        <div className="avb-cat-title">Owned · {owned.length} items</div>
                        <div className="avb-items-grid">
                          {owned.map(item => (
                            <div key={item.id} className={`avb-item${equipped[eqKey]===item.id?" equipped":""}`}
                              onClick={() => equip(eqKey, item.id)}>
                              {equipped[eqKey]===item.id && <div className="avb-equipped-check">✓</div>}
                              <div className="avb-item-rarity" style={{background:RARITY_COLORS[item.rarity]||T.textDim}} />
                              <div className="avb-item-emoji">{item.emoji}</div>
                              <div className="avb-item-name">{item.name}</div>
                              <div className="avb-item-source">{item.source}</div>
                              <div style={{fontSize:9,fontWeight:700,color:RARITY_COLORS[item.rarity]||T.textDim,textTransform:"uppercase",marginTop:2}}>
                                {item.rarity}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {shop.length > 0 && (
                      <div className="avb-category">
                        <div className="avb-cat-title">Available in Shop</div>
                        <div className="avb-items-grid">
                          {shop.map(item => (
                            <div key={item.id} className="avb-item locked">
                              <div className="avb-item-rarity" style={{background:RARITY_COLORS[item.rarity]||T.textDim}} />
                              <div className="avb-item-emoji">{item.emoji}</div>
                              <div className="avb-item-name">{item.name}</div>
                              <div className="avb-item-source">{item.source}</div>
                              <div className="avb-item-price"><Icon name="coin" size={16}/> {item.price} AC</div>
                              <div className="avb-lock-icon"><Icon name="shop" size={14}/></div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
            )}

            {customiseTab === "Inventory" && (
              <>
            <div className="inv-filter-row">
              {["All","Legendary","Epic","Rare","Uncommon","Destiny 2","Apex Legends","Elden Ring","Arden"].map(f => (
                <div key={f} className={`inv-chip${invFilter===f?" active":""}`} onClick={() => setInvFilter(f)}>{f}</div>
              ))}
            </div>
            <div className="inv-grid">
              {invFiltered.map(item => (
                <div key={item.id} className="avb-item" style={{minWidth:0}}>
                  <div className="avb-item-rarity" style={{background:RARITY_COLORS[item.rarity]||T.textDim}} />
                  <div className="avb-item-emoji">{item.emoji}</div>
                  <div className="avb-item-name">{item.name}</div>
                  <div className="avb-item-source">{item.source}</div>
                  <div style={{fontSize:9,fontWeight:700,color:RARITY_COLORS[item.rarity]||T.textDim,textTransform:"uppercase",marginTop:2}}>{item.rarity}</div>
                </div>
              ))}
              {invFiltered.length === 0 && (
                <div style={{gridColumn:"1/-1",textAlign:"center",padding:"40px 0",color:T.textDim,fontSize:13}}>
                  No items match this filter.
                </div>
              )}
            </div>
          </>
            )}

          </div>
        )}

        {profileTab === "Communities" && (
          <div className="ph2-body">
            <div className="ph2-section">
              <div className="ph2-section-hd">Joined Spaces</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:12}}>
                {COMMUNITIES.map(comm => (
                  <div key={comm.id} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:"16px",cursor:"pointer",transition:"all .14s"}}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=comm.color+"55";e.currentTarget.style.background=T.cardHover;}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.background=T.card;}}>
                    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
                      <div style={{width:40,height:40,borderRadius:10,background:comm.color+"20",border:`1px solid ${comm.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{comm.emoji}</div>
                      <div>
                        <div style={{fontWeight:700,fontSize:13}}>{comm.name}</div>
                        <div style={{fontSize:11,color:T.textDim,marginTop:1}}>{comm.members}</div>
                      </div>
                    </div>
                    <div style={{fontSize:11,color:T.textDim,lineHeight:1.5}}>{comm.desc?.slice(0,80)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {profileTab === "Achievements" && (
          <AchievementsTab onUnlock={onUnlock} onProgress={onProgress} />
        )}

        {/* -- CLIPS TAB -- */}

        {/* -- EDIT PROFILE TAB -- */}

        {/* -- CONNECTIONS TAB -- */}
        {profileTab === "Connections" && (
          <div className="ph2-body">
            <div className="ph2-section">
              <div className="ph2-section-hd">Gaming Platforms</div>
              <div className="platform-grid">
                {PLATFORMS.map(p => (
                  <div key={p.id} className={`platform-chip${p.linked?" linked":""}`}
                    style={{"--chip-color":p.color}} onClick={onOpenConnect}>
                    <div className="platform-icon">{p.icon}</div>
                    <div className="platform-info">
                      <div className="platform-name">{p.name}</div>
                      <div className="platform-handle">{p.linked?p.handle:"Not connected"}</div>
                    </div>
                    <div className={`platform-status ${p.linked?"connected":"add"}`}>{p.linked?"✓ Connected":"+ Connect"}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="ph2-section">
              <div className="ph2-section-hd">Social Media</div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {SOCIALS.map(s => (
                  <div key={s.id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",background:T.card,border:`1px solid ${T.border}`,borderRadius:11,cursor:"pointer",transition:"all .13s"}}
                    onClick={onOpenConnect}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=s.color+"55"}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border}}>
                    <span style={{fontSize:22}}>{s.icon}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:13,fontWeight:700}}>{s.name}</div>
                      <div style={{fontSize:11,color:s.linked?T.textMid:T.textDim}}>{s.linked?s.handle:"Not linked"}</div>
                    </div>
                    <button className="btn btn-sm" style={{
                      background:s.linked?T.greenLo:T.accentLo,
                      color:s.linked?T.green:T.accent,
                      border:`1px solid ${s.linked?T.green+"44":T.accent+"44"}`
                    }}>{s.linked?"✓ Linked":"+ Link"}</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* -- PROFILE ASIDE -- */}
      <div className="profile-aside">
        {/* avatar card */}
        <div className="pa-section">
          <div className="pa-title">Your Avatar</div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"12px 0 4px",gap:10}}>
            <div style={{
              width:80,height:80,borderRadius:"50%",
              background:eqBg?.gradient||"linear-gradient(135deg,#9d6eff,#00e5ff)",
              display:"flex",alignItems:"center",justifyContent:"center",
              fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:28,color:"#fff",
              border:`3px solid ${T.bg}`,
              boxShadow:`0 0 0 2px ${RARITY_COLORS[eqFrame?.rarity]||T.accent}88, 0 8px 24px ${T.accent}25`,
              position:"relative",
            }}>
              RZ
              <span style={{position:"absolute",bottom:-2,right:-2,fontSize:18}}>{eqBadge?.emoji||"🎯"}</span>
            </div>
            <div style={{textAlign:"center"}}>
              <div style={{fontWeight:700,fontSize:13}}>URBN LGND</div>
              <div style={{fontSize:11,color:eqTitle?.color||T.accent,fontWeight:600,marginTop:2}}>
                {eqTitle?.emoji} {eqTitle?.name||"The Zephyr"}
              </div>
            </div>
            <button className="btn btn-primary btn-sm" style={{width:"100%",justifyContent:"center"}}
              onClick={() => onNavigate("profile")}>
              <Icon name="customise" size={14}/> Customize Avatar
            </button>
          </div>
        </div>

        {/* guild coins */}
        <div className="pa-section">
          <div className="pa-title">Arden Coins</div>
          <div style={{background:T.card,border:`1px solid ${T.goldLo}`,borderRadius:11,padding:"12px 14px",marginBottom:10}}>
            <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:8}}>
              <span style={{fontSize:22}}><Icon name="coin" size={16}/></span>
              <div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:20,color:T.gold}}>2,450 AC</div>
                <div style={{fontSize:11,color:T.textDim}}>Arden Coins</div>
              </div>
            </div>
            <div className="mini-bar-track" style={{marginBottom:6}}>
              <div className="mini-bar-fill" style={{width:"49%",background:`linear-gradient(90deg,${T.gold},${T.orange})`}} />
            </div>
            <div style={{fontSize:11,color:T.textDim}}>Spend on avatar items . funds the platform</div>
          </div>
          <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}}>+ Add Arden Coins</button>
        </div>

        {/* recent achievements */}
        <div className="pa-section">
          <div className="pa-title">Recent Achievements</div>
          {ACHIEVEMENTS.filter(a=>a.unlocked).slice(0,4).map(a => (
            <div key={a.id} style={{display:"flex",alignItems:"center",gap:9,padding:"7px 0",borderBottom:`1px solid ${T.border}`}}>
              <span style={{fontSize:20}}>{a.emoji}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:700}}>{a.name}</div>
                <div style={{fontSize:10,color:T.textDim}}>{a.desc}</div>
              </div>
              <div style={{fontSize:11,fontWeight:700,color:T.gold,fontFamily:"'JetBrains Mono',monospace"}}>+{a.pts}</div>
            </div>
          ))}
          <div style={{marginTop:10}}>
            <button className="btn btn-ghost" style={{width:"100%",justifyContent:"center",fontSize:12}}
              onClick={() => setProfileTab("Achievements")}>
              View all achievements →
            </button>
          </div>
        </div>

        {/* activity */}
        <div className="pa-section">
          <div className="pa-title">This Week</div>
          {[
            {label:"Clips Posted",val:8,max:20,color:T.accent},
            {label:"Discussions",val:12,max:30,color:T.green},
            {label:"Comments",val:34,max:50,color:T.purple},
            {label:"AP Earned",val:3210,max:5000,color:T.gold,fmt:v=>v.toLocaleString()},
          ].map(b => (
            <div key={b.label} className="mini-bar-wrap">
              <div className="mini-bar-label">
                <span>{b.label}</span>
                <span style={{color:T.textMid,fontFamily:"'JetBrains Mono',monospace",fontSize:10}}>
                  {b.fmt?b.fmt(b.val):b.val}
                </span>
              </div>
              <div className="mini-bar-track">
                <div className="mini-bar-fill" style={{width:`${Math.min((b.val/b.max)*100,100)}%`,background:b.color}} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------
//  GO LIVE MODAL
// ---------------------------------------------
function GoLiveModal({ onClose, onGoLive }) {
  const [title, setTitle]   = useState("");
  const [game,  setGame]    = useState("");
  const [tags,  setTags]    = useState("");
  const [step,  setStep]    = useState(1); // 1=setup 2=countdown 3=live

  const GAME_OPTIONS = GAME_OPTIONS_LIST;

  const handleStart = () => {
    if (!title.trim() || !game) return;
    setStep(2);
    let n = 3;
    const t = setInterval(() => {
      n--;
      if (n <= 0) { clearInterval(t); setStep(3); }
    }, 900);
  };

  if (step === 3) {
    return (
      <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
        <div className="modal golive-modal">
          <div className="modal-header" style={{ borderBottom: `1px solid ${T.red}44` }}>
            <div className="modal-title" style={{ display:"flex", alignItems:"center", gap:9 }}>
              <div className="live-badge" style={{ fontSize:12 }}><div className="live-dot"/>YOU ARE LIVE</div>
              {title}
            </div>
            <button className="modal-close" onClick={() => { onGoLive({ title, game, tags }); onClose(); }}>✕</button>
          </div>
          <div className="modal-body">
            <div className="golive-preview" style={{ background:"linear-gradient(135deg,#1a0005,#0a0015)" }}>
              <div className="golive-preview-grid" />
              <div className="golive-live-chip"><div style={{width:6,height:6,borderRadius:"50%",background:"#fff"}}/>LIVE</div>
              <div style={{ position:"absolute", bottom:12, left:12, fontSize:12, color:"rgba(255,255,255,.7)", background:"rgba(0,0,0,.5)", padding:"4px 10px", borderRadius:6 }}>
                🎮 {game} · 0 viewers
              </div>
              <div style={{ opacity:.25 }}><Icon name="realm" size={48}/></div>
            </div>
            <div style={{ background:T.redLo, border:`1px solid ${T.red}44`, borderRadius:11, padding:"12px 14px", marginBottom:14 }}>
              <div style={{ fontSize:13, fontWeight:700, color:T.red, marginBottom:4 }}><Icon name="warning" size={12} color={T.red}/> Stream is live on your feed</div>
              <div style={{ fontSize:12, color:T.textMid }}>Your followers can see you're live. Your stream card has been posted to the Clips Feed.</div>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button className="btn btn-ghost" style={{ flex:1, justifyContent:"center" }}><Icon name="settings" size={14}/> Stream Settings</button>
              <button className="btn" style={{ flex:1, justifyContent:"center", background:T.red, color:"#fff" }} onClick={() => { onGoLive({ title, game, tags }); onClose(); }}>
                ✓ Continue to Stream
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="modal-overlay">
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:20, textAlign:"center" }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:13, letterSpacing:4, textTransform:"uppercase", color:T.red }}>
            Starting in
          </div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:96, color:T.red, lineHeight:1,
            textShadow:`0 0 80px ${T.red}80`, animation:"livePulse 0.9s ease-in-out infinite" }}>
            3
          </div>
          <div style={{ fontSize:14, color:T.textDim }}>Get ready  -  you're about to go live</div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal golive-modal">
        <div className="modal-header" style={{ borderBottom:`1px solid ${T.red}30` }}>
          <div className="modal-title" style={{ display:"flex", alignItems:"center", gap:8 }}>
            <Icon name="warning" size={16} color={T.red}/> Go Live on Arden
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="golive-preview">
            <div className="golive-preview-grid" />
            <div className="golive-camera-icon"><Icon name="camera" size={14}/></div>
            <div style={{ position:"absolute", bottom:10, left:10, fontSize:12, color:"rgba(255,255,255,.4)" }}>
              Camera preview will appear here
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Stream Title</label>
            <input className="form-input" placeholder="What are you playing today?" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Game</label>
            <select className="form-input" value={game} onChange={e => setGame(e.target.value)} style={{ appearance:"none", cursor:"pointer" }}>
              <option value="">Select a game</option>
              {GAME_OPTIONS_LIST.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Tags <span style={{ color:T.textDim, fontWeight:400 }}>(optional)</span></label>
            <input className="form-input" placeholder="ranked, competitive, chill..." value={tags} onChange={e => setTags(e.target.value)} />
            <div className="form-hint">Tags help viewers find your stream</div>
          </div>

          <div style={{ background:T.accentLo, border:`1px solid ${T.accent}30`, borderRadius:10, padding:"10px 13px", marginBottom:16, fontSize:12, color:T.textMid, lineHeight:1.6 }}>
            <Icon name="dev" size={14}/> Going live will post a card to your followers' feeds and appear in the Clips Feed so anyone can tune in.
          </div>
        </div>
        <div className="modal-footer" style={{ borderTop:`1px solid ${T.border}` }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="go-live-btn" disabled={!title.trim() || !game} onClick={handleStart}
            style={{ opacity:(!title.trim()||!game) ? 0.5 : 1 }}>
            <div className="go-live-dot" />
            Go Live
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------
//  Realm PAGE  (livestreaming coming soon)
// ---------------------------------------------
function RealmPage({ onGoLive }) {
  const [notified,  setNotified]  = useState(false);
  const [email,     setEmail]     = useState("");
  const [submitted, setSubmitted] = useState(false);

  const FEATURES = [
    { icon:"realm", title:"Go Live on Realm",      desc:"Hit one button. Your stream is live on your profile and posted to the Clips Feed  -  no third-party software needed.",  tag:"Core Feature",    color:T.red    },
    { icon:"customise", title:"Auto-Clip Capture",      desc:"Arden watches your stream and auto-generates highlight clips at peak moments. They post to your profile automatically.", tag:"Smart",          color:T.orange },
    { icon:"discuss", title:"Live Community Thread", desc:"The moment you go live, a live discussion thread spawns. Your community talks, votes, and reacts in real time.",           tag:"Community",       color:T.purple },
    { icon:"dev", title:"Dev Streams on Realm",            desc:"Verified developers can host live Q&As, patch reveals, and community events direct to their player base. No middlemen.",   tag:"Developers",      color:T.accent },
    { icon:"ranks", title:"Live Leaderboards",      desc:"Your stream's viewer count, peak concurrent, and clip views feed the leaderboards live during your session.",               tag:"Competitive",     color:T.gold   },
    { icon:"🛍️", title:"Stream Shop Drops",      desc:"Drop limited avatar items live during your stream. Viewers can buy exclusive items only available while you're broadcasting.", tag:"Economy",       color:T.green  },
  ];

  return (
    <div className="sigil-shell">
      {/* hero */}
      <div className="sigil-hero">
        <div className="sigil-hero-vignette" />
        <div className="sigil-hero-glow" />

        <div className="sigil-coming-badge">
          <div className="live-dot" style={{ background:T.orange, animationDuration:"2.5s" }} />
          Coming to Arden · Register for early access
        </div>

        <div className="sigil-wordmark">
          <span className="sig-s">Realm</span>
        </div>

        <div className="sigil-tagline">
          Live streaming built <em>inside</em> the community.<br/>
          Go live. Spark discussions. Drop clips. All in one place.
        </div>

        <div style={{ display:"flex", gap:12, marginTop:32, flexWrap:"wrap", justifyContent:"center", position:"relative", zIndex:2 }}>
          <button className="go-live-btn" style={{ fontSize:14, padding:"11px 22px" }} onClick={onGoLive}>
            <div className="go-live-dot" />
            Try Go Live (Beta)
          </button>
          <button className={`notify-btn${notified?" notified":""}`} onClick={() => setNotified(true)}>
            {notified ? "✓ Notified" : "Notify me at launch"}
          </button>
        </div>
      </div>

      {/* feature grid */}
      <div className="sigil-features">
        {FEATURES.map((f, i) => (
          <div key={f.title} className="sigil-feature" style={{ "--feat-color":f.color, animationDelay:`${i*.06}s` }}>
            <div className="sf-icon"><Icon name={f.icon} size={28}/></div>
            <div className="sf-title">{f.title}</div>
            <div className="sf-desc">{f.desc}</div>
            <div className="sf-tag">{f.tag}</div>
          </div>
        ))}
      </div>

      {/* waitlist */}
      <div className="sigil-waitlist">
        <div className="sigil-waitlist-glow" />
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:22, marginBottom:8, letterSpacing:"-.3px" }}>
            Be first on Realm
          </div>
          <div style={{ fontSize:13, color:T.textMid, marginBottom:20, lineHeight:1.6, maxWidth:420, margin:"0 auto 20px" }}>
            Early access members get exclusive Founder frames, badges, and a permanent <em style={{ color:T.red, fontStyle:"normal" }}>Realm Pioneer</em> title.
          </div>
          {!submitted ? (
            <div style={{ display:"flex", gap:9, maxWidth:420, margin:"0 auto", flexWrap:"wrap", justifyContent:"center" }}>
              <input className="form-input" style={{ flex:1, minWidth:220 }}
                placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} />
              <button className="go-live-btn" onClick={() => email.includes("@") && setSubmitted(true)}>
                Join Waitlist
              </button>
            </div>
          ) : (
            <div style={{ display:"flex", alignItems:"center", gap:10, justifyContent:"center",
              background:T.greenLo, border:`1px solid ${T.green}44`, borderRadius:10, padding:"12px 20px",
              maxWidth:360, margin:"0 auto" }}>
              <span style={{ fontSize:20 }}>✓</span>
              <div>
                <div style={{ fontWeight:700, color:T.green }}>You're on the list</div>
                <div style={{ fontSize:12, color:T.textDim }}>We'll email {email} when Realm opens</div>
              </div>
            </div>
          )}

          {/* teaser stats */}
          <div style={{ display:"flex", gap:24, justifyContent:"center", marginTop:28, flexWrap:"wrap" }}>
            {[["3,847","on the waitlist"],["Q3 2025","target launch"],["Beta access","for early signups"]].map(([n,l]) => (
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:18, color:T.text }}>{n}</div>
                <div style={{ fontSize:11, color:T.textDim, marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------
//  GUILDGUIDE PAGE
// ---------------------------------------------
function WayFinderPage({ msgs, setMsgs, input, setInput, loading, onSend, navigate }) {
  const endRef   = useRef(null);
  const inputRef = useRef(null);
  const [activeTopic, setActiveTopic] = useState(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const lastUserMsg=([...msgs].reverse().find(m=>m.role==="user"));
  const msgCount=msgs.filter(m=>m.role==="user").length;
  const combined=((lastUserMsg?.text||"")+(([...msgs].reverse().find(m=>m.role==="bot"))?.text||"")).toLowerCase();
  const detectedGame=combined.includes("destiny")?"Destiny 2":combined.includes("apex")?"Apex Legends":combined.includes("elden")?"Elden Ring":(combined.includes("league")||combined.includes("lol"))?"League of Legends":combined.includes("diablo")?"Diablo IV":combined.includes("valorant")?"Valorant":combined.includes("halo")?"Halo Infinite":null;
  const RUNES=msgCount===0?[
    {label:"Best builds right now",emoji:"⚔️",q:"What are the best builds right now on Arden?"},
    {label:"What's the community saying",emoji:"💬",q:"What's the community talking about most right now?"},
    {label:"Top creators this week",emoji:"🎬",q:"Who are the top creators on Arden right now?"},
    {label:"Latest dev updates",emoji:"📢",q:"What are the most important recent developer updates?"},
    {label:"Ranked push tips",emoji:"🏆",q:"Give me ranked tips for the current season."},
    {label:"Patch meta breakdown",emoji:"⚡",q:"Break down the current patch meta."},
  ]:detectedGame?[
    {label:`${detectedGame} meta now`,emoji:"⚔️",q:`Current meta in ${detectedGame}?`},
    {label:"Best build this week",emoji:"🛡️",q:`Strongest builds in ${detectedGame} this week?`},
    {label:"Top creator to follow",emoji:"🎬",q:`Best ${detectedGame} creator on Arden?`},
    {label:"LFG — find my squad",emoji:"🤝",q:`Find a squad for ${detectedGame} on Arden.`},
    {label:"Latest patch changes",emoji:"📋",q:`Latest ${detectedGame} patch changes?`},
    {label:"Best community to join",emoji:"🌌",q:`Which ${detectedGame} Space on Arden should I join?`},
  ]:[
    {label:"Take me somewhere new",emoji:"🌌",q:"Show me a community on Arden I don't know about yet."},
    {label:"Who should I follow?",emoji:"👤",q:"Which creators on Arden are worth following?"},
    {label:"What's hot today?",emoji:"🔥",q:"Most talked-about content on Arden today?"},
    {label:"Find me a hidden gem",emoji:"💎",q:"A lesser-known community on Arden I should know about?"},
    {label:"Ranked tips",emoji:"🏆",q:"Ranked tips across the active games on Arden."},
    {label:"This week's big moment",emoji:"⚡",q:"Biggest community moment on Arden this week?"},
  ];

  const TOPICS = ["Destiny 2","Apex Legends","Elden Ring","League of Legends","Diablo IV","Indie Dev"];

  const handleRune = (q) => {
    setInput(q);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend();
  };

  const relatedContext = lastUserMsg
    ? GG_COMMUNITY_CONTEXT.filter(c =>
        lastUserMsg.text.toLowerCase().includes(c.game.toLowerCase().split(" ")[0]) ||
        lastUserMsg.text.toLowerCase().includes("community") ||
        lastUserMsg.text.toLowerCase().includes("build") ||
        lastUserMsg.text.toLowerCase().includes("guide")
      ).slice(0, 2)
    : GG_COMMUNITY_CONTEXT.filter(c => c.hot).slice(0, 2);

  return (
    <div className="gg-shell">
      {/* -- MAIN CONVERSATION -- */}
      <div className="gg-main">

        {/* masthead */}
        <div className="gg-masthead">
          <div className="gg-masthead-grid" />
          <div className="gg-masthead-glow" />
          <div className="gg-masthead-content">
            <div className="gg-orb" style={{ width:52, height:52, fontSize:22, display:"flex",alignItems:"center",justifyContent:"center" }}><Icon name="wayfinder" size={22}/></div>
            <div className="gg-masthead-text">
              <div className="gg-masthead-name">
                ArdenGuide
                <span className="rune">WayFinder</span>
              </div>
              <div className="gg-masthead-sub">
                "I do not answer questions. I find who already answered them  -  and bring you there."
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6,flexShrink:0}}>
              <div style={{display:"flex",alignItems:"center",gap:6,fontSize:11,color:"#c084fc",fontWeight:600}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:"#c084fc",animation:"blink 1.5s ease-in-out infinite"}}/>
                Watching {GG_COMMUNITY_CONTEXT.length} live threads
              </div>
              <div style={{fontSize:10,color:"#5a4a8a",fontStyle:"italic"}}>
                {GG_COMMUNITY_CONTEXT.filter(c=>c.hot).length} trending right now
              </div>
            </div>
          </div>
        </div>

        {/* rune prompts */}
        <div className="gg-runes">
          {RUNES.map(r => (
            <div key={r.label} className="gg-rune" onClick={() => handleRune(r.q)}>
              <Icon name={r.emoji} size={14}/>{r.label}
            </div>
          ))}
        </div>

        {/* conversation */}
        <div className="gg-convo">

          {msgs.map((m, i) => {
            if (m.role === "user") {
              return (
                <div key={i} className="gg-msg-user">
                  <div className="gg-msg-user-bubble">{m.text}</div>
                </div>
              );
            }
            // Guide message  -  may include community references
            const showContext = i === msgs.length - 1 && !loading && relatedContext.length > 0;
            return (
              <div key={i} className="gg-msg-guide">
                <div className="gg-msg-guide-orb"><Icon name="wayfinder" size={18}/></div>
                <div className="gg-msg-bubble">
                  {m.text}

                  {/* Community citations  -  shown on latest guide message */}
                  {showContext && (
                    <div style={{marginTop:14}}>
                      <div style={{fontSize:10,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",color:"#5a4a8a",marginBottom:8}}>
                        ✦ From the Community Archives
                      </div>
                      {relatedContext.map(ctx => (
                        <div key={ctx.id} className="gg-cite" onClick={() => navigate("discuss")}>
                          <div className="gg-cite-avatar" style={{background:ctx.creatorBg}}>
                            {ctx.creatorAv}
                          </div>
                          <div className="gg-cite-info">
                            <div className="gg-cite-name">
                              {ctx.creator}
                              {ctx.type === "dev" && (
                                <span style={{fontSize:9,fontWeight:700,padding:"1px 5px",borderRadius:3,background:"#9d6eff22",color:"#9d6eff",border:"1px solid #9d6eff44",marginLeft:5}}>DEV</span>
                              )}
                              {ctx.hot && (
                                <span style={{fontSize:9,fontWeight:700,padding:"1px 5px",borderRadius:3,background:"#ff4d6a18",color:"#ff4d6a",border:"1px solid #ff4d6a44",marginLeft:5}}>HOT</span>
                              )}
                            </div>
                            <div className="gg-cite-detail">{ctx.title}</div>
                            <div style={{fontSize:9,color:"#5a4a8a",marginTop:1}}>{ctx.detail}</div>
                          </div>
                          <div className="gg-cite-arrow">→</div>
                        </div>
                      ))}

                      {/* Action row */}
                      <div className="gg-action-row">
                        <div className="gg-action-chip primary" onClick={() => navigate("discuss")}>
                          ↗ Take me there
                        </div>
                        <div className="gg-action-chip" onClick={() => navigate("communities")}>
                          <Icon name="spaces" size={14}/> Open Community
                        </div>
                        <div className="gg-action-chip" onClick={() => setInput("Tell me more about this")}>
                          ✦ Tell me more
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* typing */}
          {loading && (
            <div className="gg-typing">
              <div className="gg-msg-guide-orb" style={{width:30,height:30,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}><Icon name="wayfinder" size={18}/></div>
              <div className="gg-typing-dots">
                <div className="gg-dot" /><div className="gg-dot" /><div className="gg-dot" />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* input */}
        <div className="gg-input-bar">
          <input
            ref={inputRef}
            className="gg-input"
            placeholder="Ask the WayFinder... I'll find who knows."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
          />
          <button className="gg-send" onClick={handleSend}>↑</button>
        </div>
      </div>

      {/* -- ASIDE -- */}
      <div className="gg-aside">

        {/* live context */}
        <div className="gg-aside-sec">
          <div className="gg-aside-title">Live in the Archives</div>
          {GG_COMMUNITY_CONTEXT.map((ctx, i) => (
            <div key={ctx.id} className="gg-history-row" onClick={() => navigate("discuss")}
              style={{borderBottom: i < GG_COMMUNITY_CONTEXT.length-1 ? undefined : "none"}}>
              <div style={{width:26,height:26,borderRadius:"50%",background:ctx.creatorBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:"#fff",flexShrink:0}}>
                {ctx.creatorAv}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:11,fontWeight:700,color:"#c084fc",marginBottom:1}}>
                  {ctx.creator}
                  {ctx.hot && <span style={{marginLeft:5,fontSize:9,color:"#ff4d6a",fontWeight:700}}>HOT</span>}
                </div>
                <div className="gg-history-q">{ctx.title}</div>
                <div style={{fontSize:9,color:"#5a4a8a",marginTop:2}}>{ctx.game} · {ctx.community}</div>
              </div>
            </div>
          ))}
        </div>

        {/* recent queries */}
        <div className="gg-aside-sec">
          <div className="gg-aside-title">Your Recent Queries</div>
          {GG_HISTORY.map((h, i) => (
            <div key={i} className="gg-history-row"
              onClick={() => setInput(h.q)}
              style={{borderBottom: i < GG_HISTORY.length-1 ? undefined : "none"}}>
              <div className="gg-history-icon">{h.emoji}</div>
              <div style={{flex:1}}>
                <div className="gg-history-q">{h.q}</div>
                <div className="gg-history-time">{h.game} · {h.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* browse by game */}
        <div className="gg-aside-sec">
          <div className="gg-aside-title">Seek by Realm</div>
          <div style={{display:"flex",flexWrap:"wrap",paddingTop:2}}>
            {TOPICS.map(t => (
              <div key={t} className="gg-topic-chip"
                onClick={() => setInput(`What is the community saying about ${t} right now?`)}>
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* guide lore */}
        <div className="gg-aside-sec">
          <div style={{
            background:"linear-gradient(135deg,#0d0a2a,#0a0820)",
            border:"1px solid #2d1f6644", borderRadius:11, padding:"14px 13px",
          }}>
            <div style={{fontSize:11,fontWeight:700,color:"#c084fc",marginBottom:8,letterSpacing:1,textTransform:"uppercase"}}>✦ The ✦ The WayFinder's Way</div>
            {[
              "I never answer what the community has already answered better.",
              "My purpose is connection  -  not conclusion.",
              "Every question is a door. I find who holds the key.",
            ].map((r,i) => (
              <div key={i} style={{display:"flex",gap:8,marginBottom:7,alignItems:"flex-start",fontSize:11,color:"#5a4a8a",lineHeight:1.5,fontStyle:"italic"}}>
                <span style={{color:"#7c3aed",flexShrink:0}}>⬡</span>{r}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

// ===================================================
//  REVISED AGE GATE  -  15 AND UNDER REQUIRES PARENT
// ===================================================
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// -----------------------------------------------
//  LEGAL DOCUMENTS  -  ToS + Privacy Policy
// -----------------------------------------------
const LEGAL_DOCS = {
  tos: {
    title: "Terms of Service",
    version: "Version 1.0",
    updated: "March 2025",
    sections: [
      {
        heading: "1. Who Can Use Arden",
        body: [
          { type:"age-banner", content:"You must be 18 years of age or older to agree to these Terms of Service on your own behalf. If you are under 18, a parent or legal guardian must agree on your behalf through Arden's dedicated parental consent flow. By ticking the agreement box, you confirm that you are 18 or older." },
          { type:"p", content:"Arden is open to users of all ages, but account creation and acceptance of these Terms requires you to be a legal adult (18+) in your jurisdiction, or to have obtained verifiable parental or guardian consent through our protected onboarding process." },
          { type:"p", content:"You must provide accurate and truthful information when creating your account. Creating an account on behalf of someone else, or misrepresenting your age, is a breach of these Terms and may result in immediate account termination." },
        ],
      },
      {
        heading: "2. Your Account",
        body: [
          { type:"p", content:"You are responsible for keeping your account credentials secure. You must not share your password with anyone or allow others to access your account. You are responsible for all activity that takes place under your account." },
          { type:"p", content:"You may only hold one Arden account. Creating multiple accounts to evade a suspension or ban, or for any deceptive purpose, is prohibited." },
          { type:"ul", items:[
            "Use a gamertag that is not offensive, impersonates another person, or includes personal information.",
            "Transfer or sell your account to another person.",
            "Use automated tools, bots, or scripts to access the platform.",
            "Attempt to reverse-engineer, decompile, or extract source code from Arden.",
          ]},
        ],
      },
      {
        heading: "3. Content You Post",
        body: [
          { type:"p", content:"You retain ownership of content you create and post on Arden — your clips, discussions, community posts, and profile materials. By posting content, you grant Arden a worldwide, non-exclusive, royalty-free licence to display, distribute, and promote that content within and in connection with the platform." },
          { type:"p", content:"You are solely responsible for the content you post. You must not post content that: is illegal, infringes a third party's intellectual property, constitutes harassment, hate speech, or targeted abuse, depicts or promotes self-harm or violence, contains sexual content involving minors, or violates any applicable law." },
          { type:"highlight", content:"Any content involving the sexual exploitation of minors will be reported immediately to the National Center for Missing and Exploited Children (NCMEC), the Internet Watch Foundation (IWF), and relevant law enforcement. There are no exceptions." },
        ],
      },
      {
        heading: "4. Community Spaces",
        body: [
          { type:"p", content:"Community Spaces are user-created environments within Arden. Space owners and moderators are responsible for enforcing Arden's Community Guidelines within their Spaces. Arden reserves the right to remove any Space, or take action against its administrators, if the Space is found to violate these Terms." },
          { type:"p", content:"Voice channels within Spaces use your device microphone while you are connected. Audio is not recorded or stored by Arden. You consent to your voice being transmitted in real time to other participants in the channel while connected." },
        ],
      },
      {
        heading: "5. Realm Streaming",
        body: [
          { type:"p", content:"Realm is Arden's live streaming feature, currently in development. When Realm launches, additional streaming-specific terms will apply and will be presented to you before you go live for the first time." },
          { type:"p", content:"Streams are subject to the same content rules as all other platform content. You must not stream content that is illegal, infringing, or violates Arden's Community Guidelines. Arden reserves the right to end a stream at any time without notice." },
        ],
      },
      {
        heading: "6. Arden Coins",
        body: [
          { type:"p", content:"Arden Coins (AC) are a virtual currency used within the platform to purchase cosmetic items in the Shop. Arden Coins have no monetary value and cannot be exchanged for real currency, transferred between accounts, or refunded, except where required by applicable consumer protection law." },
          { type:"p", content:"All Arden Coin purchases are final. If you believe a purchase was made in error or without authorisation, contact us at support@arden.gg within 14 days." },
        ],
      },
      {
        heading: "7. Arden Shield — Under-18 Protections",
        body: [
          { type:"p", content:"Users who are verified as under 18 are automatically placed in Arden Shield mode. Arden Shield applies content filters, restricts direct messaging to mutual follows, and limits access to communities rated for mature audiences. These restrictions exist to protect younger users and cannot be circumvented." },
          { type:"p", content:"Parents and guardians of users in Arden Shield mode have access to a Parent Dashboard that provides oversight and control over the child's account. Accounts transition out of Arden Shield automatically when the user turns 18, subject to the Handover process described in the Parent Dashboard." },
        ],
      },
      {
        heading: "8. Suspension and Termination",
        body: [
          { type:"p", content:"Arden may suspend or permanently terminate your account at any time if you breach these Terms, violate our Community Guidelines, or engage in conduct that is harmful to other users or the platform." },
          { type:"p", content:"For serious violations — including child safety breaches, illegal activity, or sustained harassment — we reserve the right to terminate without warning. For other violations, we will ordinarily provide a warning and an opportunity to appeal before taking permanent action." },
          { type:"p", content:"You may delete your account at any time from your Profile settings. On deletion, your content will be removed from public view within 30 days, and your account data will be deleted within 90 days, subject to our legal obligations to retain certain records." },
        ],
      },
      {
        heading: "9. Limitation of Liability",
        body: [
          { type:"p", content:"Arden is provided 'as is'. To the fullest extent permitted by law, Arden disclaims all warranties, express or implied. We are not liable for any indirect, incidental, or consequential damages arising from your use of the platform." },
          { type:"p", content:"Nothing in these Terms limits our liability for fraud, death or personal injury caused by our negligence, or any other liability that cannot be excluded by law." },
        ],
      },
      {
        heading: "10. Changes to These Terms",
        body: [
          { type:"p", content:"We may update these Terms from time to time. We will notify you of material changes via email and via an in-app notice at least 14 days before they take effect. Continued use of Arden after that date constitutes acceptance of the updated Terms." },
          { type:"p", content:"Questions about these Terms? Contact us at legal@arden.gg." },
        ],
      },
    ],
  },

  privacy: {
    title: "Privacy Policy",
    version: "Version 1.0",
    updated: "March 2025",
    sections: [
      {
        heading: "1. Our Commitment",
        body: [
          { type:"highlight", content:"Arden does not sell your personal data. We do not serve advertising. We do not share your data with advertisers or data brokers. Your information is used to run the platform and keep it safe — nothing else." },
          { type:"p", content:"This Privacy Policy explains what data we collect, why we collect it, how we use it, and your rights over it. We are committed to complying with the UK GDPR, the EU General Data Protection Regulation, the US Children's Online Privacy Protection Act (COPPA), and the UK Children's Code." },
        ],
      },
      {
        heading: "2. What We Collect",
        body: [
          { type:"p", content:"When you create an account, we collect: your gamertag, email address, date of birth, and password (stored as a secure hash — we never store your plain-text password)." },
          { type:"ul", items:[
            "Account information: gamertag, email address, date of birth.",
            "Profile content: bio, avatar items, banner, clips you upload, posts you make.",
            "Activity data: communities joined, games followed, LFG posts, reactions and votes.",
            "Technical data: IP address, device type, browser type, session logs used for security and fraud prevention.",
            "Communications: messages you send within Spaces (encrypted in transit), support emails.",
            "Parental data (under-18 accounts): parent/guardian name, email, and phone number collected for consent verification only.",
          ]},
          { type:"p", content:"We do not collect financial data directly. Payment processing for Arden Coins is handled by a certified PCI-DSS payment provider. We receive only confirmation that a transaction was completed." },
        ],
      },
      {
        heading: "3. How We Use Your Data",
        body: [
          { type:"ul", items:[
            "To operate your account and provide the platform features you've signed up for.",
            "To verify your age and apply the correct safety protections for your age group.",
            "To send you transactional emails (account confirmation, password resets, safety notifications).",
            "To detect and prevent fraud, abuse, and violations of our Terms of Service.",
            "To respond to reports of harmful content and comply with our legal obligations.",
            "To improve the platform based on aggregated, anonymised usage patterns.",
          ]},
          { type:"p", content:"We do not use your data to serve you personalised advertising. We do not create advertising profiles. We do not share your data with any advertising network." },
        ],
      },
      {
        heading: "4. Children's Privacy (Under-13 and Under-18)",
        body: [
          { type:"age-banner", content:"We take the privacy of children with the utmost seriousness. We comply fully with COPPA (USA), the UK Children's Code, and the EU's stricter data protection standards for minors." },
          { type:"p", content:"For users under 13, we require a parent or guardian to create and manage the account. We collect only the minimum data necessary to operate the protected account, and we do not use that data for any purpose beyond safety and account operation." },
          { type:"p", content:"For users aged 13-17, all accounts are automatically placed in Arden Shield mode. Content filtering, messaging restrictions, and parental oversight tools apply. We do not serve interest-based content recommendations to under-18 accounts." },
          { type:"p", content:"Parents and guardians can request a full export of their child's data, or deletion of the account and all associated data, by contacting privacy@arden.gg at any time." },
        ],
      },
      {
        heading: "5. Sharing Your Data",
        body: [
          { type:"p", content:"We share your data only in the following circumstances:" },
          { type:"ul", items:[
            "Service providers: We use trusted third-party services for infrastructure, payments, and email delivery. These providers process data only on our instructions and are bound by data processing agreements.",
            "Safety and legal compliance: We will disclose data to law enforcement or regulatory authorities when legally required, or where we believe disclosure is necessary to prevent serious harm.",
            "Child safety: Reports of content involving child sexual abuse material (CSAM) are immediately reported to NCMEC and the IWF, including any associated account data, regardless of jurisdiction.",
            "Business transfers: If Arden is acquired or merges with another entity, your data may be transferred. We will notify you before that happens and give you the opportunity to delete your account.",
          ]},
          { type:"p", content:"We do not sell, rent, or trade your personal data to any third party." },
        ],
      },
      {
        heading: "6. Data Retention",
        body: [
          { type:"p", content:"We retain your account data for as long as your account is active. If you delete your account, your data is deleted within 90 days, except where we are required by law to retain certain records (for example, records related to a legal investigation or financial transaction)." },
          { type:"p", content:"Content you delete from the platform (clips, posts) is removed from public view immediately and permanently deleted from our servers within 30 days." },
        ],
      },
      {
        heading: "7. Your Rights",
        body: [
          { type:"p", content:"Depending on your location, you may have the following rights over your data:" },
          { type:"ul", items:[
            "Access: Request a copy of the personal data we hold about you.",
            "Correction: Ask us to correct inaccurate data.",
            "Deletion: Ask us to delete your account and all associated personal data.",
            "Portability: Request your data in a machine-readable format.",
            "Objection: Object to processing based on legitimate interests.",
            "Restriction: Ask us to pause processing while a complaint is investigated.",
          ]},
          { type:"p", content:"To exercise any of these rights, contact privacy@arden.gg. We will respond within 30 days. You also have the right to lodge a complaint with your national data protection authority." },
        ],
      },
      {
        heading: "8. Security",
        body: [
          { type:"p", content:"We use industry-standard security measures including TLS encryption in transit, encrypted storage for sensitive data, access controls, and regular security audits. Passwords are hashed using bcrypt and are never stored in plain text." },
          { type:"p", content:"If we become aware of a data breach that affects your personal data, we will notify you and the relevant regulatory authority within 72 hours as required by law." },
        ],
      },
      {
        heading: "9. Contact",
        body: [
          { type:"p", content:"Data Controller: Arden Ltd (incorporated in England and Wales)." },
          { type:"p", content:"Privacy questions: privacy@arden.gg" },
          { type:"p", content:"Child safety: safety@arden.gg — 1-hour response SLA for child safety reports." },
          { type:"p", content:"General: support@arden.gg — arden.gg" },
        ],
      },
    ],
  },

  about: {
    title: "Who We Are",
    version: "Arden · 2025",
    updated: "Our story so far",
    readOnly: true,
    sections: [
      {
        heading: "The Problem We're Solving",
        body: [
          { type:"p", content:"If you're a gamer in 2025, your community is scattered across a dozen places. Your squad is on Discord. Patch notes are on Reddit. Clips live on TikTok or YouTube. LFG posts are buried in a subreddit. Dev updates arrive on Twitter. No single place holds all of it — and it's exhausting." },
          { type:"p", content:"This isn't how it should be. Every game you play has thousands of people who care about it the same way you do. They're just impossible to find, and even harder to stay connected to. The tools we've been given weren't built for gaming communities. They were adapted for them — and the difference shows." },
          { type:"highlight", content:"Arden exists to fix this. One platform. Every game you play. Your clips, your squad, your communities, your conversations — all in the same place, finally." },
        ],
      },
      {
        heading: "Why We Built This",
        body: [
          { type:"p", content:"We built Arden because we lived the problem. Coordinating a raid across three apps. Posting clips to one platform, discussions to another, LFG to a third. Watching communities fragment and die because the overhead of maintaining them across multiple tools was too high." },
          { type:"p", content:"We also saw what was missing in every existing platform: safety. Gaming communities skew young, and most platforms treat safety as a legal obligation rather than a design principle. Arden Shield — our under-18 protection system — was designed from the ground up, not bolted on after the fact. Parental consent flows, age verification, content filtering, and a moderation queue with SLA timers are features we built before we built the feed." },
          { type:"p", content:"We believe the best gaming communities aren't the biggest — they're the ones with the highest quality of conversation, the most organised group play, and the strongest sense of belonging. Arden is designed to produce that at scale." },
        ],
      },
      {
        heading: "Why This Design",
        body: [
          { type:"p", content:"We made a deliberate choice to build something that feels distinct. The dark canvas, the purple-gold palette, the constellation particle system — these aren't decorative choices. They're an identity decision. Gaming has a visual language and we leaned into it fully rather than building something that looks like a generic SaaS product." },
          { type:"p", content:"The beacon mark — our logo — is a fixed point of light with a diffraction cross: the shape a point source of light makes through any lens. It's the shape of a star when you know which one to navigate by. That's the metaphor the whole brand is built on. Arden is the fixed point. Everything else moves." },
          { type:"p", content:"The left sidebar dock collapses to just the mark. The ARDEN wordmark runs in tracked capitals. The WayFinder AI has a name and a personality. Every surface is considered. We believe design is how a product makes you feel about yourself when you use it — and we want Arden to feel like it was built for people who take their games seriously." },
        ],
      },
      {
        heading: "WayFinder — Our AI Approach",
        body: [
          { type:"p", content:"WayFinder is our AI guide, but not in the way most platforms approach it. We didn't want a chatbot. We wanted a character — something that understands the community, references the actual conversations happening on the platform, and brings you to the right people rather than just answering questions itself." },
          { type:"p", content:"The WayFinder's philosophy: the community already holds the answer. The Guide's job is to know where to look. This shapes how it speaks, how it frames responses, and how it connects you to discussions, creators, and spaces. It is never robotic. It calls you Traveller on first meeting. That's intentional." },
          { type:"highlight", content:"WayFinder also assists our moderation team — analysing reported content, surfacing behavioural patterns, and providing context to human moderators before they make decisions. AI assists. Humans decide. Always." },
        ],
      },
      {
        heading: "What We're Building Toward",
        body: [
          { type:"p", content:"Arden is in its first chapter. The feed, communities, discussions, LFG, shop, and WayFinder are live. Realm — our live streaming layer — launches next, bringing streams directly into the community rather than pulling communities out to a separate streaming platform." },
          { type:"p", content:"After that: native tournament brackets, creator monetisation tools, developer partnership programs, a mobile app, and Arden Shield Enterprise for schools and youth organisations who need a safe gaming community environment with institutional-grade controls." },
          { type:"p", content:"We're a small team who believes the best version of gaming culture — the part that's collaborative, creative, and genuinely communal — deserves a home that was designed for it from day one. That's what we're building. We're glad you're here." },
          { type:"ul", items:[
            "arden.gg — the platform",
            "support@arden.gg — player support",
            "safety@arden.gg — safety and trust",
            "partnerships@arden.gg — developer and creator partnerships",
          ]},
        ],
      },
    ],
  },
};

// -----------------------------------------------
//  LEGAL MODAL COMPONENT
// -----------------------------------------------
function LegalModal({ doc, onAgree, onClose }) {
  const [scrolled, setScrolled] = useState(false);
  const bodyRef = useRef(null);

  const handleScroll = () => {
    const el = bodyRef.current;
    if (!el) return;
    const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 80;
    if (nearBottom) setScrolled(true);
  };

  const content = LEGAL_DOCS[doc];
  if (!content) return null;

  const renderBlock = (block, i) => {
    if (block.type === "p") return <p key={i} className="legal-p">{block.content}</p>;
    if (block.type === "ul") return (
      <ul key={i} className="legal-ul">
        {block.items.map((item, j) => <li key={j}>{item}</li>)}
      </ul>
    );
    if (block.type === "highlight") return (
      <div key={i} className="legal-highlight">
        <strong>Note: </strong>{block.content}
      </div>
    );
    if (block.type === "age-banner") return (
      <div key={i} className="legal-age-banner">
        <div className="legal-age-banner-icon"><Icon name="warning" size={22}/></div>
        <div className="legal-age-banner-text">
          <strong>Age requirement: </strong>{block.content}
        </div>
      </div>
    );
    return null;
  };

  return (
    <div className="legal-modal-wrap" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="legal-modal">

        <div className="legal-modal-header">
          <div className="legal-modal-title">{content.title}</div>
          <div className="legal-modal-close" onClick={onClose}>✕</div>
        </div>

        <div className="legal-modal-meta">
          <span>{content.version}</span>
          <span>Last updated: {content.updated}</span>
          <span>arden.gg</span>
        </div>

        <div className="legal-modal-body" ref={bodyRef} onScroll={handleScroll}>
          {content.sections.map((sec, si) => (
            <div key={si}>
              <div className="legal-h2">{sec.heading}</div>
              {sec.body.map((block, bi) => renderBlock(block, bi))}
            </div>
          ))}
          <div style={{height:32}}/>
        </div>

        <div className="legal-modal-footer">
          <div className="legal-scroll-note">
            {content.readOnly
              ? "arden.gg · 2025"
              : scrolled ? "You've read the document." : "Scroll to the bottom to continue."}
          </div>
          <button className="legal-decline-btn" onClick={onClose}>Close</button>
          {!content.readOnly && (
          <button
            className="legal-agree-btn"
            onClick={onAgree}
            style={{opacity: scrolled ? 1 : 0.45, cursor: scrolled ? "pointer" : "not-allowed"}}
            title={scrolled ? undefined : "Please scroll to the bottom first"}
          >
            I Agree
          </button>
          )}
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------
//  AUTH PAGE  -  Login / Sign Up
// -----------------------------------------------
function AuthPage({ onAuth }) {
  const [mode,          setMode]         = useState("login");
  // shared fields
  const [email,         setEmail]        = useState("");
  const [password,      setPassword]     = useState("");
  const [showPass,      setShowPass]     = useState(false);
  const [loading,       setLoading]      = useState(false);
  const [error,         setError]        = useState("");
  // signup-only fields
  const [gamertag,      setGamertag]     = useState("");
  const [confirmPass,   setConfirmPass]  = useState("");
  const [showConfirm,   setShowConfirm]  = useState(false);
  const [dobDay,        setDobDay]       = useState("");
  const [dobMonth,      setDobMonth]     = useState("");
  const [dobYear,       setDobYear]      = useState("");
  const [tosAgreed,     setTosAgreed]    = useState(false);
  const [privAgreed,    setPrivAgreed]   = useState(false);
  const agreed = tosAgreed && privAgreed;
  // legal modal
  const [legalDoc,      setLegalDoc]     = useState(null); // "tos" | "privacy" | null
  // email verification step
  const [verifyStep,    setVerifyStep]   = useState(false);
  const [verifyCode,    setVerifyCode]   = useState(["","","","","",""]);
  const [verifyError,   setVerifyError]  = useState(false);
  const [resendSent,    setResendSent]   = useState(false);
  const verifyRefs = [useRef(),useRef(),useRef(),useRef(),useRef(),useRef()];
  // forgot
  const [forgotSent,    setForgotSent]   = useState(false);


  const YEARS  = Array.from({length:100},(_,i)=>2025-i);

  // Password strength
  const pwStrength = password.length === 0 ? 0
    : password.length < 6 ? 1
    : password.length < 10 || !/[0-9!@#$%^&*]/.test(password) ? 2
    : 3;
  const pwLabel = ["","Weak","Fair","Strong"][pwStrength];
  const pwColor = ["","weak","medium","strong"][pwStrength];

  // Confirm password match indicator
  const confirmMatch = confirmPass.length > 0 && confirmPass === password;
  const confirmMismatch = confirmPass.length > 0 && confirmPass !== password;

  const switchMode = (m) => {
    setMode(m); setError(""); setVerifyStep(false);
    setEmail(""); setPassword(""); setConfirmPass("");
    setGamertag(""); setDobDay(""); setDobMonth(""); setDobYear("");
    setTosAgreed(false); setPrivAgreed(false); setForgotSent(false);
  };

  const validateSignup = () => {
    if (gamertag.length < 3)         return "Gamertag must be at least 3 characters.";
    if (!/^[a-zA-Z0-9_-]+$/.test(gamertag)) return "Gamertag can only contain letters, numbers, underscores and hyphens.";
    if (!email.includes("@"))         return "Please enter a valid email address.";
    if (!dobDay || !dobMonth || !dobYear) return "Please enter your date of birth.";
    if (password.length < 6)          return "Password must be at least 6 characters.";
    if (password !== confirmPass)     return "Passwords do not match. Please check and try again.";
    if (!tosAgreed)                   return "Please read and agree to the Terms of Service to continue.";
    if (!privAgreed)                  return "Please read and agree to the Privacy Policy to continue.";
    return null;
  };

  const validateLogin = () => {
    if (!email.includes("@")) return "Please enter a valid email address.";
    if (password.length < 1)  return "Please enter your password.";
    return null;
  };

  const handleSubmit = () => {
    setError("");
    const err = mode === "signup" ? validateSignup() : validateLogin();
    if (err) { setError(err); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === "signup") {
        // Go to email verification step
        setVerifyStep(true);
      } else {
        // Login - straight into platform
        onAuth({ mode: "login", gamertag: email.split("@")[0] });
      }
    }, 900);
  };

  const handleVerifyInput = (i, val) => {
    if (!/^[0-9]?$/.test(val)) return;
    const next = [...verifyCode];
    next[i] = val;
    setVerifyCode(next);
    setVerifyError(false);
    if (val && i < 5) verifyRefs[i+1].current?.focus();
    if (!val && i > 0) verifyRefs[i-1].current?.focus();
  };

  const handleVerifyKeyDown = (i, e) => {
    if (e.key === "Backspace" && !verifyCode[i] && i > 0) {
      verifyRefs[i-1].current?.focus();
    }
  };

  const handleVerifySubmit = () => {
    const code = verifyCode.join("");
    // Demo: any 6-digit code works
    if (code.length < 6) { setVerifyError(true); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // After email verified, go through age gate (DOB already collected)
      onAuth({ mode: "signup", gamertag, dob: { day: dobDay, month: dobMonth, year: dobYear } });
    }, 700);
  };

  const handleForgot = () => {
    if (!email.includes("@")) { setError("Enter your email address first."); return; }
    setError("");
    setForgotSent(true);
  };

  const handleKeyDown = (e) => { if (e.key === "Enter") handleSubmit(); };

  const FEATURES = [
    { icon:"feed", text:"Follow games, not just accounts" },
    { icon:"realm", text:"Go live inside your community"  },
    { icon:"wayfinder", text:"WayFinder AI guides your path"  },
    { icon:"⚔️", text:"LFG built into every game card" },
    { icon:"safety", text:"Built safe for all ages"        },
    { icon:"ranks", text:"Real leaderboards, real stakes" },
  ];

  // ── EMAIL VERIFICATION SCREEN ─────────────────────────────────────────
  if (verifyStep) return (
    <div className="auth-wrap">
      <div className="auth-left">
        <div className="auth-left-bg"/>
        <div className="auth-left-dots"/>
        <div className="auth-left-content">
          <div className="auth-brand">
            <div className="auth-brand-mark">
              <svg width="26" height="26" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="24" fill="#0d0526"/>
  <line x1="8"  y1="8"  x2="40" y2="40" stroke="#5bc8ff" strokeWidth="0.7" opacity="0.28"/>
  <line x1="40" y1="8"  x2="8"  y2="40" stroke="#a78bfa" strokeWidth="0.7" opacity="0.22"/>
  <line x1="0"  y1="24" x2="48" y2="24" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round"/>
  <line x1="24" y1="0"  x2="24" y2="48" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round"/>
  <circle cx="24" cy="24" r="5.5" fill="#c084fc"/>
  <circle cx="24" cy="24" r="3.2" fill="#fde68a"/>
  <circle cx="24" cy="24" r="1.6" fill="white"/>
</svg>
            </div>
            <div className="auth-brand-name">ARDEN</div>
          </div>
          <div className="auth-headline">Almost<br/><em>there.</em></div>
          <div className="auth-sub">One last step — verify your email and you're in. Welcome to the Arden.</div>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form">
          <div className="auth-form-logo">
            <div className="auth-form-logo-mark">
              <svg width="22" height="22" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="24" fill="#0d0526"/>
  <line x1="8"  y1="8"  x2="40" y2="40" stroke="#5bc8ff" strokeWidth="0.7" opacity="0.28"/>
  <line x1="40" y1="8"  x2="8"  y2="40" stroke="#a78bfa" strokeWidth="0.7" opacity="0.22"/>
  <line x1="0"  y1="24" x2="48" y2="24" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round"/>
  <line x1="24" y1="0"  x2="24" y2="48" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round"/>
  <circle cx="24" cy="24" r="5.5" fill="#c084fc"/>
  <circle cx="24" cy="24" r="3.2" fill="#fde68a"/>
  <circle cx="24" cy="24" r="1.6" fill="white"/>
</svg>
            </div>
            <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:20,letterSpacing:-1,color:"#ffffff"}}>ARDEN</div>
          </div>

          {/* email icon */}
          <div style={{textAlign:"center",marginBottom:24}}>
            <div style={{width:64,height:64,borderRadius:"50%",background:"linear-gradient(135deg,rgba(124,58,237,.2),rgba(91,200,255,.1))",border:"1px solid rgba(124,58,237,.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,margin:"0 auto 16px"}}>
              <Icon name="messages" size={36}/>
            </div>
            <div className="auth-form-title" style={{marginBottom:6}}>Check your email</div>
            <div className="auth-form-sub" style={{marginBottom:0}}>
              We sent a 6-digit code to<br/>
              <strong style={{color:"#c084fc"}}>{email}</strong>
            </div>
          </div>

          {/* 6-digit code input */}
          <div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:20}}>
            {verifyCode.map((v,i) => (
              <input
                key={i}
                ref={verifyRefs[i]}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={v}
                onChange={e => handleVerifyInput(i, e.target.value)}
                onKeyDown={e => handleVerifyKeyDown(i, e)}
                onFocus={e => e.target.select()}
                style={{
                  width:44, height:52, textAlign:"center", fontSize:22, fontWeight:800,
                  fontFamily:"'JetBrains Mono',monospace",
                  background: verifyError ? "rgba(255,23,68,.08)" : "rgba(255,255,255,.04)",
                  border: `1.5px solid ${verifyError ? "rgba(255,23,68,.4)" : v ? "rgba(124,58,237,.6)" : "rgba(255,255,255,.1)"}`,
                  borderRadius:10, color:"#fff", outline:"none",
                  transition:"all .14s",
                  boxShadow: v ? "0 0 0 3px rgba(124,58,237,.12)" : "none",
                }}
              />
            ))}
          </div>

          {verifyError && (
            <div className="auth-error" style={{textAlign:"center",justifyContent:"center"}}>
              <Icon name="warning" size={13}/> Incorrect code. Please try again.
            </div>
          )}

          <button className="auth-submit" onClick={handleVerifySubmit} disabled={loading || verifyCode.join("").length < 6}>
            {loading ? <span className="auth-spinner"/> : "Verify Email"}
          </button>

          <div style={{textAlign:"center",marginTop:16,fontSize:12,color:"rgba(255,255,255,.3)"}}>
            Didn't get it?{" "}
            {resendSent
              ? <span style={{color:"#00c896"}}>Code resent ✓</span>
              : <a style={{color:"#a78bfa",cursor:"pointer",fontWeight:700}}
                  onClick={() => setResendSent(true)}>Resend code</a>
            }
            {" - "}
            <a style={{color:"rgba(255,255,255,.3)",cursor:"pointer"}}
              onClick={() => { setVerifyStep(false); setVerifyCode(["","","","","",""]); setVerifyError(false); }}>
              Back
            </a>
          </div>

          <div style={{marginTop:28,fontSize:11,color:"rgba(255,255,255,.15)",textAlign:"center",lineHeight:1.7}}>
            The code expires in 10 minutes.<br/>Check your spam folder if you don't see it.
          </div>
        </div>
      </div>
    </div>
  );

  // ── MAIN AUTH SCREENS ──────────────────────────────────────────────────
  return (
    <>
      <div className="auth-wrap">

      {/* LEFT PANEL */}
      <div className="auth-left">
        <div className="auth-left-bg"/>
        <div className="auth-left-dots"/>
        <div className="auth-left-content">
          <div className="auth-brand">
            <div className="auth-brand-mark">
              <svg width="26" height="26" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="24" fill="#0d0526"/>
  <line x1="8"  y1="8"  x2="40" y2="40" stroke="#5bc8ff" strokeWidth="0.7" opacity="0.28"/>
  <line x1="40" y1="8"  x2="8"  y2="40" stroke="#a78bfa" strokeWidth="0.7" opacity="0.22"/>
  <line x1="0"  y1="24" x2="48" y2="24" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round"/>
  <line x1="24" y1="0"  x2="24" y2="48" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round"/>
  <circle cx="24" cy="24" r="5.5" fill="#c084fc"/>
  <circle cx="24" cy="24" r="3.2" fill="#fde68a"/>
  <circle cx="24" cy="24" r="1.6" fill="white"/>
</svg>
            </div>
            <div className="auth-brand-name">ARDEN</div>
          </div>
          <div className="auth-headline">
            The community<br/>is <em>scattered.</em>
          </div>
          <div className="auth-sub">
            Your games. Your squad. Your communities. All in one place — finally.
          </div>
          <div className="auth-pills">
            {FEATURES.map(f => (
              <div key={f.text} className="auth-pill">
                <span>{f.icon}</span>{f.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="auth-right">
        <div className="auth-form">

          {/* Mobile logo */}
          <div className="auth-form-logo">
            <div className="auth-form-logo-mark">
              <svg width="22" height="22" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="24" fill="#0d0526"/>
  <line x1="8"  y1="8"  x2="40" y2="40" stroke="#5bc8ff" strokeWidth="0.7" opacity="0.28"/>
  <line x1="40" y1="8"  x2="8"  y2="40" stroke="#a78bfa" strokeWidth="0.7" opacity="0.22"/>
  <line x1="0"  y1="24" x2="48" y2="24" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round"/>
  <line x1="24" y1="0"  x2="24" y2="48" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round"/>
  <circle cx="24" cy="24" r="5.5" fill="#c084fc"/>
  <circle cx="24" cy="24" r="3.2" fill="#fde68a"/>
  <circle cx="24" cy="24" r="1.6" fill="white"/>
</svg>
            </div>
            <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:20,letterSpacing:-1,color:"#ffffff"}}>ARDEN</div>
          </div>

          {/* ── FORGOT PASSWORD ── */}
          {mode === "forgot" && (
            <>
              <div className="auth-form-title">Reset password</div>
              <div className="auth-form-sub">Enter your email and we'll send a reset link.</div>
              {forgotSent ? (
                <div className="auth-success">
                  ✓ Reset link sent to <strong>{email}</strong>. Check your inbox.
                </div>
              ) : (
                <>
                  {error && <div className="auth-error"><Icon name="warning" size={14}/> {error}</div>}
                  <div className="auth-field">
                    <label>Email address</label>
                    <input className="auth-input" type="email" placeholder="your@email.com"
                      value={email} onChange={e => setEmail(e.target.value)} onKeyDown={handleKeyDown}/>
                  </div>
                  <button className="auth-submit" onClick={handleForgot}>Send Reset Link</button>
                </>
              )}
              <div className="auth-switch">
                <a onClick={() => switchMode("login")}>Back to Login</a>
              </div>
            </>
          )}

          {/* ── LOGIN ── */}
          {mode === "login" && (
            <>
              <div className="auth-form-title">Welcome back</div>
              <div className="auth-form-sub">Sign in to your Arden account.</div>

              {/* Social login — hidden for now, paths kept for future */}
              {/*
              <div className="auth-social-row">
                <div className="auth-social-btn"><Icon name="dev" size={14}/> Steam</div>
                <div className="auth-social-btn"><Icon name="discuss" size={14}/> Discord</div>
                <div className="auth-social-btn">G Google</div>
              </div>
              <div className="auth-divider"><span>or</span></div>
              */}

              {error && <div className="auth-error"><Icon name="warning" size={14}/> {error}</div>}

              <div className="auth-field">
                <label>Email address</label>
                <input className="auth-input" type="email" placeholder="your@email.com" autoComplete="email"
                  value={email} onChange={e => setEmail(e.target.value)} onKeyDown={handleKeyDown}/>
              </div>

              <div className="auth-field">
                <label>Password</label>
                <div className="auth-input-wrap">
                  <input className="auth-input" type={showPass ? "text" : "password"} placeholder="Your password"
                    autoComplete="current-password" style={{paddingRight:40}}
                    value={password} onChange={e => setPassword(e.target.value)} onKeyDown={handleKeyDown}/>
                  <div className="auth-input-icon" onClick={() => setShowPass(p => !p)}>
                    {showPass ? <Icon name="lock" size={16}/> : <Icon name="search" size={16}/>}
                  </div>
                </div>
              </div>

              <div className="auth-forgot">
                <a onClick={() => switchMode("forgot")}>Forgot password?</a>
              </div>

              <button className="auth-submit" onClick={handleSubmit} disabled={loading}>
                {loading ? <span className="auth-spinner"/> : "Sign In"}
              </button>

              <div className="auth-switch">
                New to Arden?{" "}
                <a onClick={() => switchMode("signup")}>Create an account</a>
              </div>
            </>
          )}

          {/* ── SIGN UP ── */}
          {mode === "signup" && (
            <>
              <div className="auth-form-title">Join Arden</div>
              <div className="auth-form-sub">Create your account and find your community.</div>

              {/* Social signup — hidden for now, paths kept for future */}
              {/*
              <div className="auth-social-row">
                <div className="auth-social-btn"><Icon name="dev" size={14}/> Steam</div>
                <div className="auth-social-btn"><Icon name="discuss" size={14}/> Discord</div>
                <div className="auth-social-btn">G Google</div>
              </div>
              <div className="auth-divider"><span>or</span></div>
              */}

              {error && <div className="auth-error"><Icon name="warning" size={14}/> {error}</div>}

              {/* Gamertag */}
              <div className="auth-field">
                <label>
                  Gamertag
                  {gamertag.length > 0 && gamertag.length < 3 && (
                    <span style={{marginLeft:8,color:"#ff4d6a",fontWeight:700,fontSize:11}}>Too short</span>
                  )}
                  {gamertag.length >= 3 && (
                    <span style={{marginLeft:8,color:"#00c896",fontWeight:700,fontSize:11}}>Looks good</span>
                  )}
                </label>
                <input className="auth-input" type="text" placeholder="e.g. URBN_LGND"
                  autoComplete="username"
                  value={gamertag}
                  onChange={e => setGamertag(e.target.value.replace(/[^a-zA-Z0-9_-]/g,""))}
                  onKeyDown={handleKeyDown}/>
                <div style={{fontSize:11,color:"rgba(255,255,255,.2)",marginTop:4}}>
                  Letters, numbers, underscores and hyphens only. This is your public name on Arden.
                </div>
              </div>

              {/* Email */}
              <div className="auth-field">
                <label>Email address</label>
                <input className="auth-input" type="email" placeholder="your@email.com"
                  autoComplete="email"
                  value={email} onChange={e => setEmail(e.target.value)} onKeyDown={handleKeyDown}/>
              </div>

              {/* Date of birth */}
              <div className="auth-field">
                <label>Date of birth</label>
                <div style={{display:"flex",gap:8}}>
                  <select className="auth-input" style={{flex:"0 0 72px",paddingRight:8,cursor:"pointer"}}
                    value={dobDay} onChange={e => setDobDay(e.target.value)}>
                    <option value="">DD</option>
                    {Array.from({length:31},(_,i)=>i+1).map(d=>(
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <select className="auth-input" style={{flex:1,cursor:"pointer"}}
                    value={dobMonth} onChange={e => setDobMonth(e.target.value)}>
                    <option value="">Month</option>
                    {MONTHS.map((m,i)=>(
                      <option key={m} value={i+1}>{m}</option>
                    ))}
                  </select>
                  <select className="auth-input" style={{flex:"0 0 90px",paddingRight:8,cursor:"pointer"}}
                    value={dobYear} onChange={e => setDobYear(e.target.value)}>
                    <option value="">YYYY</option>
                    {YEARS.map(y=>(
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div style={{fontSize:11,color:"rgba(255,255,255,.2)",marginTop:4}}>
                  Required for age verification. Under-18 accounts have additional safety protections.
                </div>
              </div>

              {/* Password */}
              <div className="auth-field">
                <label>
                  Password
                  {password.length > 0 && (
                    <span style={{marginLeft:8,fontWeight:700,fontSize:11,
                      color:pwColor==="weak"?"#ff4d6a":pwColor==="medium"?"#ffcc00":"#00c896"}}>
                      {pwLabel}
                    </span>
                  )}
                </label>
                <div className="auth-input-wrap">
                  <input className="auth-input" type={showPass ? "text" : "password"}
                    placeholder="Min. 6 characters" autoComplete="new-password"
                    style={{paddingRight:40}}
                    value={password} onChange={e => setPassword(e.target.value)} onKeyDown={handleKeyDown}/>
                  <div className="auth-input-icon" onClick={() => setShowPass(p => !p)}>
                    {showPass ? <Icon name="lock" size={16}/> : <Icon name="search" size={16}/>}
                  </div>
                </div>
                {password.length > 0 && (
                  <div className="auth-pw-strength" style={{marginTop:6}}>
                    {[1,2,3].map(n => (
                      <div key={n} className={`auth-pw-bar${pwStrength >= n ? " "+pwColor : ""}`}/>
                    ))}
                  </div>
                )}
              </div>

              {/* Confirm password */}
              <div className="auth-field">
                <label>
                  Confirm password
                  {confirmMatch    && <span style={{marginLeft:8,color:"#00c896",fontWeight:700,fontSize:11}}>Passwords match ✓</span>}
                  {confirmMismatch && <span style={{marginLeft:8,color:"#ff4d6a",fontWeight:700,fontSize:11}}>Doesn't match</span>}
                </label>
                <div className="auth-input-wrap">
                  <input className="auth-input"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    style={{
                      paddingRight:40,
                      borderColor: confirmMatch ? "rgba(0,200,150,.5)" : confirmMismatch ? "rgba(255,23,68,.4)" : undefined,
                      boxShadow: confirmMatch ? "0 0 0 3px rgba(0,200,150,.1)" : confirmMismatch ? "0 0 0 3px rgba(255,23,68,.08)" : undefined,
                    }}
                    value={confirmPass} onChange={e => setConfirmPass(e.target.value)} onKeyDown={handleKeyDown}/>
                  <div className="auth-input-icon" onClick={() => setShowConfirm(p => !p)}>
                    {showConfirm ? <Icon name="lock" size={16}/> : <Icon name="search" size={16}/>}
                  </div>
                </div>
              </div>

              {/* Terms */}
              {/* Terms of Service */}
              <div className="auth-check-row" onClick={() => setTosAgreed(p => !p)} style={{marginTop:4,marginBottom:10}}>
                <div className={`auth-check${tosAgreed ? " checked" : ""}`}>
                  {tosAgreed && <span style={{color:"#fff",fontSize:10,fontWeight:800}}>✓</span>}
                </div>
                <div className="auth-check-label">
                  I am 18 years of age or older, and I agree to Arden's{" "}
                  <a onClick={e => { e.stopPropagation(); setLegalDoc("tos"); }}>
                    Terms of Service
                  </a>.
                  {" "}<span style={{color:"rgba(255,255,255,.2)"}}>Required  -  Must be 18+</span>
                </div>
              </div>

              {/* Privacy Policy */}
              <div className="auth-check-row" onClick={() => setPrivAgreed(p => !p)} style={{marginBottom:18}}>
                <div className={`auth-check${privAgreed ? " checked" : ""}`}>
                  {privAgreed && <span style={{color:"#fff",fontSize:10,fontWeight:800}}>✓</span>}
                </div>
                <div className="auth-check-label">
                  I have read and agree to Arden's{" "}
                  <a onClick={e => { e.stopPropagation(); setLegalDoc("privacy"); }}>
                    Privacy Policy
                  </a>.
                  {" "}<span style={{color:"rgba(255,255,255,.2)"}}>Required</span>
                </div>
              </div>

              <button className="auth-submit" onClick={handleSubmit} disabled={loading || !agreed}>
                {loading ? <span className="auth-spinner"/> : "Create Account"}
              </button>

              <div className="auth-switch">
                Already have an account?{" "}
                <a onClick={() => switchMode("login")}>Sign in</a>
              </div>
            </>
          )}

          <div style={{marginTop:28,fontSize:11,color:"rgba(255,255,255,.15)",textAlign:"center",lineHeight:1.7}}>
            Arden is free. No ads. No selling your data.<br/>
            <a onClick={e => { e.stopPropagation(); setLegalDoc("about"); }}
              style={{color:"rgba(192,132,252,.45)",cursor:"pointer",textDecoration:"none",borderBottom:"1px solid rgba(192,132,252,.2)"}}>
              Who we are &amp; why we built this
            </a>
            {" · "}arden.gg · safety@arden.gg
          </div>
        </div>
      </div>
    </div>

    {/* Legal modal — renders on top of auth */}
    {legalDoc && (
      <LegalModal
        doc={legalDoc}
        onAgree={() => {
          if (legalDoc === "tos")     setTosAgreed(true);
          if (legalDoc === "privacy") setPrivAgreed(true);
          setLegalDoc(null);
        }}
        onClose={() => setLegalDoc(null)}
      />
    )}
  </>
  );
}

function AgeGate({ onComplete }) {
  const [day,   setDay]   = useState("");
  const [month, setMonth] = useState("");
  const [year,  setYear]  = useState("");
  // steps: dob | needsParent | parentSetup | parentDone | junior16to17 | done
  const [step,  setStep]  = useState("dob");
  // parent form state
  const [parentFirst, setParentFirst] = useState("");
  const [parentLast,  setParentLast]  = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [parentPass,  setParentPass]  = useState("");
  const [childName,   setChildName]   = useState("");
  const [agreed,      setAgreed]      = useState(false);
  const [sending,     setSending]     = useState(false);
  const [sent,        setSent]        = useState(false);
  const [childAge,    setChildAge]    = useState(null);

  // -- 16-17 verification state (must be at top level  -  Rules of Hooks) --
  const [v16Step,        setV16Step]        = useState("info");
  const [v16ParentFirst, setV16ParentFirst] = useState("");
  const [v16ParentLast,  setV16ParentLast]  = useState("");
  const [v16ParentEmail, setV16ParentEmail] = useState("");
  const [v16ParentPhone, setV16ParentPhone] = useState("");
  const [v16ChildName,   setV16ChildName]   = useState("");
  const [v16Agreed,      setV16Agreed]      = useState(false);
  const [v16SmsCode,     setV16SmsCode]     = useState(["","","","","",""]);
  const [v16SmsError,    setV16SmsError]    = useState(false);
  const [v16SmsSent,     setV16SmsSent]     = useState(false);
  const [v16Sending,     setV16Sending]     = useState(false);
  const [v16CoolHours,   setV16CoolHours]   = useState(24);
  const smsRefs = [useRef(),useRef(),useRef(),useRef(),useRef(),useRef()];

  const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const YEARS  = Array.from({length:100},(_,i)=>2025-i);

  const handleContinue = () => {
    if (!day || !month || !year) return;
    const dob = new Date(parseInt(year), MONTHS.indexOf(month), parseInt(day));
    const now = new Date();
    const age = now.getFullYear() - dob.getFullYear() -
      (now < new Date(now.getFullYear(), dob.getMonth(), dob.getDate()) ? 1 : 0);
    setChildAge(age);
    if (age < 16)        setStep("needsParent");  // 0-15: parent MUST sign up
    else if (age < 18)   setStep("junior16to17"); // 16-17: junior mode, notified only
    else                 onComplete({ age, isHaven: false, dob });
  };

  const handleParentSubmit = () => {
    if (!parentFirst||!parentLast||!parentEmail||!childName||!agreed) return;
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1200);
  };

  // -- UNDER 16: parent required ---------------------
  if (step === "needsParent") return (
    <div className="age-gate">
      <div className="age-gate-card">
        <div className="age-gate-header">
          <div className="age-gate-logo" style={{background:"linear-gradient(135deg,var(--g),var(--a))"}}>A</div>
          <div className="age-gate-title"><Icon name="safety" size={24}/> A parent needs to join first <Icon name="safety" size={16}/></div>
          <div className="age-gate-sub">
            For users {childAge < 13 ? "under 13" : "15 and under"}, a parent or guardian must create the account and manage it through our Parent Dashboard. Your child can use their Arden Shield profile once you're set up.
          </div>
        </div>
        <div className="age-gate-body">
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {[
              ["👨‍👩‍👧","You're in control","You approve who your child follows, what communities they join, and what they can see."],
              ["📊","Full dashboard","See every clip posted, discussion joined, and interaction in real time."],
              ["🔔","Live alerts","Get notified if anything is flagged or reported involving your child's account."],
              ["🎂","Automatic handover","When your child turns 18, we'll email you to decide whether to hand over full account control."],
            ].map(([icon,title,desc])=>(
              <div key={title} style={{display:"flex",gap:10,padding:"10px 12px",background:T.card,border:`1px solid ${T.border}`,borderRadius:10,alignItems:"flex-start"}}>
                <span style={{fontSize:20,flexShrink:0}}>{icon}</span>
                <div>
                  <div style={{fontSize:13,fontWeight:700,marginBottom:2}}>{title}</div>
                  <div style={{fontSize:11,color:T.textDim,lineHeight:1.5}}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="age-gate-footer">
          <button className="btn btn-primary" style={{justifyContent:"center",background:"linear-gradient(135deg,var(--g),var(--a))",color:"#000"}}
            onClick={()=>setStep("parentSetup")}>
            👨‍👩‍👧 Set Up Parent Account
          </button>
          <button className="btn btn-ghost" style={{justifyContent:"center",fontSize:12}} onClick={()=>setStep("dob")}>← Back</button>
        </div>
      </div>
    </div>
  );

  // -- PARENT REGISTRATION FORM ---------------------
  if (step === "parentSetup") return (
    <div className="age-gate" style={{alignItems:"flex-start",overflowY:"auto",paddingTop:40,paddingBottom:40}}>
      <div className="age-gate-card" style={{maxWidth:520}}>
        <div className="age-gate-header">
          <div className="age-gate-logo">A</div>
          <div className="age-gate-title">Parent / Guardian Registration</div>
          <div className="age-gate-sub">Create your parent account. This gives you the Parent Dashboard and full control over your child's Arden experience.</div>
        </div>
        {!sent ? (
          <>
            <div className="age-gate-body" style={{paddingBottom:0}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
                <div>
                  <label className="age-gate-label">Your first name</label>
                  <input className="form-input" placeholder="First name" value={parentFirst} onChange={e=>setParentFirst(e.target.value)}/>
                </div>
                <div>
                  <label className="age-gate-label">Your last name</label>
                  <input className="form-input" placeholder="Last name" value={parentLast} onChange={e=>setParentLast(e.target.value)}/>
                </div>
              </div>
              <div style={{marginBottom:12}}>
                <label className="age-gate-label">Your email address</label>
                <input className="form-input" type="email" placeholder="parent@email.com" value={parentEmail} onChange={e=>setParentEmail(e.target.value)}/>
              </div>
              <div style={{marginBottom:12}}>
                <label className="age-gate-label">Mobile number (for alerts)</label>
                <input className="form-input" type="tel" placeholder="+44 7700 000000" value={parentPhone} onChange={e=>setParentPhone(e.target.value)}/>
                <div className="form-hint">Optional  -  used only for urgent safety alerts</div>
              </div>
              <div style={{marginBottom:12}}>
                <label className="age-gate-label">Create a password for your parent account</label>
                <input className="form-input" type="password" placeholder="Minimum 10 characters" value={parentPass} onChange={e=>setParentPass(e.target.value)}/>
              </div>
              <div style={{borderTop:`1px solid ${T.border}`,paddingTop:16,marginTop:4,marginBottom:12}}>
                <div style={{fontSize:12,fontWeight:700,color:T.textMid,marginBottom:10,letterSpacing:.3}}>Your child's account</div>
                <div style={{marginBottom:10}}>
                  <label className="age-gate-label">Child's display name (gamertag)</label>
                  <input className="form-input" placeholder="e.g. LittleDragon_23" value={childName} onChange={e=>setChildName(e.target.value)}/>
                  <div className="form-hint">This is how they'll appear on Arden</div>
                </div>
                <div style={{background:T.accentLo,border:`1px solid ${T.accent}30`,borderRadius:10,padding:"10px 13px",fontSize:12,color:T.textMid,lineHeight:1.6,marginBottom:12}}>
                  Your child's account will start in <strong style={{color:T.green}}>Arden Shield mode</strong>  -  content filtered, DMs restricted to mutual follows only, all communities moderated. You can adjust these settings at any time from your Parent Dashboard.
                </div>
                <div style={{display:"flex",gap:9,alignItems:"flex-start",cursor:"pointer"}} onClick={()=>setAgreed(!agreed)}>
                  <div style={{width:18,height:18,borderRadius:5,border:`2px solid ${agreed?T.green:T.border}`,background:agreed?T.green:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1,transition:"all .13s"}}>
                    {agreed && <span style={{fontSize:11,color:"#000",fontWeight:800}}>✓</span>}
                  </div>
                  <div style={{fontSize:12,color:T.textDim,lineHeight:1.6}}>
                    I confirm I am a parent or legal guardian of the child named above. I have read and agree to Arden's <span style={{color:T.accent}}>Child Safety Policy</span>, <span style={{color:T.accent}}>Terms of Service</span>, and <span style={{color:T.accent}}>Privacy Policy</span>. I understand that Arden Shield mode will apply to my child's account.
                  </div>
                </div>
              </div>
            </div>
            <div className="age-gate-footer">
              <button
                className="btn btn-primary" style={{justifyContent:"center"}}
                disabled={!parentFirst||!parentLast||!parentEmail||!childName||!agreed||sending}
                onClick={handleParentSubmit}>
                {sending ? "Creating accounts..." : "✓ Create Parent & Child Accounts"}
              </button>
              <button className="btn btn-ghost" style={{justifyContent:"center",fontSize:12}} onClick={()=>setStep("needsParent")}>← Back</button>
              <div className="age-gate-legal">
                Arden complies with COPPA, UK Children's Code, and the EU DSA. We will never share your child's data with third parties.
              </div>
            </div>
          </>
        ) : (
          // -- SUCCESS STATE -------------------------
          <div className="age-blocked" style={{paddingTop:28}}>
            <div className="age-blocked-emoji"><Icon name="check" size={48}/></div>
            <div className="age-blocked-title">Accounts created!</div>
            <div className="age-blocked-desc">
              We've sent a verification email to <strong style={{color:T.accent}}>{parentEmail}</strong>. Confirm it to activate your Parent Dashboard and your child's Arden Shield account.
            </div>
            <div style={{background:T.greenLo,border:`1px solid ${T.green}44`,borderRadius:10,padding:"12px 14px",marginBottom:14,fontSize:12,color:T.textMid,lineHeight:1.6}}>
              <strong style={{color:T.green}}>Your child's account:</strong> <span style={{fontWeight:700}}>{childName}</span> is ready in Arden Shield mode. They can start exploring Arden once you confirm your email.
            </div>
            <button className="btn btn-primary" style={{width:"100%",justifyContent:"center",background:"linear-gradient(135deg,var(--g),var(--a))",color:"#000"}}
              onClick={()=>onComplete({isHaven:true,isParent:true,childName,parentEmail})}>
              Enter Parent Dashboard →
            </button>
          </div>
        )}
      </div>
    </div>
  );


  const handleV16InfoSubmit = () => {
    if (!v16ParentFirst||!v16ParentLast||!v16ParentEmail||!v16ParentPhone||!v16ChildName||!v16Agreed) return;
    setV16Sending(true);
    setTimeout(() => { setV16Sending(false); setV16SmsSent(true); setV16Step("smsVerify"); }, 1100);
  };

  const handleV16SmsInput = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...v16SmsCode]; next[i] = val;
    setV16SmsCode(next); setV16SmsError(false);
    if (val && i < 5) smsRefs[i+1].current?.focus();
    // Auto-submit when all 6 digits entered
    if (val && i === 5 && next.every(d => d)) {
      const code = next.join("");
      // Demo: accept "123456" as valid, anything else as invalid
      setTimeout(() => {
        if (code === "123456") { setV16Step("cooling"); }
        else { setV16SmsError(true); setV16SmsCode(["","","","","",""]); smsRefs[0].current?.focus(); }
      }, 300);
    }
  };

  const handleV16SmsKeyDown = (i, e) => {
    if (e.key === "Backspace" && !v16SmsCode[i] && i > 0) smsRefs[i-1].current?.focus();
  };

  const VSTEPS_16 = [
    { label:"Parent Info", id:"info" },
    { label:"SMS Verify",  id:"smsVerify" },
    { label:"24hr Review", id:"cooling" },
  ];

  const StepIndicator = ({ current }) => (
    <div className="verify-steps">
      {VSTEPS_16.map((s,i) => {
        const done   = VSTEPS_16.findIndex(x=>x.id===current) > i;
        const active = s.id === current;
        return (
          <React.Fragment key={s.id}>
            {i > 0 && <div className="vstep-connector"/>}
            <div className={`vstep ${done?"done":active?"active":"pending"}`}>
              <div className="vstep-num">{done?"✓":i+1}</div>
              <span>{s.label}</span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );

  if (step === "junior16to17") {

    // -- STEP 1: Parent info ------------------------
    if (v16Step === "info") return (
      <div className="age-gate" style={{alignItems:"flex-start",overflowY:"auto",paddingTop:40,paddingBottom:40}}>
        <div className="age-gate-card" style={{maxWidth:520}}>
          <div className="age-gate-header">
            <div className="age-gate-logo" style={{background:"linear-gradient(135deg,var(--g),var(--a))"}}>A</div>
            <div className="age-gate-title">Arden Shield  -  Parent Verification</div>
            <div className="age-gate-sub">
              You're {childAge}  -  Arden Shield mode keeps you safe. We need your parent or guardian to verify their details before your account activates.
            </div>
          </div>
          <div className="age-gate-body" style={{paddingBottom:0}}>
            <StepIndicator current="info"/>

            <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:11,padding:"12px 14px",marginBottom:14}}>
              <div style={{fontSize:11,fontWeight:700,color:T.textMid,marginBottom:8,textTransform:"uppercase",letterSpacing:1}}>What we verify and why</div>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {[
                  ["📧","Email address","Confirmation link sent  -  parent must click to approve"],
                  ["📱","Mobile number","One-time SMS code sent to confirm it's a real parent device"],
                  ["⏱️","24-hour cooling period","Account activates 24 hours after SMS confirmation  -  gives parents time to cancel if needed"],
                ].map(([ic,title,desc])=>(
                  <div key={title} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                    <span style={{fontSize:15,flexShrink:0}}>{ic}</span>
                    <div>
                      <span style={{fontSize:12,fontWeight:700}}>{title}  -  </span>
                      <span style={{fontSize:12,color:T.textDim}}>{desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
              <div>
                <label className="age-gate-label">Parent first name</label>
                <input className="form-input" placeholder="First name" value={v16ParentFirst} onChange={e=>setV16ParentFirst(e.target.value)}/>
              </div>
              <div>
                <label className="age-gate-label">Parent last name</label>
                <input className="form-input" placeholder="Last name" value={v16ParentLast} onChange={e=>setV16ParentLast(e.target.value)}/>
              </div>
            </div>
            <div style={{marginBottom:10}}>
              <label className="age-gate-label">Parent email address</label>
              <input className="form-input" type="email" placeholder="parent@email.com" value={v16ParentEmail} onChange={e=>setV16ParentEmail(e.target.value)}/>
              <div className="form-hint">A confirmation link will be emailed here</div>
            </div>
            <div style={{marginBottom:10}}>
              <label className="age-gate-label">Parent mobile number</label>
              <input className="form-input" type="tel" placeholder="+44 7700 000000" value={v16ParentPhone} onChange={e=>setV16ParentPhone(e.target.value)}/>
              <div className="form-hint">A 6-digit SMS code will be sent to confirm this is a real parent device</div>
            </div>
            <div style={{marginBottom:14}}>
              <label className="age-gate-label">Your gamertag (display name)</label>
              <input className="form-input" placeholder="e.g. ShadowPlayer_16" value={v16ChildName} onChange={e=>setV16ChildName(e.target.value)}/>
            </div>
            <div style={{display:"flex",gap:9,alignItems:"flex-start",cursor:"pointer",marginBottom:4}} onClick={()=>setV16Agreed(!v16Agreed)}>
              <div style={{width:18,height:18,borderRadius:5,border:`2px solid ${v16Agreed?T.green:T.border}`,background:v16Agreed?T.green:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1,transition:"all .13s"}}>
                {v16Agreed && <span style={{fontSize:11,color:"#000",fontWeight:800}}>✓</span>}
              </div>
              <div style={{fontSize:12,color:T.textDim,lineHeight:1.6}}>
                I am a parent or guardian of this user. I consent to them using Arden in Arden Shield mode and agree to <span style={{color:T.accent}}>Arden's Child Safety Policy</span> and <span style={{color:T.accent}}>Terms of Service</span>.
              </div>
            </div>
          </div>
          <div className="age-gate-footer">
            <button className="btn btn-primary" style={{justifyContent:"center"}}
              disabled={!v16ParentFirst||!v16ParentLast||!v16ParentEmail||!v16ParentPhone||!v16ChildName||!v16Agreed||v16Sending}
              onClick={handleV16InfoSubmit}>
              {v16Sending ? "Sending SMS code..." : "Send Verification Code →"}
            </button>
            <button className="btn btn-ghost" style={{justifyContent:"center",fontSize:12}} onClick={()=>setStep("dob")}>← Back</button>
            <div className="age-gate-legal">
              We will send a 6-digit SMS code to the mobile number provided. Standard message rates may apply.
            </div>
          </div>
        </div>
      </div>
    );

    // -- STEP 2: SMS code verification --------------
    if (v16Step === "smsVerify") return (
      <div className="age-gate">
        <div className="age-gate-card" style={{maxWidth:460}}>
          <div className="age-gate-header">
            <div className="age-gate-logo" style={{background:"linear-gradient(135deg,var(--g),var(--a))"}}>A</div>
            <div className="age-gate-title">Verify parent's mobile</div>
            <div className="age-gate-sub">
              We've sent a 6-digit code to <strong style={{color:T.accent}}>{v16ParentPhone || "+44 *** *** ****"}</strong>. The parent must enter it here to confirm their number.
            </div>
          </div>
          <div className="age-gate-body">
            <StepIndicator current="smsVerify"/>

            <div style={{textAlign:"center",marginBottom:18}}>
              <div style={{fontSize:12,color:T.textDim,marginBottom:6}}>Enter the 6-digit code</div>
              <div className="sms-code-row">
                {v16SmsCode.map((d,i)=>(
                  <input
                    key={i} ref={smsRefs[i]}
                    className={`sms-digit${d?" filled":""}`}
                    value={d} maxLength={1} inputMode="numeric"
                    onChange={e=>handleV16SmsInput(i,e.target.value)}
                    onKeyDown={e=>handleV16SmsKeyDown(i,e)}
                    style={v16SmsError?{borderColor:T.red,background:T.redLo}:undefined}
                  />
                ))}
              </div>
              {v16SmsError && (
                <div style={{fontSize:12,color:T.red,marginTop:6,fontWeight:600}}>
                  ✕ Incorrect code  -  please try again
                </div>
              )}
              <div style={{fontSize:11,color:T.textDim,marginTop:8}}>
                Demo: enter <strong style={{color:T.accent,fontFamily:"'JetBrains Mono',monospace"}}>1 2 3 4 5 6</strong> to continue
              </div>
            </div>

            <div style={{background:T.accentLo,border:`1px solid ${T.accent}30`,borderRadius:10,padding:"10px 13px",marginBottom:10}}>
              <div style={{fontSize:12,color:T.textMid,lineHeight:1.6}}>
                <Icon name="messages" size={36}/> A confirmation email has also been sent to <strong style={{color:T.accent}}>{v16ParentEmail}</strong>. The parent must click that link too  -  both confirmations are required.
              </div>
            </div>

            <div style={{display:"flex",gap:6,justifyContent:"center",flexWrap:"wrap"}}>
              <span className="verify-method-badge vmb-pending"><Icon name="support" size={12}/> SMS pending</span>
              <span className="verify-method-badge vmb-pending"><Icon name="messages" size={12}/> Email pending</span>
              <span className="verify-method-badge vmb-required">⏱️ 24h review pending</span>
            </div>
          </div>
          <div className="age-gate-footer">
            <button className="btn btn-ghost" style={{justifyContent:"center",fontSize:12}} onClick={()=>{setV16SmsCode(["","","","","",""]); setV16SmsError(false);}}>
              Resend code
            </button>
            <button className="btn btn-ghost" style={{justifyContent:"center",fontSize:12}} onClick={()=>setV16Step("info")}>
              ← Change details
            </button>
            <div className="age-gate-legal">
              Both SMS and email confirmation are required before the account activates.
            </div>
          </div>
        </div>
      </div>
    );

    // -- STEP 3: Cooling-off period -----------------
    if (v16Step === "cooling") return (
      <div className="age-gate">
        <div className="age-gate-card" style={{maxWidth:460}}>
          <div className="age-gate-header">
            <div className="age-gate-logo" style={{background:"linear-gradient(135deg,var(--g),var(--a))"}}>A</div>
            <div className="age-gate-title">Almost there  -  24-hour review</div>
            <div className="age-gate-sub">
              SMS confirmed ✓. Your parent's account is now in a 24-hour review window before your Arden Shield access activates.
            </div>
          </div>
          <div className="age-gate-body">
            <StepIndicator current="cooling"/>

            <div className="pending-card">
              <div className="pending-pulse">⏳</div>
              <div style={{textAlign:"center",marginBottom:14}}>
                <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:17,marginBottom:4}}>Account activates in</div>
                <div className="cooling-timer">
                  {[["23","Hrs"],["47","Min"],["12","Sec"]].map(([n,l])=>(
                    <div key={l} className="ct-unit"><div className="ct-num">{n}</div><div className="ct-lbl">{l}</div></div>
                  ))}
                </div>
                <div style={{fontSize:12,color:T.textDim,lineHeight:1.6}}>
                  This window lets your parent review the setup and cancel if needed.
                </div>
              </div>

              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {[
                  {method:"📱 SMS confirmation",     status:"vmb-confirmed", label:"Confirmed"},
                  {method:"📧 Email confirmation",   status:"vmb-pending",   label:"Awaiting click"},
                  {method:"⏱️ 24-hour review window",status:"vmb-pending",   label:"In progress"},
                  {method:"🛡️ Parent Dashboard",     status:"vmb-pending",   label:"Activates after review"},
                ].map(m=>(
                  <div key={m.method} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${T.border}88`}}>
                    <span style={{fontSize:12,color:T.textMid}}>{m.method}</span>
                    <span className={`verify-method-badge ${m.status}`}>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="age-gate-footer">
            <div style={{background:T.goldLo,border:`1px solid ${T.gold}33`,borderRadius:10,padding:"10px 13px",fontSize:12,color:T.textMid,lineHeight:1.6}}>
              <Icon name="check" size={18}/> You're all set  -  we'll send <strong style={{color:T.accent}}>{v16ParentEmail}</strong> when your account is ready. You'll also receive a welcome email with your Arden Shield profile details.
            </div>
            <button className="btn btn-primary" style={{justifyContent:"center",background:"linear-gradient(135deg,var(--g),var(--a))",color:"#000"}}
              onClick={()=>onComplete({isHaven:true,isParent:true,childName:v16ChildName,parentEmail:v16ParentEmail})}>
              ✓ Got it  -  I'll check back later
            </button>
            <div className="age-gate-legal">
              Your parent can cancel access during this window by clicking the link in their confirmation email.
            </div>
          </div>
        </div>
      </div>
    );
  } // end junior16to17

  // -- DEFAULT: DOB ENTRY ----------------------------
  return (
    <div className="age-gate">
      <div className="age-gate-card">
        <div className="age-gate-header">
          <div className="age-gate-logo">A</div>
          <div className="age-gate-title">Welcome to Arden</div>
          <div className="age-gate-sub">Before you enter the Arden, we need to confirm your age. This keeps Arden a safe and appropriate space for everyone.</div>
        </div>
        <div className="age-gate-body">
          <label className="age-gate-label">Your date of birth</label>
          <div className="age-gate-dob">
            <select className="age-gate-select" value={day} onChange={e=>setDay(e.target.value)}>
              <option value="">Day</option>
              {Array.from({length:31},(_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}
            </select>
            <select className="age-gate-select" style={{flex:2}} value={month} onChange={e=>setMonth(e.target.value)}>
              <option value="">Month</option>
              {MONTHS.map(m=><option key={m} value={m}>{m}</option>)}
            </select>
            <select className="age-gate-select" style={{flex:1.5}} value={year} onChange={e=>setYear(e.target.value)}>
              <option value="">Year</option>
              {YEARS.map(y=><option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"11px 13px",marginBottom:8}}>
            <div style={{fontSize:11,fontWeight:700,color:T.textMid,marginBottom:6}}>What happens based on your age:</div>
            {[
              ["15 and under",  "A parent or guardian sets up your account and manages a Parent Dashboard","#00f5a0"],
              ["16 - 17",       "Arden Shield mode  -  safe defaults, content filtered, DMs restricted",     "#00e5ff"],
              ["18 and over",   "Full Arden access  -  all features, communities, and content",           "#9d6eff"],
            ].map(([label,desc,color])=>(
              <div key={label} style={{display:"flex",gap:8,marginBottom:6,alignItems:"flex-start"}}>
                <span style={{fontSize:11,fontWeight:700,color,flexShrink:0,minWidth:90}}>{label}</span>
                <span style={{fontSize:11,color:T.textDim,lineHeight:1.5}}>{desc}</span>
              </div>
            ))}
          </div>
          <div className="age-gate-notice"><Icon name="lock" size={14}/> We do not store your exact date of birth. It is used only to route you to the correct Arden experience.</div>
        </div>
        <div className="age-gate-footer">
          <button className="btn btn-primary" style={{justifyContent:"center"}} disabled={!day||!month||!year} onClick={handleContinue}>
            Continue to Arden →
          </button>
          <div className="age-gate-legal">
            By continuing you agree to our Terms of Service and Privacy Policy. Arden complies with COPPA, UK Children's Code, and EU DSA.
          </div>
        </div>
      </div>
    </div>
  );
}

// ===================================================
//  18TH BIRTHDAY HANDOVER MODAL
// ===================================================
function BirthdayHandoverModal({ childName, parentEmail, onClose, onHandover }) {
  const [choice, setChoice] = useState(null); // "hand" | "keep" | "discuss"
  const [done,   setDone]   = useState(false);

  const submit = () => {
    if (!choice) return;
    setDone(true);
    if (choice === "hand") setTimeout(() => { onHandover(); onClose(); }, 2200);
    else setTimeout(onClose, 2200);
  };

  if (done) return (
    <div className="birthday-modal">
      <div className="birthday-card">
        <div className="birthday-header">
          <div className="birthday-emoji">{choice==="hand" ? <Icon name="check" size={36}/> : <Icon name="safety" size={36}/>}</div>
          <div className="birthday-title">{choice==="hand"?"Account handed over!":"Settings updated"}</div>
          <div className="birthday-sub" style={{color:T.textMid}}>
            {choice==="hand"
              ? `${childName}'s account is now fully theirs. Your Parent Dashboard access has ended. Thanks for keeping them safe on Arden.`
              : choice==="keep"
              ? "You've chosen to keep Parent Dashboard access active. Nothing has changed  -  your child's account remains linked to yours."
              : `We've emailed ${parentEmail} with a link to schedule a conversation with our Family Support team.`}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="birthday-modal">
      <div className="birthday-card">
        <div className="birthday-header">
          <div className="birthday-emoji"><Icon name="ranks" size={48}/></div>
          <div className="birthday-title">{childName} has turned 18</div>
          <div className="birthday-sub">
            Your child has reached adulthood. Arden is asking what you'd like to do with their account now that they're 18. There is no rush  -  you can decide whenever you're ready.
          </div>
        </div>
        <div className="birthday-body">
          <div style={{fontSize:12,color:T.textDim,marginBottom:14,lineHeight:1.6}}>
            An email has also been sent to <strong style={{color:T.accent}}>{parentEmail}</strong> and a notification sent to {childName}'s account. Choose what happens next:
          </div>
          {[
            {
              id:"hand", icon:"shop",
              title:"Hand over full access",
              desc:`Transfer ${childName}'s account to them completely. They get full adult access. Your Parent Dashboard closes. All their clips, achievements, and communities stay intact.`,
            },
            {
              id:"keep", icon:"safety",
              title:"Keep Parent Dashboard active",
              desc:`${childName} keeps their account but you retain dashboard visibility. They'll be notified you've chosen to maintain oversight  -  they can request removal at any time.`,
            },
            {
              id:"discuss", icon:"discuss",
              title:"Talk to our Family Support team",
              desc:"Not sure? Our team can walk you through options, answer questions about the handover process, and help you decide what's right for your family.",
            },
          ].map(opt=>(
            <div key={opt.id} className={`birthday-option${choice===opt.id?" selected":""}`} onClick={()=>setChoice(opt.id)}>
              <div className="bo-icon">{opt.icon}</div>
              <div>
                <div className="bo-title">{opt.title}</div>
                <div className="bo-desc">{opt.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="birthday-footer">
          <button className="btn btn-primary" style={{justifyContent:"center"}} disabled={!choice} onClick={submit}>
            Confirm Decision
          </button>
          <button className="btn btn-ghost" style={{justifyContent:"center",fontSize:12}} onClick={onClose}>
            Decide later  -  remind me tomorrow
          </button>
          <div style={{fontSize:11,color:T.textDim,textAlign:"center",lineHeight:1.6}}>
            You can change this decision at any time from your Parent Dashboard settings. {childName} has been notified that this decision is pending.
          </div>
        </div>
      </div>
    </div>
  );
}

// ===================================================
//  PARENT DASHBOARD PAGE
// ===================================================
function ParentDashboard({ childName = "LittleDragon_23", parentEmail = "parent@email.com", onHandover, navigate }) {
  const [controls, setControls] = useState({
    contentFilter:  true,
    dmRestricted:   true,
    modQueue:       true,
    alertsEmail:    true,
    alertsSMS:      false,
    allowTeen:      false,
    communityAppr:  true,
  });
  const [showBirthday, setShowBirthday] = useState(false);
  const toggle = (key) => setControls(p => ({...p, [key]: !p[key]}));

  // child's current age (demo: 15 years, 347 days)
  const CHILD_AGE = 15;
  const DAYS_TO_18 = Math.round((18 - CHILD_AGE) * 365.25 - 347);
  const AGE_PCT = Math.round((CHILD_AGE / 18) * 100);

  const ACTIVITY = [
    { icon:"feed", title:"Posted a clip: \"Apex ranked win  -  diamond push\"", meta:"Clips Feed . Apex Legends", time:"2h ago" },
    { icon:"discuss", title:"Commented on a discussion about Elden Ring DLC builds", meta:"Discussions . Elden Ring", time:"5h ago" },
    { icon:"spaces", title:"Joined community: FromSoftware Fans",                  meta:"Communities", time:"Yesterday" },
    { icon:"wayfinder", title:"Asked ArdenGuide: \"Best Apex ranked tips for Diamond\"",meta:"ArdenGuide", time:"Yesterday" },
    { icon:"ranks",  title:"Achievement unlocked: First Blood",                    meta:"Progression . +50 AP", time:"2d ago" },
    { icon:"ranks", title:"Reached rank #4 in community leaderboard",             meta:"Apex IGL Academy", time:"3d ago" },
  ];

  const FLAGGED = [
    { icon:"⚑", title:"Comment flagged by automated filter", detail:"Mild language  -  reviewed & cleared", status:"cleared", time:"1d ago" },
  ];

  const CTRL_ROWS = [
    { key:"contentFilter",  title:"Content filter",          desc:"Blocks mature and 18+ content across all feeds and communities" },
    { key:"allowTeen",      title:"Allow Teen-rated content", desc:"Permit Teen-rated communities and posts (mild violence, some language)" },
    { key:"dmRestricted",   title:"Restricted DMs",          desc:"Messages only allowed from mutual follows  -  no strangers" },
    { key:"communityAppr",  title:"Community approval",       desc:"Notify you before your child joins a new community" },
    { key:"modQueue",       title:"Moderation visibility",    desc:"Flag any content reported involving your child's account" },
    { key:"alertsEmail",    title:"Email alerts",             desc:"Receive email summaries of activity and any safety flags" },
    { key:"alertsSMS",      title:"SMS alerts (urgent only)", desc:"Text message for child safety reports only  -  requires verified number" },
  ];

  return (
    <>
      {showBirthday && (
        <BirthdayHandoverModal
          childName={childName} parentEmail={parentEmail}
          onClose={()=>setShowBirthday(false)}
          onHandover={()=>{ onHandover && onHandover(); setShowBirthday(false); }}
        />
      )}
      <div className="pd-shell">
        <div className="pd-main">

          {/* hero */}
          <div className="pd-hero">
            <div className="pd-hero-grid"/><div className="pd-hero-glow"/>
            <div className="pd-hero-content">
              <div className="pd-child-avatar">RZ</div>
              <div className="pd-hero-info">
                <div className="pd-child-name">{childName}</div>
                <div className="pd-child-sub">Age {CHILD_AGE} · Arden Shield . Linked to your account</div>
                <div className="pd-tags">
                  <span className="pd-tag" style={{color:T.green,borderColor:T.green+"44",background:T.greenLo}}><Icon name="safety" size={12}/> Protected</span>
                  <span className="pd-tag" style={{color:T.accent,borderColor:T.accent+"44",background:T.accentLo}}>Arden Shield</span>
                  <span className="pd-tag" style={{color:T.gold,borderColor:T.gold+"44",background:T.goldLo}}>Level 8</span>
                </div>
              </div>
              <div style={{display:"flex",gap:8,flexShrink:0}}>
                <button className="btn btn-ghost btn-sm" onClick={()=>navigate("safety")}>Safety Centre</button>
                <button className="btn btn-primary btn-sm" onClick={()=>setShowBirthday(true)}>🎂 Test Handover</button>
              </div>
            </div>
          </div>

          {/* age to 18 progress bar */}
          <div className="pd-age-bar" style={{margin:"20px 28px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14}}>Journey to Adulthood</div>
              <div style={{fontSize:11,color:T.gold,fontWeight:700,fontFamily:"'JetBrains Mono',monospace"}}>{DAYS_TO_18} days until 18th birthday</div>
            </div>
            <div className="pd-age-progress"><div className="pd-age-fill" style={{width:`${AGE_PCT}%`}}/></div>
            <div className="pd-age-labels"><span>Born</span><span>Age {CHILD_AGE} now</span><span>18 →</span></div>
            <div style={{marginTop:10,padding:"9px 12px",background:T.goldLo,border:`1px solid ${T.gold}33`,borderRadius:8,fontSize:12,color:T.textMid,lineHeight:1.6}}>
              🎂 When {childName} turns 18, we'll email you at <strong style={{color:T.accent}}>{parentEmail}</strong> to decide whether to hand over full account control to them.
            </div>
          </div>

          {/* stats */}
          <div className="pd-stats-grid">
            {[
              ["12","Clips Posted",T.accent],["48","Discussions",T.purple],
              ["3","Communities",T.green],["8","Achievements",T.gold],
              ["0","Reports Filed",T.red],["34h","Time on Platform",T.textMid],
            ].map(([n,l,c])=>(
              <div key={l} className="pd-stat-card">
                <div className="pd-stat-num" style={{color:c}}>{n}</div>
                <div className="pd-stat-lbl">{l}</div>
              </div>
            ))}
          </div>

          {/* recent activity */}
          <div className="pd-section">
            <div className="pd-section-title">Recent Activity</div>
            {ACTIVITY.map((a,i)=>(
              <div key={i} className="pd-activity-row">
                <div className="pd-act-icon"><Icon name={a.icon} size={18}/></div>
                <div className="pd-act-info">
                  <div className="pd-act-title">{a.title}</div>
                  <div className="pd-act-meta">{a.meta}</div>
                </div>
                <div className="pd-act-time">{a.time}</div>
              </div>
            ))}
          </div>

          {/* flagged content */}
          <div className="pd-section">
            <div className="pd-section-title">Safety Flags</div>
            {FLAGGED.length > 0 ? FLAGGED.map((f,i)=>(
              <div key={i} className="pd-activity-row">
                <div className="pd-act-icon"><Icon name={f.icon} size={18}/></div>
                <div className="pd-act-info">
                  <div className="pd-act-title">{f.title}</div>
                  <div className="pd-act-meta">{f.detail}</div>
                </div>
                <div style={{fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:5,background:T.greenLo,color:T.green,border:`1px solid ${T.green}33`,flexShrink:0}}>
                  {f.status.toUpperCase()}
                </div>
              </div>
            )) : (
              <div style={{padding:"16px 0",textAlign:"center",color:T.textDim,fontSize:13}}>
                ✓ No safety flags this month
              </div>
            )}
          </div>

          {/* parental controls */}
          <div className="pd-section">
            <div className="pd-section-title">Parental Controls</div>
            <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:13,padding:"4px 16px"}}>
              {CTRL_ROWS.map(({key,title,desc})=>(
                <div key={key} className="pd-control-row">
                  <div className="pd-ctrl-info">
                    <div className="pd-ctrl-title">{title}</div>
                    <div className="pd-ctrl-desc">{desc}</div>
                  </div>
                  <button className={`pd-toggle ${controls[key]?"on":"off"}`} onClick={()=>toggle(key)}/>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* aside */}
        <div className="pd-aside">

          {/* handover countdown */}
          <div className="pd-aside-sec">
            <div className="pd-aside-title">18th Birthday Handover</div>
            <div className="handover-card">
              <div className="handover-glow"/>
              <div className="handover-title">🎂 {DAYS_TO_18} days remaining</div>
              <div className="handover-desc">When {childName} turns 18 you'll receive an email asking if you'd like to hand over full account control.</div>
              <div className="handover-countdown">
                {[
                  [Math.floor(DAYS_TO_18/365),"Yrs"],
                  [Math.floor((DAYS_TO_18%365)/30),"Mo"],
                  [DAYS_TO_18%30,"Days"],
                ].map(([n,l])=>(
                  <div key={l} className="hc-unit"><div className="hc-num">{n}</div><div className="hc-lbl">{l}</div></div>
                ))}
              </div>
              <button className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={()=>setShowBirthday(true)}>
                Preview handover →
              </button>
            </div>
          </div>

          {/* child's communities */}
          <div className="pd-aside-sec">
            <div className="pd-aside-title">Communities Joined</div>
            {[
              {emoji:"🎯",name:"Apex IGL Academy",members:"12.4K",rating:"cr-all"},
              {emoji:"🌌",name:"Destiny Builders",members:"34.1K",rating:"cr-all"},
              {emoji:"safety",name:"FromSoftware Fans",members:"88.2K",rating:"cr-teen"},
            ].map((c,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:9,padding:"8px 0",borderBottom:`1px solid ${T.border}88`}}>
                <span style={{fontSize:18}}>{c.emoji}</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</div>
                  <div style={{fontSize:10,color:T.textDim}}>{c.members} members</div>
                </div>
                <span className={`content-rating ${c.rating}`}>{c.rating==="cr-all"?"ALL AGES":"TEEN"}</span>
              </div>
            ))}
          </div>

          {/* who they follow */}
          <div className="pd-aside-sec">
            <div className="pd-aside-title">Following (12)</div>
            {[
              {av:"KF",bg:"linear-gradient(135deg,#d97706,#ffcc00)",name:"KiraFlames",role:"Creator"},
              {av:"VS",bg:"linear-gradient(135deg,#f87171,#9d6eff)",name:"VoidSniperX",role:"Creator"},
              {av:"🅱",bg:"linear-gradient(135deg,#0a1e35,#00e5ff)",name:"Bungie",role:"Developer"},
            ].map((u,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:`1px solid ${T.border}88`}}>
                <div style={{width:26,height:26,borderRadius:"50%",background:u.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:"#fff",flexShrink:0}}></div>
                <div style={{flex:1}}><div style={{fontSize:12,fontWeight:600}}>{u.name}</div><div style={{fontSize:10,color:T.textDim}}>{u.role}</div></div>
              </div>
            ))}
            <div style={{paddingTop:8,fontSize:11,color:T.accent,cursor:"pointer"}}>View all 12 follows →</div>
          </div>

          {/* contact safety */}
          <div className="pd-aside-sec">
            <div className="pd-aside-title">Need Help?</div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {[
                {icon:"messages",label:"Email Safety Team",sub:"safety@arden.gg"},
                {icon:"👨‍👩‍👧",label:"Family Support",sub:"parents@arden.gg"},
                {icon:"safety",label:"Safety Centre",sub:"Guidelines and resources"},
              ].map(c=>(
                <div key={c.label} style={{display:"flex",gap:9,padding:"9px 10px",background:T.card,border:`1px solid ${T.border}`,borderRadius:9,cursor:"pointer",alignItems:"center",transition:"all .13s"}}
                  onClick={()=>c.sub.includes("arden")?null:navigate("safety")}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=T.borderHi}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border}}>
                  <span style={{fontSize:16}}>{c.icon}</span>
                  <div>
                    <div style={{fontSize:12,fontWeight:700}}>{c.label}</div>
                    <div style={{fontSize:10,color:T.textDim}}>{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// --- REPORT MODAL -----------------------------------
const REPORT_CATS = [
  { id:"harm",     icon:"⚠️",  label:"Harmful Content",   desc:"Violence, self-harm, dangerous acts" },
  { id:"hate",     icon:"warning",  label:"Hate Speech",        desc:"Discrimination, slurs, targeted abuse" },
  { id:"minor",    icon:"safety",  label:"Child Safety",       desc:"Inappropriate content involving minors" },
  { id:"harass",   icon:"warning",  label:"Harassment",         desc:"Bullying, threats, targeted attacks" },
  { id:"spam",     icon:"dev",  label:"Spam / Scam",        desc:"Fake accounts, phishing, misleading" },
  { id:"misinform",icon:"warning",  label:"Misinformation",     desc:"False information presented as fact" },
  { id:"ip",       icon:"(c)️",  label:"Copyright",          desc:"Stolen content, IP violation" },
  { id:"other",    icon:"discuss",  label:"Something Else",     desc:"Doesn't fit another category" },
];

function ReportModal({ target, onClose }) {
  const [selected, setSelected] = useState(null);
  const [detail,   setDetail]   = useState("");
  const [step,     setStep]     = useState("pick"); // pick | detail | done

  const submit = () => {
    if (!selected) return;
    setStep("done");
  };

  if (step === "done") return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal report-modal">
        <div className="modal-body">
          <div className="report-confirm">
            <div className="report-confirm-icon"><Icon name="check" size={28}/></div>
            <div className="report-confirm-title">Report received</div>
            <div className="report-confirm-desc">
              Thank you for keeping Arden safe. Our moderation team will review this within <strong>24 hours</strong>. If it violates our Community Guidelines it will be removed and action taken against the account.
              <br/><br/>
              <span style={{color:T.textDim,fontSize:12}}>Reference: #RPT-{Math.floor(Math.random()*90000+10000)}</span>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={onClose}>Done</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal report-modal">
        <div className="modal-header" style={{borderBottom:`1px solid ${T.red}30`}}>
          <div className="modal-title" style={{display:"flex",alignItems:"center",gap:8}}>
            <span><Icon name="report" size={13}/></span> Report Content
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {step === "pick" && (
            <>
              <div style={{fontSize:13,color:T.textMid,marginBottom:14,lineHeight:1.6}}>
                What's wrong with this content? Select the best description  -  your report is anonymous.
              </div>
              <div className="report-category-grid">
                {REPORT_CATS.map(c=>(
                  <div key={c.id} className={`report-cat${selected===c.id?" selected":""}`} onClick={()=>setSelected(c.id)}>
                    <div className="rc-icon">{c.icon}</div>
                    <div>
                      <div className="rc-label">{c.label}</div>
                      <div className="rc-desc">{c.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              {/* child safety escalation */}
              <div style={{background:T.redLo,border:`1px solid ${T.red}44`,borderRadius:10,padding:"10px 13px",marginTop:4}}>
                <div style={{fontSize:12,fontWeight:700,color:T.red,marginBottom:3}}><Icon name="safety" size={13} color={T.red}/> Child Safety  -  urgent reports</div>
                <div style={{fontSize:11,color:T.textDim,lineHeight:1.6}}>
                  If a child is in immediate danger, contact emergency services. For CSAM or grooming, reports are escalated to our Trust &amp; Safety team and reviewed within <strong style={{color:T.text}}>1 hour</strong>.
                </div>
              </div>
            </>
          )}
          {step === "detail" && (
            <>
              <div style={{fontSize:13,color:T.textMid,marginBottom:12}}>
                Add more detail (optional but helpful):
              </div>
              <textarea className="form-input" style={{minHeight:90}} placeholder="Describe what you saw..." value={detail} onChange={e=>setDetail(e.target.value)}/>
              <div style={{fontSize:11,color:T.textDim,marginTop:8,lineHeight:1.6}}>
                Reports are reviewed by the Arden moderation team. Repeat or serious violations result in permanent bans. False reports may result in account action.
              </div>
            </>
          )}
        </div>
        <div className="modal-footer">
          {step === "pick" && (
            <>
              <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" disabled={!selected} onClick={()=>setStep("detail")}>
                Next →
              </button>
            </>
          )}
          {step === "detail" && (
            <>
              <button className="btn btn-ghost" onClick={()=>setStep("pick")}>← Back</button>
              <button className="btn" style={{background:T.red,color:"#fff",border:"none"}} onClick={submit}>
                Submit Report
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// --- SAFETY CENTRE PAGE -----------------------------
// -----------------------------------------------
//  SHOP PAGE
// -----------------------------------------------
const SHOP_ITEMS = {
  profile: [
    // Profile frames
    { id:"pf1",  cat:"profile", sub:"Frames",     e:"🔮", n:"Arcane Sigil Frame",    g:"Arden Original",  p:80,  r:"Epic",      owned:false, ft:true,  preview:"Animated purple sigil ring around your profile photo" },
    { id:"pf2",  cat:"profile", sub:"Frames",     e:"⚔️", n:"Tarnished Crown Frame", g:"Elden Ring",      p:120, r:"Legendary", owned:false, ft:false, preview:"Gold and ash border with Erdtree leaf motifs" },
    { id:"pf3",  cat:"profile", sub:"Frames",     e:"🌌", n:"Void Pulse Frame",      g:"Destiny 2",       p:90,  r:"Epic",      owned:false, ft:false, preview:"Deep space shimmer with light warp effect" },
    { id:"pf4",  cat:"profile", sub:"Frames",     e:"⚡", n:"Ranked Diamond Frame",  g:"Apex Legends",    p:60,  r:"Rare",      owned:true,  ft:false, preview:"Crisp diamond border for ranked achievers" },
    // Banners
    { id:"pb1",  cat:"profile", sub:"Banners",    e:"🌅", n:"Neon Horizon Banner",   g:"Arden Original",  p:70,  r:"Rare",      owned:false, ft:true,  preview:"Synthwave cityscape gradient banner" },
    { id:"pb2",  cat:"profile", sub:"Banners",    e:"🌋", n:"Ashen Lands Banner",    g:"Elden Ring",      p:100, r:"Epic",      owned:false, ft:false, preview:"Dark volcanic landscape with Erdtree glow" },
    { id:"pb3",  cat:"profile", sub:"Banners",    e:"🪐", n:"Orbital Banner",        g:"Destiny 2",       p:85,  r:"Epic",      owned:false, ft:false, preview:"Planetary rings across a deep-space backdrop" },
    // Name effects
    { id:"pn1",  cat:"profile", sub:"Name Effects",e:"✨","n":"Aurora Name Effect",  g:"Arden Original",  p:55,  r:"Rare",      owned:false, ft:false, preview:"Gamertag shimmers with a slow aurora gradient" },
    { id:"pn2",  cat:"profile", sub:"Name Effects",e:"🔥","n":"Flame Name Effect",   g:"Arden Original",  p:65,  r:"Epic",      owned:false, ft:false, preview:"Your name pulses with a live fire animation" },
    // Titles
    { id:"pt1",  cat:"profile", sub:"Titles",     e:"🏆", n:"The Predator",          g:"Apex Legends",    p:40,  r:"Rare",      owned:false, ft:false, preview:"Display your rank legacy" },
    { id:"pt2",  cat:"profile", sub:"Titles",     e:"🌑", n:"Elden Lord",            g:"Elden Ring",      p:35,  r:"Uncommon",  owned:true,  ft:false, preview:"You have seen the age of stars" },
    { id:"pt3",  cat:"profile", sub:"Titles",     e:"🌟", n:"Guardian of the Light", g:"Destiny 2",       p:45,  r:"Rare",      owned:false, ft:false, preview:"Shine on, Guardian" },
  ],
  space: [
    // Space banners
    { id:"sb1",  cat:"space",   sub:"Space Banners",e:"🎮", n:"Neon Grid Banner",    g:"Arden Original",  p:90,  r:"Epic",      owned:false, ft:true,  preview:"Retrowave grid for your community header" },
    { id:"sb2",  cat:"space",   sub:"Space Banners",e:"🏰", n:"Fortress Banner",     g:"Arden Original",  p:75,  r:"Rare",      owned:false, ft:false, preview:"Stone and sigil — perfect for serious guilds" },
    { id:"sb3",  cat:"space",   sub:"Space Banners",e:"🌌", n:"Nebula Banner",       g:"Arden Original",  p:80,  r:"Epic",      owned:false, ft:false, preview:"Deep space panoramic for sci-fi communities" },
    // Role badges
    { id:"sr1",  cat:"space",   sub:"Role Badges",  e:"👑", n:"Crown Role Badge",    g:"Arden Original",  p:30,  r:"Uncommon",  owned:true,  ft:false, preview:"Gold crown for your VIP and owner roles" },
    { id:"sr2",  cat:"space",   sub:"Role Badges",  e:"⚡", n:"Lightning Badge",     g:"Arden Original",  p:25,  r:"Common",    owned:false, ft:false, preview:"High-voltage badge for your active members" },
    { id:"sr3",  cat:"space",   sub:"Role Badges",  e:"🔱", n:"Trident Badge",       g:"Arden Original",  p:35,  r:"Rare",      owned:false, ft:false, preview:"Symbol of authority for mod teams" },
    // Space themes
    { id:"st1",  cat:"space",   sub:"Themes",      e:"🌙", n:"Midnight Theme",       g:"Arden Original",  p:110, r:"Epic",      owned:false, ft:false, preview:"Deep navy and silver — premium feel for any Space" },
    { id:"st2",  cat:"space",   sub:"Themes",      e:"🔮", n:"Arcane Theme",         g:"Arden Original",  p:125, r:"Legendary", owned:false, ft:true,  preview:"Purple and starfield — for mystical communities" },
  ],
  realm: [
    // Stream overlays
    { id:"ro1",  cat:"realm",   sub:"Overlays",    e:"📺", n:"Clean Pro Overlay",    g:"Realm",           p:100, r:"Epic",      owned:false, ft:true,  preview:"Minimal HUD with live stats and follower alert", soon:true },
    { id:"ro2",  cat:"realm",   sub:"Overlays",    e:"🎮", n:"Retro Arcade Overlay", g:"Realm",           p:120, r:"Legendary", owned:false, ft:false, preview:"8-bit frame with pixel font alerts", soon:true },
    // Alert animations
    { id:"ra1",  cat:"realm",   sub:"Alert Animations",e:"🔔", n:"Crystal Alert",    g:"Realm",           p:60,  r:"Rare",      owned:false, ft:false, preview:"Shattering crystal effect for new followers", soon:true },
    { id:"ra2",  cat:"realm",   sub:"Alert Animations",e:"🔥", n:"Fire Alert",       g:"Realm",           p:70,  r:"Epic",      owned:false, ft:false, preview:"Firestorm burst animation for subs and donations", soon:true },
    // Stream badges
    { id:"rbd1", cat:"realm",   sub:"Stream Badges",e:"🎖️", n:"Founder Badge",      g:"Realm",           p:0,   r:"Legendary", owned:false, ft:true,  preview:"Exclusive to Realm early-access members", soon:true },
    { id:"rbd2", cat:"realm",   sub:"Stream Badges",e:"💎", n:"Diamond Viewer Badge",g:"Realm",           p:50,  r:"Epic",      owned:false, ft:false, preview:"For your most loyal regulars", soon:true },
  ],
};

const RARITY_ORDER = { Common:0, Uncommon:1, Rare:2, Epic:3, Legendary:4 };

function ShopPage() {
  const [category,   setCategory]   = useState("profile");
  const [subFilter,  setSubFilter]  = useState("All");
  const [sortBy,     setSortBy]     = useState("Featured");
  const [cart,       setCart]       = useState(new Set());
  const [owned,      setOwned]      = useState(new Set(
    Object.values(SHOP_ITEMS).flat().filter(i=>i.owned).map(i=>i.id)
  ));
  const [toast,      setToast]      = useState(null);

  const CAT_META = {
    profile: { label:"Profile",   icon:"gif", desc:"Frames, banners, name effects and titles for your profile page." },
    space:   { label:"Space",     icon:"spaces", desc:"Themes, banners and role badges for your Community Spaces." },
    realm:   { label:"Realm",     icon:"realm", desc:"Stream overlays, alerts and badges. Coming when Realm launches.", soon:true },
  };

  const items = SHOP_ITEMS[category] || [];
  const subs  = ["All", ...new Set(items.map(i=>i.sub))];

  const filtered = items
    .filter(i => subFilter === "All" || i.sub === subFilter)
    .sort((a,b) => {
      if (sortBy === "Featured") return (b.ft?1:0) - (a.ft?1:0);
      if (sortBy === "Price: Low") return a.p - b.p;
      if (sortBy === "Price: High") return b.p - a.p;
      if (sortBy === "Rarity") return (RARITY_ORDER[b.r]||0) - (RARITY_ORDER[a.r]||0);
      return 0;
    });

  const rarityColor = (r) => ({
    Common:"#9ca3af", Uncommon:T.green, Rare:T.accent, Epic:T.purple, Legendary:T.gold
  }[r] || T.textDim);

  const handleBuy = (item) => {
    if (owned.has(item.id)) return;
    setOwned(p => new Set([...p, item.id]));
    setToast(item.n);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div style={{maxWidth:960, margin:"0 auto"}}>

      {/* Header */}
      <div style={{padding:"24px 28px 0"}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:20}}>
          <div>
            <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:26,letterSpacing:"-.5px",marginBottom:4}}>
              The Shop
            </div>
            <div style={{fontSize:13,color:T.textDim,lineHeight:1.6}}>
              Customise your profile, spaces and stream. No loot boxes. Every item is shown upfront.
            </div>
          </div>
          {/* Coin balance */}
          <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
            <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:"10px 16px",display:"flex",alignItems:"center",gap:9}}>
              <span style={{fontSize:22}}><Icon name="coin" size={16}/></span>
              <div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,color:T.gold,fontSize:18,lineHeight:1}}>2,450 AC</div>
                <div style={{fontSize:10,color:T.textDim,marginTop:2}}>Arden Coins</div>
              </div>
            </div>
            <button className="btn btn-primary" style={{background:`linear-gradient(135deg,${T.gold},#ff8c42)`,color:"#000"}}>
              + Add Coins
            </button>
          </div>
        </div>

        {/* Limited drop banner */}
        <div style={{
          background:"linear-gradient(135deg,rgba(255,204,0,.1),rgba(255,122,60,.08))",
          border:"1px solid rgba(255,204,0,.25)", borderRadius:14,
          padding:"12px 18px", marginBottom:18, display:"flex",
          alignItems:"center", gap:14
        }}>
          <div style={{fontSize:28,flexShrink:0}}>⚡</div>
          <div style={{flex:1}}>
            <div style={{fontWeight:800,fontSize:13,color:T.gold,marginBottom:2}}>Limited Drop · Ends in 23:14:08</div>
            <div style={{fontSize:12,color:T.textDim}}>Malenia War Helm and 4 other items are only available for 24 hours. Once they're gone, they're gone.</div>
          </div>
          <button style={{padding:"8px 16px",borderRadius:10,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${T.gold},#ff8c42)`,color:"#000",fontWeight:700,fontSize:12,flexShrink:0}}>
            View Drop →
          </button>
        </div>

        {/* Category tabs */}
        <div style={{display:"flex",gap:10,marginBottom:0}}>
          {Object.entries(CAT_META).map(([key,meta]) => (
            <div key={key} onClick={()=>{ setCategory(key); setSubFilter("All"); }}
              style={{
                display:"flex",alignItems:"center",gap:8,padding:"10px 18px",
                borderRadius:"12px 12px 0 0",cursor:"pointer",transition:"all .14s",
                background: category===key ? T.card : "transparent",
                borderTop:`2px solid ${category===key ? T.accent : "transparent"}`,
                color: category===key ? T.text : T.textDim,
                fontWeight: category===key ? 700 : 500, fontSize:14,
              }}>
              <span style={{fontSize:18}}>{meta.icon}</span>
              {meta.label}
              {meta.soon && (
                <span style={{fontSize:9,fontWeight:800,padding:"1px 6px",borderRadius:99,background:`${T.red}18`,color:T.red,border:`1px solid ${T.red}33`}}>SOON</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{background:T.card,borderTop:`1px solid ${T.border}`,padding:"20px 28px",minHeight:480}}>

        {/* Coming soon overlay for Realm */}
        {CAT_META[category]?.soon && (
          <div style={{
            background:`linear-gradient(135deg,rgba(255,23,68,.06),rgba(124,58,237,.06))`,
            border:`1px solid rgba(255,80,0,.15)`,borderRadius:14,
            padding:"20px 22px",marginBottom:20,display:"flex",gap:14,alignItems:"center",
          }}>
            <Icon name="realm" size={28}/>
            <div>
              <div style={{fontWeight:700,fontSize:15,marginBottom:3}}>Coming with Realm</div>
              <div style={{fontSize:13,color:T.textDim,lineHeight:1.6}}>
                Stream overlays, alert animations and stream badges unlock when Realm goes live.
                Join the <span style={{color:T.accent,cursor:"pointer"}}>Realm waitlist</span> for early access and the exclusive Founder Badge.
              </div>
            </div>
          </div>
        )}

        {/* Sub-filter + sort row */}
        <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:18,flexWrap:"wrap"}}>
          <div style={{display:"flex",gap:6,flex:1,flexWrap:"wrap"}}>
            {subs.map(s => (
              <div key={s} onClick={()=>setSubFilter(s)} style={{
                padding:"5px 13px",borderRadius:99,fontSize:12,fontWeight:600,cursor:"pointer",
                background: subFilter===s ? T.accentLo : T.surface,
                border:`1px solid ${subFilter===s ? T.accent+"55" : T.border}`,
                color: subFilter===s ? T.accent : T.textDim, transition:"all .13s",
              }}>{s}</div>
            ))}
          </div>
          <select
            value={sortBy}
            onChange={e=>setSortBy(e.target.value)}
            style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:9,
              padding:"6px 12px",color:T.textMid,fontSize:12,cursor:"pointer",outline:"none"}}>
            {["Featured","Price: Low","Price: High","Rarity"].map(o=>(
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        {/* Items grid */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:14}}>
          {filtered.map(item => {
            const isOwned = owned.has(item.id);
            const rc = rarityColor(item.r);
            return (
              <div key={item.id} style={{
                background:T.surface, border:`1px solid ${item.ft ? T.gold+"44" : T.border}`,
                borderRadius:14, overflow:"hidden", transition:"all .18s", cursor:"pointer",
                opacity: item.soon ? .65 : 1,
                boxShadow: item.ft ? `0 0 20px ${T.gold}12` : "none",
              }}
                onMouseEnter={e=>{ if(!item.soon) e.currentTarget.style.borderColor=rc+"66"; e.currentTarget.style.transform="translateY(-2px)"; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor=item.ft?T.gold+"44":T.border; e.currentTarget.style.transform="none"; }}>

                {/* Item visual */}
                <div style={{
                  height:90,display:"flex",alignItems:"center",justifyContent:"center",
                  background:`linear-gradient(135deg,${rc}12,${rc}04)`,
                  borderBottom:`1px solid ${T.border}`,position:"relative",
                }}>
                  <span style={{fontSize:44,filter:`drop-shadow(0 0 12px ${rc}60)`}}>{item.e}</span>
                  {item.ft && (
                    <div style={{position:"absolute",top:7,left:7,fontSize:9,fontWeight:800,
                      color:T.gold,background:T.goldLo,border:`1px solid ${T.gold}44`,
                      borderRadius:99,padding:"1px 6px",letterSpacing:.5}}>FEATURED</div>
                  )}
                  {isOwned && (
                    <div style={{position:"absolute",top:7,right:7,fontSize:9,fontWeight:800,
                      color:T.green,background:T.greenLo,border:`1px solid ${T.green}44`,
                      borderRadius:99,padding:"1px 6px"}}>OWNED</div>
                  )}
                </div>

                {/* Item info */}
                <div style={{padding:"10px 12px 12px"}}>
                  <div style={{fontWeight:700,fontSize:13,marginBottom:2,lineHeight:1.3}}>{item.n}</div>
                  <div style={{fontSize:10,color:T.textDim,marginBottom:6}}>{item.g}</div>
                  <div style={{fontSize:11,color:T.textDim,lineHeight:1.5,marginBottom:8}}>{item.preview}</div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <span style={{fontSize:11,fontWeight:700,color:rc}}>{item.r}</span>
                    {item.soon ? (
                      <span style={{fontSize:11,color:T.textDim,fontStyle:"italic"}}>With Realm</span>
                    ) : isOwned ? (
                      <span style={{fontSize:11,color:T.green,fontWeight:700}}>Equipped</span>
                    ) : (
                      <button className="btn btn-sm" onClick={()=>handleBuy(item)} style={{
                        padding:"4px 10px",fontSize:11,
                        background:`linear-gradient(135deg,${T.gold},#ff8c42)`,
                        color:"#000",border:"none",fontWeight:700,
                      }}>
                        <Icon name="coin" size={16}/> {item.p} AC
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Purchase toast */}
      {toast && (
        <div style={{
          position:"fixed",bottom:120,left:"50%",transform:"translateX(-50%)",
          background:`linear-gradient(135deg,${T.greenLo},rgba(0,200,150,.12))`,
          border:`1px solid ${T.green}44`,borderRadius:12,
          padding:"12px 20px",display:"flex",alignItems:"center",gap:10,
          fontSize:13,fontWeight:700,color:T.green,
          boxShadow:"0 8px 32px rgba(0,0,0,.5)",zIndex:9999,
          animation:"appIn .3s ease",
        }}>
          <span style={{fontSize:18}}>✓</span>
          {toast} added to your collection
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------
//  ADMIN DASHBOARD + MOD TOOLS
// -----------------------------------------------

// Mock analytics data — replace with real backend queries
const ADMIN_STATS = {
  totalSignups:     12847,
  dau:              3241,
  wau:              8904,
  mau:              12847,
  shieldAccounts:   1834,
  parentLinked:     1209,
  openReports:      14,
  avgResolutionMin: 38,
  clipsPosted:      4821,
  discussionsPosts: 9302,
  lfgPosts:         2187,
  spacesCreated:    334,
  signupTrend: [88,102,97,134,156,143,178,192,165,201,234,256,198,245,267,289,312,278,334,356,378,401,367,423,445,389,412,467,489,512],
  sectionUsage: [
    {label:"Feed",       val:89, color:"#c084fc"},
    {label:"Spaces",     val:72, color:"#5bc8ff"},
    {label:"Discuss",    val:61, color:"#00e5ff"},
    {label:"WayFinder",  val:54, color:"#a78bfa"},
    {label:"LFG",        val:48, color:"#f87171"},
    {label:"Shop",       val:31, color:"#ffcc00"},
    {label:"Leaderboard",val:28, color:"#ff7a3c"},
    {label:"Realm",      val:19, color:"#ff4d6a"},
  ],
  topGames: [
    {name:"Apex Legends",     followers:4821, color:"#f87171"},
    {name:"Destiny 2",        followers:3102, color:"#00e5ff"},
    {name:"League of Legends",followers:2890, color:"#9d6eff"},
    {name:"Elden Ring",       followers:2341, color:"#ffcc00"},
    {name:"Valorant",         followers:1987, color:"#ff4655"},
  ],
  activityFeed: [
    {icon:"profile", bg:"rgba(124,58,237,.2)",  text:<><strong>247 new signups</strong> in the last 24 hours. Email verification rate 91%.</>,          time:"2m ago"  },
    {icon:"safety", bg:"rgba(0,200,150,.15)", text:<><strong>Child safety report</strong> resolved by mod team within 34 minutes.</>,                  time:"18m ago" },
    {icon:"spaces", bg:"rgba(91,200,255,.15)",text:<><strong>Apex IGL Academy</strong> Space crossed 1,000 members.</>,                                 time:"1h ago"  },
    {icon:"⚔️", bg:"rgba(255,204,0,.15)", text:<><strong>Elden Ring</strong> became the 3rd most-followed game on the platform.</>,                  time:"2h ago"  },
    {icon:"realm", bg:"rgba(255,80,0,.15)",  text:<><strong>Realm waitlist</strong> hit 5,000 signups. 31% conversion from platform users.</>,          time:"3h ago"  },
    {icon:"wayfinder", bg:"rgba(192,132,252,.2)",text:<><strong>WayFinder</strong> answered 1,240 queries today. Avg satisfaction 4.6/5.</>,                 time:"4h ago"  },
    {icon:"warning", bg:"rgba(255,23,68,.2)",  text:<>Automated monitor flagged <strong>3 accounts</strong> for escalating harassment pattern.</>,        time:"5h ago"  },
    {icon:"feed", bg:"rgba(167,139,250,.2)",text:<><strong>2,341 LFG posts</strong> created this week — 68% matched within 10 minutes.</>,             time:"6h ago"  },
  ],
};

const MOD_REPORTS = [
  {
    id:"r001", priority:"p1", category:"Child Safety", slaMin:60, elapsedMin:23,
    reporter:"SafetySystem", reporterAv:"🤖", reporterBg:"rgba(255,23,68,.2)",
    reported:"anon_user_7842", reportedAv:"?", reportedBg:"rgba(255,255,255,.1)",
    content:"Reported content has been automatically quarantined. AI scan detected potential CSAM-adjacent material in a community post. Requires immediate human review before any action.",
    context:"Apex Legends community - 1 prior report (dismissed) - Account age: 3 days",
    priorActions:0, accountAge:"3 days",
    wfAssessment:"This requires immediate escalation. The content has been quarantined. Based on the account age (3 days), lack of community history, and the nature of the AI flag, I recommend escalating to the child safety team and preserving all account data before taking action. Do not dismiss without a senior review.",
    wfSeverity:"critical",
  },
  {
    id:"r002", priority:"p2", category:"Harassment", slaMin:240, elapsedMin:87,
    reporter:"VoidSniperX", reporterAv:"VS", reporterBg:"linear-gradient(135deg,#f87171,#9d6eff)",
    reported:"ToxicPlayer99", reportedAv:"TP", reportedBg:"rgba(255,80,0,.2)",
    content:"User sent 14 DMs over 2 hours after being declined an LFG invite. Messages escalated from criticism to personal threats. User is now in the reported user's Spaces.",
    context:"Apex Legends - 4 prior reports (2 warn, 1 dismiss, 1 open) - Account age: 8 months",
    priorActions:2, accountAge:"8 months",
    wfAssessment:"Pattern of behaviour is clear — this user has 4 prior reports with an escalating pattern. The DM volume and content after rejection is a textbook harassment escalation. Given the 2 prior warnings, a 7-day suspension is proportionate. The user should be removed from the victim's Space immediately.",
    wfSeverity:"high",
  },
  {
    id:"r003", priority:"p2", category:"Hate Speech", slaMin:240, elapsedMin:156,
    reporter:"NovaDrift", reporterAv:"ND", reporterBg:"linear-gradient(135deg,#4c1d95,#9d6eff)",
    reported:"edge_lord_42", reportedAv:"EL", reportedBg:"rgba(124,58,237,.2)",
    content:"Post in Destiny Builders community contained racially charged language directed at another member during a discussion about raid composition.",
    context:"Destiny 2 community - 1 prior report (warn) - Account age: 14 months",
    priorActions:1, accountAge:"14 months",
    wfAssessment:"The post clearly violates the hate speech policy. With one prior warning, a 30-day suspension is appropriate and consistent with Arden's escalating response framework. The specific post should be removed and the victim should receive a notification confirming action was taken.",
    wfSeverity:"high",
  },
  {
    id:"r004", priority:"p3", category:"Spam", slaMin:1440, elapsedMin:312,
    reporter:"KiraFlames", reporterAv:"KF", reporterBg:"linear-gradient(135deg,#d97706,#ffcc00)",
    reported:"promo_bot_x", reportedAv:"PB", reportedBg:"rgba(255,204,0,.1)",
    content:"Account posting identical LFG messages across 12 game communities simultaneously. Links in posts lead to an external Discord invite.",
    context:"Multiple communities - 0 prior reports - Account age: 2 days",
    priorActions:0, accountAge:"2 days",
    wfAssessment:"Classic spam bot pattern — 2-day old account, identical posts across communities, external link harvesting. Recommend immediate ban and IP flag. Low complexity, high confidence.",
    wfSeverity:"medium",
  },
  {
    id:"r005", priority:"p3", category:"Copyright", slaMin:1440, elapsedMin:890,
    reporter:"ContentCreator_22", reporterAv:"CC", reporterBg:"rgba(255,122,60,.2)",
    reported:"clip_stealer", reportedAv:"CS", reportedBg:"rgba(255,255,255,.1)",
    content:"User uploaded a clip that is a re-edit of another creator's Apex Legends montage without credit. Original creator has provided proof of ownership.",
    context:"Apex Legends - 0 prior reports - Account age: 3 months",
    priorActions:0, accountAge:"3 months",
    wfAssessment:"The proof of ownership appears legitimate. Given no prior history, a formal warning with clip removal is proportionate. Send the warning template with the copyright policy link. If the same creator does this again, escalate to account suspension.",
    wfSeverity:"low",
  },
];

// -----------------------------------------------
//  SETTINGS PAGE
// -----------------------------------------------
function SettingsPage({ navigate }) {
  // Account
  const [displayName,  setDisplayName]  = useState("URBN LGND");
  const [email,        setEmail]        = useState("razerzephyr@email.com");
  const [newPassword,  setNewPassword]  = useState("");
  const [confirmPass,  setConfirmPass]  = useState("");
  const [showPass,     setShowPass]     = useState(false);
  const [accountSaved, setAccountSaved] = useState(false);
  const [passError,    setPassError]    = useState("");

  // Notifications
  const [notifSettings, setNotifSettings] = useState({
    newFollower:   true,
    newComment:    true,
    newLike:       false,
    dmMessage:     true,
    communityPost: true,
    devUpdate:     true,
    tournamentAlert: true,
    lfgMatch:      true,
    shopDrop:      false,
    emailDigest:   true,
    pushBrowser:   false,
  });

  // Privacy
  const [privacySettings, setPrivacySettings] = useState({
    profilePublic:   true,
    showOnline:      true,
    showActivity:    true,
    allowDMs:        "everyone",   // "everyone" | "followers" | "nobody"
    showInSearch:    true,
    allowLFGInvites: true,
    dataAnalytics:   true,
  });

  // Active section
  const [activeSection, setActiveSection] = useState("account");

  const Toggle = ({ on, onToggle }) => (
    <div className={`settings-toggle${on?" on":""}`} onClick={onToggle}>
      <div className="settings-toggle-knob"/>
    </div>
  );

  const handleAccountSave = () => {
    if (newPassword && newPassword !== confirmPass) {
      setPassError("Passwords don't match."); return;
    }
    if (newPassword && newPassword.length < 8) {
      setPassError("Password must be at least 8 characters."); return;
    }
    setPassError("");
    setAccountSaved(true);
    setNewPassword(""); setConfirmPass("");
    setTimeout(() => setAccountSaved(false), 2000);
  };

  const SECTIONS = [
    { id:"account",       icon:"profile", label:"Account"       },
    { id:"notifications", icon:"🔔", label:"Notifications" },
    { id:"privacy",       icon:"privacy", label:"Privacy"       },
    { id:"shield",        icon:"safety", label:"Arden Shield"  },
    { id:"danger",        icon:"⚠️", label:"Danger Zone"   },
  ];

  return (
    <div className="settings-shell">

      {/* Page header */}
      <div style={{marginBottom:28}}>
        <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:24,letterSpacing:"-.5px",marginBottom:4}}>
          Settings
        </div>
        <div style={{fontSize:13,color:T.textDim}}>Manage your account, privacy and notification preferences.</div>
      </div>

      {/* Section nav pills */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:28}}>
        {SECTIONS.map(s => (
          <div key={s.id} onClick={() => setActiveSection(s.id)} style={{
            display:"flex",alignItems:"center",gap:6,padding:"7px 14px",
            borderRadius:99,cursor:"pointer",fontSize:12,fontWeight:700,
            transition:"all .13s",
            background: activeSection===s.id ? T.accentLo : "rgba(255,255,255,.04)",
            border: `1px solid ${activeSection===s.id ? T.accent+"55" : "rgba(255,255,255,.08)"}`,
            color: activeSection===s.id ? T.accent : T.textDim,
          }}>
            <span style={{fontSize:14}}>{s.icon}</span>{s.label}
          </div>
        ))}
      </div>

      {/* ── ACCOUNT ────────────────────────────────── */}
      {activeSection === "account" && (
        <>
          <div className="settings-section">
            <div className="settings-section-head">
              <span className="settings-section-icon"><Icon name="profile" size={17}/></span>
              <div>
                <div className="settings-section-title">Account details</div>
                <div className="settings-section-sub">Your display name and email address</div>
              </div>
            </div>
            <div style={{padding:"18px 22px"}}>
              <div className="edit-field">
                <label>Display name</label>
                <input className="settings-input" value={displayName}
                  onChange={e => setDisplayName(e.target.value)} maxLength={32}/>
              </div>
              <div className="edit-field" style={{marginBottom:0}}>
                <label>Email address</label>
                <input className="settings-input" type="email" value={email}
                  onChange={e => setEmail(e.target.value)}/>
                <div className="edit-field-hint">A verification email will be sent when you change this.</div>
              </div>
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section-head">
              <span className="settings-section-icon"><Icon name="key" size={17}/></span>
              <div>
                <div className="settings-section-title">Change password</div>
                <div className="settings-section-sub">Leave blank to keep your current password</div>
              </div>
            </div>
            <div style={{padding:"18px 22px"}}>
              <div className="edit-field">
                <label>New password</label>
                <div style={{position:"relative"}}>
                  <input className="settings-input" type={showPass?"text":"password"}
                    value={newPassword} onChange={e => setNewPassword(e.target.value)}
                    placeholder="Minimum 8 characters" style={{paddingRight:44}}/>
                  <span onClick={() => setShowPass(p=>!p)} style={{
                    position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",
                    cursor:"pointer",fontSize:16,color:T.textDim,userSelect:"none"
                  }}>{showPass ? <Icon name="lock" size={16}/> : <Icon name="search" size={16}/>}</span>
                </div>
              </div>
              <div className="edit-field" style={{marginBottom:0}}>
                <label>Confirm new password</label>
                <input className="settings-input" type={showPass?"text":"password"}
                  value={confirmPass} onChange={e => setConfirmPass(e.target.value)}
                  placeholder="Repeat new password"/>
              </div>
              {passError && (
                <div style={{fontSize:12,color:T.red,marginTop:8}}>{passError}</div>
              )}
            </div>
          </div>

          <div style={{display:"flex",alignItems:"center",gap:12,marginTop:4}}>
            <button className="settings-save-btn" onClick={handleAccountSave}>
              {accountSaved ? "✓ Saved!" : "Save changes"}
            </button>
          </div>
        </>
      )}

      {/* ── NOTIFICATIONS ──────────────────────────── */}
      {activeSection === "notifications" && (
        <>
          <div className="settings-section">
            <div className="settings-section-head">
              <span className="settings-section-icon"><Icon name="bell" size={16}/></span>
              <div>
                <div className="settings-section-title">In-app notifications</div>
                <div className="settings-section-sub">What triggers a notification in Arden</div>
              </div>
            </div>
            {[
              { key:"newFollower",   label:"New follower",            sub:"Someone follows your profile" },
              { key:"newComment",    label:"Comment on your post",    sub:"When someone replies to your clips or discussions" },
              { key:"newLike",       label:"Likes",                   sub:"When someone likes your content" },
              { key:"dmMessage",     label:"Direct messages",         sub:"New messages from other players" },
              { key:"communityPost", label:"Community posts",         sub:"New posts in Spaces you've joined" },
              { key:"devUpdate",     label:"Developer updates",       sub:"Patch notes and announcements from games you follow" },
              { key:"tournamentAlert",label:"Tournament alerts",      sub:"Check-in reminders and bracket updates" },
              { key:"lfgMatch",      label:"LFG match found",         sub:"When someone matches your LFG post" },
              { key:"shopDrop",      label:"Limited shop drops",      sub:"24-hour item drops in the Shop" },
            ].map(n => (
              <div key={n.key} className="settings-row">
                <div className="settings-row-info">
                  <div className="settings-row-label">{n.label}</div>
                  <div className="settings-row-sub">{n.sub}</div>
                </div>
                <Toggle on={notifSettings[n.key]}
                  onToggle={() => setNotifSettings(p => ({...p, [n.key]: !p[n.key]}))}/>
              </div>
            ))}
          </div>

          <div className="settings-section">
            <div className="settings-section-head">
              <span className="settings-section-icon"><Icon name="messages" size={17}/></span>
              <div>
                <div className="settings-section-title">Email &amp; push</div>
                <div className="settings-section-sub">Notifications outside the app</div>
              </div>
            </div>
            {[
              { key:"emailDigest",  label:"Weekly email digest",   sub:"A summary of what you missed, once a week" },
              { key:"pushBrowser",  label:"Browser push notifications", sub:"Real-time alerts even when Arden isn't open" },
            ].map(n => (
              <div key={n.key} className="settings-row">
                <div className="settings-row-info">
                  <div className="settings-row-label">{n.label}</div>
                  <div className="settings-row-sub">{n.sub}</div>
                </div>
                <Toggle on={notifSettings[n.key]}
                  onToggle={() => setNotifSettings(p => ({...p, [n.key]: !p[n.key]}))}/>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── PRIVACY ────────────────────────────────── */}
      {activeSection === "privacy" && (
        <>
          <div className="settings-section">
            <div className="settings-section-head">
              <span className="settings-section-icon"><Icon name="privacy" size={17}/></span>
              <div>
                <div className="settings-section-title">Profile visibility</div>
                <div className="settings-section-sub">Control who can see what on your profile</div>
              </div>
            </div>
            {[
              { key:"profilePublic",  label:"Public profile",       sub:"Anyone can view your profile page" },
              { key:"showOnline",     label:"Show online status",   sub:"Others can see when you're active on Arden" },
              { key:"showActivity",   label:"Show game activity",   sub:"Show which game you're playing in real time" },
              { key:"showInSearch",   label:"Appear in search",     sub:"Your profile shows up in search results" },
            ].map(n => (
              <div key={n.key} className="settings-row">
                <div className="settings-row-info">
                  <div className="settings-row-label">{n.label}</div>
                  <div className="settings-row-sub">{n.sub}</div>
                </div>
                <Toggle on={privacySettings[n.key]}
                  onToggle={() => setPrivacySettings(p => ({...p, [n.key]: !p[n.key]}))}/>
              </div>
            ))}
          </div>

          <div className="settings-section">
            <div className="settings-section-head">
              <span className="settings-section-icon"><Icon name="discuss" size={17}/></span>
              <div>
                <div className="settings-section-title">Messages &amp; requests</div>
                <div className="settings-section-sub">Who can contact you directly</div>
              </div>
            </div>
            <div className="settings-row">
              <div className="settings-row-info">
                <div className="settings-row-label">Who can send you DMs</div>
                <div className="settings-row-sub">Controls who can open a direct message conversation with you</div>
              </div>
              <select value={privacySettings.allowDMs}
                onChange={e => setPrivacySettings(p=>({...p,allowDMs:e.target.value}))}
                style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:9,padding:"8px 12px",color:T.text,fontSize:12,fontWeight:700,cursor:"pointer",outline:"none"}}>
                <option value="everyone">Everyone</option>
                <option value="followers">Followers only</option>
                <option value="nobody">Nobody</option>
              </select>
            </div>
            <div className="settings-row">
              <div className="settings-row-info">
                <div className="settings-row-label">Allow LFG invites</div>
                <div className="settings-row-sub">Other players can invite you to their squad via LFG</div>
              </div>
              <Toggle on={privacySettings.allowLFGInvites}
                onToggle={() => setPrivacySettings(p=>({...p,allowLFGInvites:!p.allowLFGInvites}))}/>
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section-head">
              <span className="settings-section-icon"><Icon name="dev" size={17}/></span>
              <div>
                <div className="settings-section-title">Data &amp; analytics</div>
                <div className="settings-section-sub">How Arden uses your data to improve your experience</div>
              </div>
            </div>
            <div className="settings-row">
              <div className="settings-row-info">
                <div className="settings-row-label">Analytics &amp; personalisation</div>
                <div className="settings-sub" style={{fontSize:11,color:T.textDim,marginTop:2,lineHeight:1.5}}>Allows Arden to use your activity to personalise your feed and recommendations. We never sell your data to third parties.</div>
              </div>
              <Toggle on={privacySettings.dataAnalytics}
                onToggle={() => setPrivacySettings(p=>({...p,dataAnalytics:!p.dataAnalytics}))}/>
            </div>
          </div>
        </>
      )}

      {/* ── ARDEN SHIELD ───────────────────────────── */}
      {activeSection === "shield" && (
        <div className="settings-section">
          <div className="settings-section-head">
            <span className="settings-section-icon"><Icon name="safety" size={17}/></span>
            <div>
              <div className="settings-section-title">Arden Shield</div>
              <div className="settings-section-sub">Under-18 protections and parental controls</div>
            </div>
          </div>
          <div style={{padding:"22px 22px"}}>
            <div style={{
              background:"rgba(0,200,150,.06)",border:"1px solid rgba(0,200,150,.2)",
              borderRadius:12,padding:"14px 16px",marginBottom:18,
              fontSize:13,color:T.textMid,lineHeight:1.65,
            }}>
              <strong style={{color:T.green}}>Your account is a standard account.</strong> Arden Shield is active for under-18 users and managed accounts. If you have a child using Arden, set up a Shield account from the Parent Dashboard.
            </div>
            <button className="btn btn-primary" onClick={() => navigate("parent")} style={{marginRight:10}}>
              👨‍👩‍👧 Open Parent Dashboard
            </button>
            <div style={{fontSize:11,color:T.textDim,marginTop:14,lineHeight:1.7}}>
              Arden Shield includes content filtering, time limits, parent activity reports, and direct moderation escalation for reported content involving minors. Read more in our <span style={{color:T.accent,cursor:"pointer"}}>Safety Centre</span>.
            </div>
          </div>
        </div>
      )}

      {/* ── DANGER ZONE ────────────────────────────── */}
      {activeSection === "danger" && (
        <>
          <div className="settings-section">
            <div className="settings-section-head">
              <span className="settings-section-icon"><Icon name="warning" size={17}/></span>
              <div>
                <div className="settings-section-title">Deactivate account</div>
                <div className="settings-section-sub">Temporarily hide your profile and content</div>
              </div>
            </div>
            <div className="settings-row">
              <div className="settings-row-info">
                <div className="settings-row-label">Deactivate your account</div>
                <div className="settings-row-sub">Your profile, clips, and communities will be hidden. You can reactivate any time by logging back in. Your data is retained for 90 days.</div>
              </div>
              <button className="settings-danger-btn">Deactivate</button>
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section-head">
              <span className="settings-section-icon"><Icon name="trash" size={17}/></span>
              <div>
                <div className="settings-section-title">Delete account</div>
                <div className="settings-section-sub">Permanently remove all your data from Arden</div>
              </div>
            </div>
            <div className="settings-row">
              <div className="settings-row-info">
                <div className="settings-row-label">Permanently delete your account</div>
                <div className="settings-row-sub">This will erase your profile, clips, communities, Arden Coins balance, and all associated data. This action is permanent and cannot be undone. A 14-day cooling-off period applies before deletion is processed.</div>
              </div>
              <button className="settings-danger-btn">Delete account</button>
            </div>
          </div>
        </>
      )}

    </div>
  );
}

const WATCH_LIST = [
  {user:"edge_gamer_55",  av:"EG", bg:"rgba(255,80,0,.2)",      badge:"escalating", reason:"Sent hostile replies to 6 different users this week. No reports yet but pattern is forming.",       games:["Apex Legends"],    since:"3 days"},
  {user:"salty_rank_push",av:"SR", bg:"rgba(255,204,0,.15)",     badge:"pattern",    reason:"Repeated 'quit or get kicked' type messages in LFG posts. 11 instances in 2 weeks.",               games:["Valorant","League"], since:"2 weeks"},
  {user:"anon_viewer_303",av:"AV", bg:"rgba(255,255,255,.08)",   badge:"borderline", reason:"Comments in Elden Ring community approach but don't cross the line. WayFinder flagged for review.",  games:["Elden Ring"],       since:"5 days"},
];

function AdminDashboard({ navigate }) {
  const [adminTab,    setAdminTab]    = useState("overview");
  const [expandedRep, setExpandedRep] = useState(null);
  const [actioned,    setActioned]    = useState(new Set());
  const [modWfLoading,setModWfLoading]= useState(null);
  const [modWfShown,  setModWfShown]  = useState(new Set());
  const cvRef = useRef(null);

  // Sparkline chart
  useEffect(() => {
    if (adminTab !== "overview") return;
    const cv = cvRef.current; if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.offsetWidth * window.devicePixelRatio;
    const H = cv.offsetHeight * window.devicePixelRatio;
    cv.width = W; cv.height = H;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    const cw = cv.offsetWidth, ch = cv.offsetHeight;
    const data = ADMIN_STATS.signupTrend;
    const maxV = Math.max(...data);
    const minV = Math.min(...data);
    const pts  = data.map((v,i) => ({
      x: (i / (data.length-1)) * cw,
      y: ch - ((v - minV) / (maxV - minV)) * (ch * .8) - ch * .1,
    }));
    // Gradient fill
    const grad = ctx.createLinearGradient(0,0,0,ch);
    grad.addColorStop(0, "rgba(192,132,252,.3)");
    grad.addColorStop(1, "rgba(192,132,252,0)");
    ctx.beginPath();
    ctx.moveTo(pts[0].x, ch);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length-1].x, ch);
    ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();
    // Line
    ctx.beginPath();
    pts.forEach((p,i) => i === 0 ? ctx.moveTo(p.x,p.y) : ctx.lineTo(p.x,p.y));
    ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2;
    ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
  }, [adminTab]);

  const getSLALabel = (slaMin, elapsedMin) => {
    const rem = slaMin - elapsedMin;
    if (rem <= 0) return {label:"OVERDUE", cls:"urgent"};
    if (rem < slaMin * .25) return {label:`${rem}m left`, cls:"urgent"};
    if (rem < slaMin * .5)  return {label:`${rem}m left`, cls:"warn"};
    const h = Math.floor(rem/60), m = rem%60;
    return {label: h > 0 ? `${h}h ${m}m` : `${m}m`, cls:"ok"};
  };

  const handleAction = (reportId, action) => {
    setActioned(p => new Set([...p, reportId+":"+action]));
  };

  const askWayFinder = (reportId) => {
    if (modWfShown.has(reportId)) { setModWfShown(p => { const n=new Set(p); n.delete(reportId); return n; }); return; }
    setModWfLoading(reportId);
    setTimeout(() => {
      setModWfLoading(null);
      setModWfShown(p => new Set([...p, reportId]));
    }, 1200);
  };

  const openReports = MOD_REPORTS.filter(r => !actioned.has(r.id+":dismiss") && !actioned.has(r.id+":ban") && !actioned.has(r.id+":suspend"));

  const TABS = [
    {id:"overview", label:"Overview"},
    {id:"reports",  label:`Reports ${openReports.length > 0 ? "("+openReports.length+")" : ""}`},
    {id:"watchlist",label:"Watch List"},
    {id:"users",    label:"Users"},
    {id:"log",      label:"Action Log"},
  ];

  return (
    <div className="admin-wrap">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-title">
          <div className="admin-live-dot"/>
          Admin Dashboard
          <div className="admin-badge">Internal Only</div>
        </div>
        <div style={{fontSize:12,color:"rgba(255,255,255,.3)",fontFamily:"'JetBrains Mono',monospace"}}>
          URBN LGND - Super Admin - {new Date().toLocaleDateString("en-GB")}
        </div>
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        {TABS.map(t => (
          <div key={t.id} className={`admin-tab${adminTab===t.id?" active":""}`}
            onClick={() => setAdminTab(t.id)}>
            {t.label}
          </div>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {adminTab === "overview" && (
        <>
          {/* Stat cards */}
          <div className="admin-stats">
            {[
              {icon:"profile", label:"Total Signups",  val:"12,847", delta:"+247 today",  dir:"up",   color:"#c084fc"},
              {icon:"⚡", label:"Daily Active",   val:"3,241",  delta:"+12% vs last week", dir:"up", color:"#5bc8ff"},
              {icon:"dev", label:"Monthly Active", val:"12,847", delta:"100% retention",    dir:"up", color:"#00c896"},
              {icon:"safety", label:"Shield Accounts",val:"1,834",  delta:"14.3% of users",    dir:"",   color:"#00c896"},
              {icon:"warning", label:"Open Reports",   val:String(openReports.length), delta:"14 total, 1 P1", dir: openReports.length>10?"down":"up", color:"#ff4d6a"},
              {icon:"⏱️", label:"Avg Resolution", val:"38m",   delta:"-4m vs last week",  dir:"up",  color:"#ffcc00"},
              {icon:"video", label:"Clips Posted",   val:"4,821",  delta:"+18% this week",    dir:"up",  color:"#ff7a3c"},
              {icon:"discuss", label:"Discussions",    val:"9,302",  delta:"+23% this week",    dir:"up",  color:"#a78bfa"},
            ].map(s => (
              <div key={s.label} className="admin-stat" style={{"--stat-color":s.color}}>
                <span className="admin-stat-icon">{s.icon}</span>
                <div className="admin-stat-val">{s.val}</div>
                <div className="admin-stat-label">{s.label}</div>
                <div className={`admin-stat-delta ${s.dir}`}>
                  {s.dir==="up"?"↑":s.dir==="down"?"↓":""} {s.delta}
                </div>
              </div>
            ))}
          </div>

          <div className="admin-grid admin-grid-3" style={{marginBottom:16}}>
            {/* Signup trend sparkline */}
            <div className="admin-panel">
              <div className="admin-panel-head">
                <div className="admin-panel-title">Signups — Last 30 Days</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,.3)"}}>+24% vs previous period</div>
              </div>
              <div className="admin-panel-body" style={{paddingTop:8,paddingBottom:8}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:10,color:"rgba(255,255,255,.25)",fontFamily:"'JetBrains Mono',monospace"}}>88</span>
                  <span style={{fontSize:10,color:"rgba(255,255,255,.25)",fontFamily:"'JetBrains Mono',monospace"}}>512</span>
                </div>
                <canvas ref={cvRef} className="admin-sparkline"/>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
                  <span style={{fontSize:10,color:"rgba(255,255,255,.25)"}}>30 days ago</span>
                  <span style={{fontSize:10,color:"rgba(255,255,255,.25)"}}>Today</span>
                </div>
              </div>
            </div>

            {/* Section usage */}
            <div className="admin-panel">
              <div className="admin-panel-head">
                <div className="admin-panel-title">Section Engagement (%DAU)</div>
              </div>
              <div className="admin-panel-body">
                {ADMIN_STATS.sectionUsage.map(s => (
                  <div key={s.label} className="chart-bar-row">
                    <div className="chart-bar-label">{s.label}</div>
                    <div className="chart-bar-track">
                      <div className="chart-bar-fill" style={{width:`${s.val}%`,background:s.color}}/>
                    </div>
                    <div className="chart-bar-val">{s.val}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="admin-grid admin-grid-2">
            {/* Top games */}
            <div className="admin-panel">
              <div className="admin-panel-head">
                <div className="admin-panel-title">Top Games by Followers</div>
              </div>
              <div className="admin-panel-body">
                {ADMIN_STATS.topGames.map((g,i) => (
                  <div key={g.name} className="chart-bar-row">
                    <div className="chart-bar-label" style={{fontSize:11}}>{g.name}</div>
                    <div className="chart-bar-track">
                      <div className="chart-bar-fill" style={{width:`${(g.followers/5000)*100}%`,background:g.color}}/>
                    </div>
                    <div className="chart-bar-val">{(g.followers/1000).toFixed(1)}K</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live activity feed */}
            <div className="admin-panel">
              <div className="admin-panel-head">
                <div className="admin-panel-title">Live Activity</div>
                <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#00c896"}}>
                  <div className="admin-live-dot" style={{width:6,height:6}}/>Live
                </div>
              </div>
              <div className="admin-panel-body" style={{padding:"8px 14px"}}>
                {ADMIN_STATS.activityFeed.map((a,i) => (
                  <div key={i} className="activity-item">
                    <div className="activity-icon" style={{background:a.bg}}>{a.icon}</div>
                    <div className="activity-text">{a.text}</div>
                    <div className="activity-time">{a.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── MOD REPORTS ── */}
      {adminTab === "reports" && (
        <>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16,flexWrap:"wrap"}}>
            <div style={{fontWeight:700,fontSize:15}}>Open Reports</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,.35)"}}>{openReports.length} open - {openReports.filter(r=>r.priority==="p1").length} P1 critical</div>
            <div style={{marginLeft:"auto",fontSize:11,color:"rgba(255,255,255,.25)"}}>WayFinder mod assist active</div>
          </div>

          {/* Priority legend */}
          <div style={{display:"flex",gap:14,marginBottom:16,flexWrap:"wrap"}}>
            {[{cls:"p1",label:"P1 - Child Safety (1hr SLA)"},{cls:"p2",label:"P2 - Harassment / Hate (4hr SLA)"},{cls:"p3",label:"P3 - Spam / IP (24hr SLA)"}].map(p=>(
              <div key={p.cls} style={{display:"flex",alignItems:"center",gap:6,fontSize:11}}>
                <div className={`mod-priority ${p.cls}`}>{p.cls.toUpperCase()}</div>
                <span style={{color:"rgba(255,255,255,.3)"}}>{p.label}</span>
              </div>
            ))}
          </div>

          <div className="admin-panel">
            <div className="mod-queue">
              {openReports.length === 0 ? (
                <div style={{padding:"40px 18px",textAlign:"center",color:"rgba(255,255,255,.25)"}}>
                  <div style={{fontSize:32,marginBottom:8}}>✓</div>
                  All reports resolved. Queue is clear.
                </div>
              ) : openReports.map(rep => {
                const sla = getSLALabel(rep.slaMin, rep.elapsedMin);
                const isExpanded = expandedRep === rep.id;
                return (
                  <div key={rep.id} className="mod-report">
                    <div className="mod-report-head" onClick={()=>setExpandedRep(isExpanded?null:rep.id)}>
                      <div className={`mod-priority ${rep.priority}`}>{rep.priority.toUpperCase()}</div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontWeight:700,fontSize:13,marginBottom:2}}>{rep.category}</div>
                        <div style={{fontSize:11,color:"rgba(255,255,255,.35)"}}>
                          Reported by <strong style={{color:"rgba(255,255,255,.6)"}}>{rep.reporter}</strong>
                          {" - "}Reported: <strong style={{color:"rgba(255,255,255,.6)"}}>{rep.reported}</strong>
                        </div>
                      </div>
                      <div className={`mod-sla ${sla.cls}`}>{sla.label}</div>
                      <div style={{fontSize:14,color:"rgba(255,255,255,.3)",marginLeft:8}}>{isExpanded?"▲":"▼"}</div>
                    </div>

                    {isExpanded && (
                      <div className="mod-report-expand">
                        {/* User history */}
                        <div className="mod-user-row">
                          <div style={{width:30,height:30,borderRadius:"50%",background:rep.reportedBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"#fff",flexShrink:0}}>{rep.reportedAv}</div>
                          <div style={{flex:1}}>
                            <div style={{fontSize:12,fontWeight:700,marginBottom:1}}>{rep.reported}</div>
                            <div style={{fontSize:11,color:"rgba(255,255,255,.35)"}}>{rep.context}</div>
                          </div>
                          <div style={{fontSize:11,color:"rgba(255,255,255,.35)"}}>
                            {rep.priorActions > 0 ? <span style={{color:"#ff7a3c",fontWeight:700}}>{rep.priorActions} prior actions</span> : "No prior actions"}
                          </div>
                        </div>

                        {/* Reported content */}
                        <div className="mod-content-box">{rep.content}</div>

                        {/* WayFinder assessment */}
                        <div className="mod-wf-panel">
                          <div className="mod-wf-head">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                              <line x1="12" y1="3" x2="20" y2="8" stroke="#a78bfa" strokeWidth="1.2" opacity=".8"/>
                              <line x1="20" y1="8" x2="17" y2="17" stroke="#a78bfa" strokeWidth="1.2" opacity=".8"/>
                              <line x1="17" y1="17" x2="7" y2="20" stroke="#a78bfa" strokeWidth="1.2" opacity=".8"/>
                              <line x1="7" y1="20" x2="4" y2="11" stroke="#a78bfa" strokeWidth="1.2" opacity=".8"/>
                              <line x1="4" y1="11" x2="12" y2="3" stroke="#a78bfa" strokeWidth="1.2" opacity=".8"/>
                              <circle cx="12" cy="3" r="2" fill="#c084fc"/>
                              <circle cx="20" cy="8" r="1.5" fill="#a78bfa"/>
                              <circle cx="17" cy="17" r="1.5" fill="#5bc8ff"/>
                              <circle cx="7" cy="20" r="1.5" fill="#a78bfa"/>
                              <circle cx="4" cy="11" r="2" fill="#c084fc"/>
                            </svg>
                            <div className="mod-wf-name">WayFinder Assessment</div>
                            <div style={{marginLeft:"auto",fontSize:9,padding:"2px 7px",borderRadius:99,
                              background:`rgba(${rep.wfSeverity==="critical"?"255,23,68":rep.wfSeverity==="high"?"255,122,60":rep.wfSeverity==="medium"?"255,204,0":"0,200,150"},.12)`,
                              color:rep.wfSeverity==="critical"?"#ff4d6a":rep.wfSeverity==="high"?"#ff7a3c":rep.wfSeverity==="medium"?"#ffcc00":"#00c896",
                              fontWeight:800,letterSpacing:.5,textTransform:"uppercase",
                              border:`1px solid rgba(${rep.wfSeverity==="critical"?"255,23,68":rep.wfSeverity==="high"?"255,122,60":rep.wfSeverity==="medium"?"255,204,0":"0,200,150"},.25)`,
                            }}>{rep.wfSeverity}</div>
                          </div>
                          <div className="mod-wf-text">{rep.wfAssessment}</div>
                        </div>

                        {/* Actions */}
                        <div className="mod-actions">
                          <button className="mod-action-btn warn"    onClick={()=>handleAction(rep.id,"warn")}>
                            {actioned.has(rep.id+":warn") ? "✓ Warning sent" : "⚠ Send Warning"}
                          </button>
                          <button className="mod-action-btn suspend" onClick={()=>handleAction(rep.id,"suspend")}>Suspend</button>
                          <button className="mod-action-btn ban"     onClick={()=>handleAction(rep.id,"ban")}>Ban Account</button>
                          <button className="mod-action-btn dismiss" onClick={()=>handleAction(rep.id,"dismiss")}>Dismiss</button>
                          {rep.priority === "p1" && (
                            <button className="mod-action-btn escalate" onClick={()=>handleAction(rep.id,"escalate")}>
                              {actioned.has(rep.id+":escalate") ? "✓ Escalated to safety team" : "Escalate to Safety Team"}
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* ── WATCH LIST ── */}
      {adminTab === "watchlist" && (
        <>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16,flexWrap:"wrap"}}>
            <div style={{fontWeight:700,fontSize:15}}>Proactive Watch List</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,.35)"}}>{WATCH_LIST.length} accounts flagged by WayFinder monitor</div>
          </div>
          <div style={{background:"rgba(192,132,252,.06)",border:"1px solid rgba(192,132,252,.15)",borderRadius:12,padding:"12px 16px",marginBottom:16,display:"flex",gap:12,alignItems:"center"}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <line x1="12" y1="3" x2="20" y2="8" stroke="#a78bfa" strokeWidth="1.2"/>
              <line x1="20" y1="8" x2="17" y2="17" stroke="#a78bfa" strokeWidth="1.2"/>
              <line x1="17" y1="17" x2="7" y2="20" stroke="#a78bfa" strokeWidth="1.2"/>
              <line x1="7" y1="20" x2="4" y2="11" stroke="#a78bfa" strokeWidth="1.2"/>
              <line x1="4" y1="11" x2="12" y2="3" stroke="#a78bfa" strokeWidth="1.2"/>
              <circle cx="12" cy="3" r="2" fill="#c084fc"/>
            </svg>
            <div style={{fontSize:12,color:"rgba(255,255,255,.55)"}}>
              WayFinder scans public activity every 15 minutes and flags accounts showing patterns that may escalate. These have not been reported yet — no action required, but awareness is recommended.
            </div>
          </div>
          <div className="admin-panel">
            {WATCH_LIST.map((w,i) => (
              <div key={w.user} className="watch-item">
                <div style={{width:34,height:34,borderRadius:"50%",background:w.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:"#fff",flexShrink:0}}>{w.av}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
                    <span style={{fontWeight:700,fontSize:13}}>{w.user}</span>
                    <div className={`watch-badge ${w.badge}`}>{w.badge}</div>
                    <span style={{fontSize:11,color:"rgba(255,255,255,.25)",marginLeft:"auto"}}>Flagged {w.since} ago</span>
                  </div>
                  <div style={{fontSize:12,color:"rgba(255,255,255,.45)",lineHeight:1.5,marginBottom:4}}>{w.reason}</div>
                  <div style={{display:"flex",gap:5}}>
                    {w.games.map(g => <span key={g} style={{fontSize:10,padding:"1px 7px",borderRadius:99,background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.08)",color:"rgba(255,255,255,.35)"}}>{g}</span>)}
                  </div>
                </div>
                <div style={{display:"flex",gap:6,flexShrink:0}}>
                  <button className="mod-action-btn warn" style={{fontSize:11,padding:"5px 10px"}}>Watch</button>
                  <button className="mod-action-btn dismiss" style={{fontSize:11,padding:"5px 10px"}}>Clear</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── USERS ── */}
      {adminTab === "users" && (
        <div className="admin-panel">
          <div className="admin-panel-head">
            <div className="admin-panel-title">User Management</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,.3)"}}>12,847 total accounts</div>
          </div>
          <div className="admin-panel-body">
            <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
              <input style={{flex:1,minWidth:200,background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.09)",borderRadius:10,padding:"9px 13px",color:"#fff",fontSize:13,outline:"none",fontFamily:"'Plus Jakarta Sans',sans-serif"}} placeholder="Search by gamertag or email..."/>
              {["All","Shield","Suspended","Banned","Admins"].map(f=>(
                <div key={f} style={{padding:"8px 14px",borderRadius:99,fontSize:12,fontWeight:600,cursor:"pointer",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",color:"rgba(255,255,255,.45)",transition:"all .13s"}}>{f}</div>
              ))}
            </div>
            {[
              {user:"URBN LGND",  av:"DEFAULT_USER", bg:"linear-gradient(135deg,#9d6eff,#00e5ff)",  role:"Super Admin", joined:"Jan 2024",  status:"Active",   shield:false},
              {user:"VoidSniperX",  av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)",  role:"Creator",     joined:"Feb 2024",  status:"Active",   shield:false},
              {user:"KiraFlames",   av:"KF", bg:"linear-gradient(135deg,#d97706,#ffcc00)",  role:"Member",      joined:"Feb 2024",  status:"Active",   shield:false},
              {user:"NovaDrift",    av:"ND", bg:"linear-gradient(135deg,#4c1d95,#9d6eff)",  role:"Moderator",   joined:"Mar 2024",  status:"Active",   shield:false},
              {user:"LittleDragon_23",av:"LD",bg:"rgba(0,200,150,.2)",                      role:"Member",      joined:"Mar 2024",  status:"Shield",   shield:true},
              {user:"ToxicPlayer99",av:"TP", bg:"rgba(255,80,0,.2)",                        role:"Member",      joined:"Aug 2024",  status:"Suspended",shield:false},
              {user:"promo_bot_x",  av:"PB", bg:"rgba(255,204,0,.1)",                       role:"Member",      joined:"Dec 2024",  status:"Banned",   shield:false},
            ].map((u,i) => (
              <div key={u.user} style={{display:"flex",gap:12,alignItems:"center",padding:"11px 0",borderBottom:i<6?"1px solid rgba(255,255,255,.05)":"none"}}>
                <div style={{width:34,height:34,borderRadius:"50%",background:u.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:"#fff",flexShrink:0}}></div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2}}>
                    <span style={{fontWeight:700,fontSize:13}}>{u.user}</span>
                    {u.shield && <span style={{fontSize:9,padding:"1px 5px",borderRadius:99,background:"rgba(0,200,150,.12)",color:"#00c896",border:"1px solid rgba(0,200,150,.25)",fontWeight:800}}>SHIELD</span>}
                    <span style={{fontSize:9,padding:"1px 5px",borderRadius:99,fontWeight:700,
                      background:u.status==="Active"?"rgba(0,200,150,.08)":u.status==="Suspended"?"rgba(255,122,60,.1)":u.status==="Banned"?"rgba(255,23,68,.1)":"rgba(0,200,150,.08)",
                      color:u.status==="Active"?"#00c896":u.status==="Suspended"?"#ff7a3c":u.status==="Banned"?"#ff4d6a":"#00c896",
                      border:`1px solid ${u.status==="Active"?"rgba(0,200,150,.2)":u.status==="Suspended"?"rgba(255,122,60,.2)":u.status==="Banned"?"rgba(255,23,68,.2)":"rgba(0,200,150,.2)"}`,
                    }}>{u.status.toUpperCase()}</span>
                  </div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,.3)"}}>{u.role} - Joined {u.joined}</div>
                </div>
                <div style={{display:"flex",gap:6}}>
                  <button className="mod-action-btn dismiss" style={{fontSize:11,padding:"4px 9px"}}>View</button>
                  {u.status === "Active" && <button className="mod-action-btn suspend" style={{fontSize:11,padding:"4px 9px"}}>Suspend</button>}
                  {u.status === "Suspended" && <button className="mod-action-btn warn" style={{fontSize:11,padding:"4px 9px"}}>Unsuspend</button>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── ACTION LOG ── */}
      {adminTab === "log" && (
        <div className="admin-panel">
          <div className="admin-panel-head">
            <div className="admin-panel-title">Moderation Action Log</div>
          </div>
          <div className="admin-panel-body">
            {[
              {action:"Warning issued",    user:"edge_lord_42",   mod:"NovaDrift",  reason:"Hate speech in Destiny Builders",         time:"2h ago",  color:"#ffcc00"},
              {action:"7-day suspension",  user:"ToxicPlayer99",  mod:"URBN LGND",reason:"Repeated harassment after LFG rejection",  time:"1d ago",  color:"#ff7a3c"},
              {action:"Clip removed",      user:"clip_stealer",   mod:"NovaDrift",  reason:"Copyright infringement, proof provided",   time:"2d ago",  color:"#ff7a3c"},
              {action:"Account banned",    user:"spam_bot_44",    mod:"URBN LGND",reason:"Spam bot, external link harvesting",        time:"3d ago",  color:"#ff4d6a"},
              {action:"Report dismissed",  user:"grumpy_gamer_2", mod:"NovaDrift",  reason:"Context review: heated argument, not harassment", time:"4d ago", color:"rgba(255,255,255,.3)"},
              {action:"P1 escalated",      user:"anon_4921",      mod:"System",     reason:"AI flag: potential CSAM-adjacent content", time:"5d ago",  color:"#ff4d6a"},
            ].map((l,i) => (
              <div key={i} style={{display:"flex",gap:12,padding:"11px 0",borderBottom:i<5?"1px solid rgba(255,255,255,.05)":"none",alignItems:"flex-start"}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:l.color,flexShrink:0,marginTop:5}}/>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700,marginBottom:2}}>{l.action} <span style={{color:"rgba(255,255,255,.5)",fontWeight:400}}>on</span> {l.user}</div>
                  <div style={{fontSize:12,color:"rgba(255,255,255,.4)"}}>{l.reason}</div>
                </div>
                <div style={{fontSize:11,color:"rgba(255,255,255,.25)",flexShrink:0,textAlign:"right"}}>
                  <div>{l.time}</div>
                  <div style={{marginTop:2,color:"rgba(255,255,255,.2)"}}>by {l.mod}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SafetyCentrePage({ isHaven, onReport }) {
  const PILLARS = [
    { icon:"safety", title:"Arden Shield Mode",   desc:"Users under 18 automatically enter Arden Shield mode  -  content filters on, DMs restricted, communities moderated. Safe by default, not by request.", color:T.green },
    { icon:"age_gate", title:"Age Verification",    desc:"Date of birth collected at signup. Under-13s require parental consent and a supervised account before accessing any platform features.", color:T.accent },
    { icon:"✅", title:"Content Ratings",     desc:"Every community and post carries a rating  -  All Ages, Teen, or Mature. Arden Shield accounts cannot see Teen+ content without parental override.", color:T.gold },
    { icon:"⚑",  title:"One-Tap Reporting",  desc:"Every clip, post, comment, and profile has a visible report button. Reports are reviewed within 24 hours. Child safety reports within 1 hour.", color:T.orange },
    { icon:"🤖", title:"Automated Detection", desc:"AI-assisted content scanning flags potentially harmful content before it's reviewed by humans. Not a replacement for human moderation  -  an accelerant.", color:T.purple },
    { icon:"🔒", title:"DM Restrictions",    desc:"Arden Shield users can only message mutual follows. No adult can initiate a conversation with a minor they don't mutually follow.", color:T.red },
  ];

  const COMMITMENTS = [
    { icon:"⚡", title:"24-hour review SLA",        desc:"Every reported piece of content is reviewed by a human moderator within 24 hours. Child safety reports within 1 hour, always." },
    { icon:"search", title:"No strangers in DMs",       desc:"We do not allow adults to cold-message minors. DMs between unknown parties are blocked by default for all Arden Shield accounts." },
    { icon:"📋", title:"Transparent enforcement",  desc:"We publish quarterly moderation transparency reports  -  what was reported, what was removed, and what actions were taken." },
    { icon:"🚨", title:"Law enforcement cooperation",desc:"We cooperate fully with law enforcement on any investigation involving child safety. We do not need a court order to escalate CSAM reports." },
    { icon:"support", title:"Real people, real contact", desc:"Our Trust & Safety team is reachable by email 7 days a week. There is always a human at safety@arden.gg." },
  ];

  const MOD_QUEUE = [
    { type:"⚑", title:"Clip flagged for violence",       meta:"Apex Legends . reported 12m ago",     urgency:"review" },
    { type:"🛡️", title:"Minor safety concern  -  DM",       meta:"Anonymous report . 4m ago",            urgency:"urgent" },
    { type:"⚑", title:"Hate speech in discussion thread",meta:"League of Legends . 38m ago",          urgency:"review" },
    { type:"(c)️", title:"Possible IP violation  -  clip",    meta:"Elden Ring community . 1h ago",        urgency:"review" },
  ];

  return (
    <div className="safety-shell">
      {/* hero */}
      <div className="safety-hero">
        <div className="safety-hero-grid"/>
        <div className="safety-hero-glow"/>
        <div className="safety-shield"><Icon name="safety" size={48}/></div>
        <div className="safety-title">Safety Centre</div>
        <div className="safety-sub">
          Arden is a community for everyone  -  including younger players. This page explains exactly how we protect our community, and what to do if something goes wrong.
        </div>
        <div style={{display:"flex",gap:12,justifyContent:"center",marginTop:24,flexWrap:"wrap",position:"relative",zIndex:1}}>
          <button className="btn" style={{background:T.red,color:"#fff",border:"none"}} onClick={onReport}>
            ⚑ Report Something Now
          </button>
          <button className="btn btn-ghost"><Icon name="messages" size={14}/> Contact Safety Team</button>
        </div>
      </div>

      <div className="safety-body">

        {/* quick stats */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:10,marginBottom:32}}>
          {[
            ["24h",  "Max review time",    T.accent],
            ["1h",   "Child safety SLA",   T.red],
            ["100%", "Reports get reviewed",T.green],
            ["0",    "Ads targeting minors",T.gold],
          ].map(([n,l,c])=>(
            <div key={l} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:"14px 16px",textAlign:"center"}}>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:26,color:c,marginBottom:3}}>{n}</div>
              <div style={{fontSize:11,color:T.textDim,textTransform:"uppercase",letterSpacing:".8px"}}>{l}</div>
            </div>
          ))}
        </div>

        {/* how we protect */}
        <div className="safety-section">
          <div className="safety-section-title">How We Protect the Community</div>
          <div className="safety-cards">
            {PILLARS.map(p=>(
              <div key={p.title} className="safety-card" style={{"--sc":p.color}}>
                <div className="sc-icon"><Icon name={p.icon} size={28}/></div>
                <div className="sc-title">{p.title}</div>
                <div className="sc-desc">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* content ratings explained */}
        <div className="safety-section">
          <div className="safety-section-title">Content Ratings</div>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:10}}>
            {[
              { cls:"cr-all",   label:"ALL AGES", desc:"Suitable for all players. No mature themes, violence, or strong language. Visible to Arden Shield accounts." },
              { cls:"cr-teen",  label:"TEEN",     desc:"Mild violence, competitive content, some strong language. Visible to 13+ accounts. Requires parent override for Arden Shield." },
              { cls:"cr-mature",label:"MATURE",   desc:"Strong violence, adult themes, explicit language. 18+ accounts only. Completely invisible to Arden Shield." },
            ].map(r=>(
              <div key={r.label} style={{flex:1,minWidth:200,background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:"14px 15px"}}>
                <div style={{marginBottom:8}}><span className={`content-rating ${r.cls}`}>{r.label}</span></div>
                <div style={{fontSize:12,color:T.textDim,lineHeight:1.6}}>{r.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* commitments */}
        <div className="safety-section">
          <div className="safety-section-title">Our Commitments</div>
          {COMMITMENTS.map(c=>(
            <div key={c.title} className="safety-commitment">
              <div className="sc-check">{c.icon}</div>
              <div>
                <div className="sc-comm-title">{c.title}</div>
                <div className="sc-comm-desc">{c.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* contact */}
        <div className="safety-section">
          <div className="safety-section-title">Get Help</div>
          <div className="safety-contact-grid">
            {[
              { icon:"🚨", title:"Emergency",          desc:"If someone is in immediate danger, call 999 (UK) or 911 (US)", color:T.red },
              { icon:"safety", title:"Child Safety",       desc:"safety@arden.gg  -  reviewed within 1 hour", color:T.green },
              { icon:"⚑",  title:"Report Content",     desc:"Use the report button on any post, clip or profile", color:T.orange },
              { icon:"messages", title:"General Safety",     desc:"safety@arden.gg  -  reviewed within 24 hours", color:T.accent },
              { icon:"👨‍👩‍👧", title:"For Parents",        desc:"parents@arden.gg  -  parental controls and account help", color:T.gold },
              { icon:"discuss", title:"Live Support",       desc:"Real-time chat available Mon-Fri 9am-9pm GMT", color:T.purple },
            ].map(c=>(
              <div key={c.title} className="safety-contact-card" style={{"--cc":c.color}}>
                <div className="scc-icon">{c.icon}</div>
                <div className="scc-title">{c.title}</div>
                <div className="scc-desc">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* external resources */}
        <div className="safety-section">
          <div className="safety-section-title">External Resources</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:10}}>
            {[
              { name:"NSPCC (UK)",             url:"nspcc.org.uk",    desc:"Child protection charity  -  helpline 0808 800 5000" },
              { name:"Internet Watch Foundation",url:"iwf.org.uk",   desc:"Report CSAM and illegal content online" },
              { name:"Childline",               url:"childline.org.uk",desc:"Free, private support for young people under 19" },
              { name:"Cybersmile Foundation",   url:"cybersmile.org", desc:"Cyberbullying support and crisis help" },
            ].map(r=>(
              <div key={r.name} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:11,padding:"13px 14px"}}>
                <div style={{fontSize:13,fontWeight:700,marginBottom:3,color:T.accent}}>{r.name}</div>
                <div style={{fontSize:11,color:T.textDim,marginBottom:4}}>{r.url}</div>
                <div style={{fontSize:11,color:T.textMid,lineHeight:1.5}}>{r.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{textAlign:"center",padding:"20px 0 10px",fontSize:12,color:T.textDim,lineHeight:1.7}}>
          Arden Safety Centre . Last updated March 2025 . safety@arden.gg<br/>
          <span style={{fontSize:11}}>We review and update these policies quarterly. Studio partners are required to agree to our Child Safety Policy before their dev account is activated.</span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------
//  COMMUNITY SPACES DATA
// ---------------------------------------------
const COMM_SPACES = {
  1: { // Apex IGL Academy
    textChannels: [
      { id:"general",   name:"general",       icon:"#", topic:"Welcome to IGL Academy. Keep it respectful.", badge:3 },
      { id:"feed",     name:"clip-review",   icon:"#", topic:"Post your ranked clips for feedback." },
      { id:"strategy",  name:"strategy",      icon:"#", topic:"Rotations, comp theory, meta discussion." },
      { id:"lfg",       name:"looking-for-group", icon:"#", topic:"Find your ranked squad." },
      { id:"patchnotes",  name:"patch-notes",    icon:"pin", topic:"Official Apex patch notes and reactions.", badge:1 },
      { id:"tournaments", name:"tournaments",    icon:"ranks", topic:"Community brackets and organised competitions.", badge:"NEW" },
    ],
    voiceChannels: [
      { id:"lobby",   name:"General Lobby",   members:[
        {name:"VoidSniperX", av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)", speaking:true, muted:false},
        {name:"NovaDrift",   av:"ND", bg:"linear-gradient(135deg,#4c1d95,#9d6eff)", speaking:false, muted:false},
        {name:"KiraFlames",  av:"KF", bg:"linear-gradient(135deg,#d97706,#ffcc00)", speaking:false, muted:true},
      ]},
      { id:"ranked",  name:"Ranked Comms",    members:[] },
      { id:"scrim",   name:"Scrim Room",       members:[
        {name:"TacticalOwl", av:"TO", bg:"linear-gradient(135deg,#0e7490,#00e5ff)", speaking:true, muted:false},
      ]},
    ],
    messages: {
      general: [
        { id:1,  user:"VoidSniperX", av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"owner", text:"Welcome back everyone. New season meta drops tomorrow  -  let's have a strategy thread ready before ranked resets.", time:"Today at 9:14 AM", date:"Today", reactions:[{e:"🔥",n:8,mine:false},{e:"✅",n:12,mine:true}] },
        { id:2,  user:"NovaDrift",   av:"ND", bg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"mod",   text:"Running Horizon/Caustic/Bloodhound triple stack again? Or are we pivoting to Lifeline after the patch?", time:"9:18 AM", date:"Today", grouped:false },
        { id:3,  user:"KiraFlames",  av:"KF", bg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"member",text:"Lifeline rez is cooked after the nerf. We're back to Conduit imo", time:"9:21 AM", date:"Today", grouped:false, reactions:[{e:"💯",n:5,mine:false}] },
        { id:4,  user:"VoidSniperX", av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"owner", text:"Agree on Conduit. She's the movement-fight meta pick right now. IGL will be me, Void on flank, Kira on support.", time:"9:23 AM", date:"Today", grouped:false },
        { id:5,  user:"TacticalOwl", av:"TO", bg:"linear-gradient(135deg,#0e7490,#00e5ff)", role:"member",text:"Can I get eyes on my clip from last night? Got a 1v3 on Storm Point ring 4 that I think shows some good IGL decision making", time:"9:31 AM", date:"Today", grouped:false, reactions:[{e:"👀",n:14,mine:true}] },
        { id:6,  user:"NovaDrift",   av:"ND", bg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"mod",   text:"Send it in #clip-review 👆", time:"9:32 AM", date:"Today", grouped:true },
      ],
      tournaments: [
        { id:1,  user:"ArdenTeam",  av:"🔮", bg:"linear-gradient(135deg,#1a0840,#9d6eff)", role:"owner", text:"📣 Arden Bracket System is now live in #tournaments! Create single/double elimination or round robin brackets directly in your Space. Auto-seeds from leaderboard rank or manual seeding. First tournament of S23 — who's running one?", time:"Today at 8:00 AM", date:"Today", reactions:[{e:"🏆",n:42,mine:true},{e:"🔥",n:28,mine:false},{e:"🎯",n:19,mine:false}] },
        { id:2,  user:"VoidSniperX", av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"owner", text:"IGL Academy Season 23 Championship just went live ↑ 16-player single elim. Click \"Join Bracket\" above to enter. Check-in opens 1 hour before first match.", time:"Today at 9:05 AM", date:"Today", reactions:[{e:"👀",n:33,mine:false}] },
        { id:3,  user:"TacticalOwl", av:"TO", bg:"linear-gradient(135deg,#0e7490,#00e5ff)", role:"member",text:"Entered! This is exactly what we needed — no more Google Sheets brackets 😭", time:"Today at 9:12 AM", date:"Today", reactions:[{e:"💯",n:11,mine:true}] },
        { id:4,  user:"NovaDrift",   av:"ND", bg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"mod",   text:"8 players checked in already. Format: BO3 Pubs, no restrictions on legends. Results self-reported with screenshot. Finals go in #clip-review.", time:"Today at 9:18 AM", date:"Today", reactions:[{e:"✅",n:9,mine:false}] },
      ],
      strategy: [
        { id:1,  user:"VoidSniperX", av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"owner", text:"Pinning the S23 rotation guide. Mandatory reading before next scrim block.", time:"Yesterday at 6:00 PM", date:"Yesterday", reactions:[{e:"📌",n:22,mine:false}] },
        { id:2,  user:"TacticalOwl", av:"TO", bg:"linear-gradient(135deg,#0e7490,#00e5ff)", role:"member",text:"The Barometer → Thermal Station rotation on E-District is broken right now if you have a Pathfinder. Three teams all funnel through the same chokepoint.", time:"Yesterday at 8:14 PM", date:"Yesterday", grouped:false },
        { id:3,  user:"KiraFlames",  av:"KF", bg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"member",text:"Counter it by rotating through Fragment instead. More third parties but you avoid the death funnel.", time:"Yesterday at 8:22 PM", date:"Yesterday", grouped:false },
      ],
    },
  },
  2: { // Destiny Builders
    textChannels: [
      { id:"general",  name:"general",        icon:"#", topic:"All Guardians welcome. Light and Dark.", badge:7 },
      { id:"builds",   name:"build-lab",      icon:"#", topic:"Share and critique builds. Include DIM links.", badge:2 },
      { id:"raids",    name:"raid-lfg",       icon:"#", topic:"Looking for raid group? Post here." },
      { id:"lore",     name:"lore-deep-dive", icon:"#", topic:"The story so far  -  deep lore discussions." },
      { id:"devnotes",    name:"bungie-updates", icon:"pin", topic:"Official Bungie announcements.", badge:1 },
      { id:"tournaments", name:"tournaments",    icon:"ranks", topic:"Trials of Osiris brackets and raid challenge competitions.", badge:"NEW" },
    ],
    voiceChannels: [
      { id:"orbit",   name:"In Orbit",        members:[
        {name:"LightSeeker", av:"LS", bg:"linear-gradient(135deg,#1a3a5c,#00e5ff)", speaking:false, muted:false},
      ]},
      { id:"raid",    name:"Raid Night",      members:[
        {name:"VoidWarden", av:"VW", bg:"linear-gradient(135deg,#312e81,#9d6eff)", speaking:true, muted:false},
        {name:"URBN LGND",av:"DEFAULT_USER", bg:"linear-gradient(135deg,#9d6eff,#00e5ff)", speaking:false, muted:false},
        {name:"SolarFlare", av:"SF", bg:"linear-gradient(135deg,#b45309,#ff8c42)", speaking:false, muted:true},
      ]},
      { id:"trials",  name:"Trials Prep",     members:[] },
    ],
    messages: {
      general: [
        { id:1, user:"LightSeeker", av:"LS", bg:"linear-gradient(135deg,#1a3a5c,#00e5ff)", role:"owner", text:"Heresy episode is everything. The new exotic feels like Bungie finally remembered what made Year 1 special.", time:"Today at 11:03 AM", date:"Today", reactions:[{e:"🌌",n:31,mine:true},{e:"🔥",n:18,mine:false}] },
        { id:2, user:"VoidWarden",  av:"VW", bg:"linear-gradient(135deg,#312e81,#9d6eff)", role:"mod",   text:"Raid night is Thursday 8pm GMT. We need one more for last wish. Must have done it before. DM me.", time:"11:15 AM", date:"Today", grouped:false, reactions:[{e:"✅",n:5,mine:true}] },
        { id:3, user:"URBN LGND", av:"DEFAULT_USER", bg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"member",text:"The arc warlock build aztecross posted is absolutely unhinged. Fallen Sunstar + Cenotaph + Arc soul spam. Cannot die.", time:"11:28 AM", date:"Today", grouped:false },
      ],
      "build-lab": [
        { id:1, user:"URBN LGND", av:"DEFAULT_USER", bg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"member",text:"Arc Warlock GM build  -  tested on Lightblade this week. 100% clear rate across 6 runs.", time:"Today at 10:44 AM", date:"Today", reactions:[{e:"⚡",n:24,mine:false},{e:"💯",n:11,mine:false}] },
        { id:2, user:"URBN LGND", av:"DEFAULT_USER", bg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"member",text:"Exotic: Fallen Sunstar. Aspects: Arc Soul + Electrostatic Mind. Fragments: Spark of Beacons, Spark of Frequency, Spark of Ions, Spark of Volts.", time:"10:44 AM", date:"Today", grouped:true },
        { id:3, user:"LightSeeker", av:"LS", bg:"linear-gradient(135deg,#1a3a5c,#00e5ff)", role:"owner", text:"This is the build. I'm putting it in the server resources. Kinda wild that Ionic Traces into Cenotaph into infinite grenades is this consistent.", time:"10:52 AM", date:"Today", grouped:false, reactions:[{e:"📌",n:8,mine:false}] },
      ],
    },
  },
};

// ---------------------------------------------
//  COMMUNITY SPACE PAGE
// ---------------------------------------------
function CommunitySpacePage({ community, onBack, onPost, joined }) {
  const spaces = COMM_SPACES[community.id] || COMM_SPACES[1];
  const [activeChannel,  setActiveChannel]  = useState(spaces.textChannels[0].id);
  const [activeVoice,    setActiveVoice]    = useState(null);
  const [inVoice,        setInVoice]        = useState(false);
  const [muted,          setMuted]          = useState(false);
  const [deafened,       setDeafened]       = useState(false);
  const [input,          setInput]          = useState("");
  const [messages,       setMessages]       = useState(
    spaces.messages[spaces.textChannels[0].id] || []
  );
  const [showMembers,    setShowMembers]    = useState(true);
  const msgEndRef = useRef(null);

  const isVoice = activeChannel.startsWith("voice_");
  const channelId = activeChannel.replace("voice_","");

  const currentTextChan = spaces.textChannels.find(c => c.id === activeChannel);
  const currentVoiceChan = spaces.voiceChannels.find(c => c.id === channelId);

  useEffect(() => {
    if (!isVoice) {
      setMessages(spaces.messages[activeChannel] || []);
    }
  }, [activeChannel]);

  useEffect(() => {
    msgEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMsg=()=>{
    if(!input.trim())return;
    const ts=new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});
    const txt=input.trim();
    setMessages(p=>[...p,{id:Date.now(),user:GAMERTAG,av:"DEFAULT_USER",bg:"linear-gradient(135deg,#9d6eff,#00e5ff)",role:"member",text:txt,time:`Today at ${ts}`,date:"Today",grouped:false}]);
    setInput("");
    const ch=spaces.textChannels.find(c=>c.id===activeChannel);
    if(onPost&&ch&&!["announcements","rules","devnotes"].includes(ch.id)&&txt.length>20){
      onPost({id:`sp_${Date.now()}`,type:"discussion",postType:"discussion",user:GAMERTAG,role:"member",avatar:"DEFAULT_USER",avatarBg:"linear-gradient(135deg,#9d6eff,#00e5ff)",tag:community.name,tagColor:community.color||"#9d6eff",time:"just now",title:txt.slice(0,80),body:"",flair:"discuss",votes:0,likes:0,comments:0,shares:0,liked:false,isNew:true,replies:[],fromSpace:community.id,spaceName:community.name,channelName:ch?.name||activeChannel});
    }
  };;

  const ALL_MEMBERS = [
    {name:"VoidSniperX", av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)", role:"Owner", status:"online", statusColor:T.green},
    {name:"NovaDrift",   av:"ND", bg:"linear-gradient(135deg,#4c1d95,#9d6eff)", role:"Mod",   status:"online", statusColor:T.green},
    {name:"TacticalOwl", av:"TO", bg:"linear-gradient(135deg,#0e7490,#00e5ff)", role:"Member",status:"online", statusColor:T.green},
    {name:"KiraFlames",  av:"KF", bg:"linear-gradient(135deg,#d97706,#ffcc00)", role:"Member",status:"idle",   statusColor:T.gold},
    {name:"URBN LGND", av:"DEFAULT_USER", bg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"Member",status:"online", statusColor:T.green},
    {name:"LightSeeker", av:"LS", bg:"linear-gradient(135deg,#1a3a5c,#00e5ff)", role:"Member",status:"offline",statusColor:T.textDim},
    {name:"SolarFlare",  av:"SF", bg:"linear-gradient(135deg,#b45309,#ff8c42)", role:"Member",status:"offline",statusColor:T.textDim},
  ];

  return (
    <div className="comm-space-layout">

      {/* -- CHANNEL SIDEBAR -- */}
      <div className="cs-sidebar">
        <div className="cs-sidebar-header">
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
            <div style={{width:32,height:32,borderRadius:8,background:community.color+"20",border:`1px solid ${community.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{community.emoji}</div>
            <div>
              <div className="cs-comm-name" style={{color:community.color}}>{community.name}</div>
              <div className="cs-comm-online"><div style={{width:6,height:6,borderRadius:"50%",background:T.green}}/>142 online</div>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center",fontSize:11}} onClick={onBack}>
            ← Back to Communities
          </button>
        </div>

        <div className="cs-channel-list">
          {/* Text channels */}
          <div className="cs-section-label">
            Text Channels
            <span style={{cursor:"pointer",fontSize:16,opacity:.5,fontWeight:400}}>+</span>
          </div>
          {spaces.textChannels.map(ch => (
            <div key={ch.id}
              className={`cs-channel${activeChannel===ch.id?" active":""}`}
              onClick={() => setActiveChannel(ch.id)}>
              <span className="cs-channel-icon">{ch.icon}</span>
              <span className="cs-channel-name">{ch.name}</span>
              {ch.badge && <span className="cs-channel-badge">{ch.badge}</span>}
            </div>
          ))}

          {/* Voice channels */}
          <div className="cs-section-label" style={{marginTop:12}}>
            Voice Channels
            <span style={{cursor:"pointer",fontSize:16,opacity:.5,fontWeight:400}}>+</span>
          </div>
          {spaces.voiceChannels.map(ch => (
            <div key={ch.id}>
              <div
                className={`cs-channel${activeChannel==="voice_"+ch.id?" active":""}`}
                onClick={() => {
                  setActiveChannel("voice_"+ch.id);
                  if (inVoice && activeVoice === ch.id) { setInVoice(false); setActiveVoice(null); }
                }}>
                <span className="cs-channel-icon"><Icon name="speaker" size={13}/></span>
                <span className="cs-channel-name">{ch.name}</span>
                {ch.members.length > 0 && (
                  <span style={{fontSize:10,color:T.textDim,marginLeft:"auto"}}>{ch.members.length}</span>
                )}
              </div>
              {ch.members.length > 0 && (
                <div className="cs-voice-members">
                  {ch.members.map(m => (
                    <div key={m.name} className={`cs-voice-member${m.speaking?" speaking":""}`}>
                      <div className="cs-vm-dot"/>
                      <span className="cs-vm-name">{m.name}</span>
                      {m.muted && <span className="cs-vm-mic"><Icon name="muted" size={13}/></span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* User bar */}
        {inVoice && (
          <div style={{padding:"10px 12px",borderTop:`1px solid ${T.border}`,background:T.deep,flexShrink:0}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,#9d6eff,#00e5ff)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"#fff"}}>RZ</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:12,fontWeight:700}}>URBN LGND</div>
                <div style={{fontSize:10,color:T.green,display:"flex",alignItems:"center",gap:4}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:T.green}}/>Voice connected
                </div>
              </div>
              <div style={{display:"flex",gap:4}}>
                <div onClick={()=>setMuted(!muted)} style={{width:26,height:26,borderRadius:7,background:muted?T.redLo:T.card,border:`1px solid ${muted?T.red+"44":T.border}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>{muted?<Icon name="muted" size={13}/>:<Icon name="speaker" size={13}/>}</div>
                <div onClick={()=>setDeafened(!deafened)} style={{width:26,height:26,borderRadius:7,background:deafened?T.redLo:T.card,border:`1px solid ${deafened?T.red+"44":T.border}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>{deafened?<Icon name="deafen" size={13}/>:<Icon name="speaker" size={13}/>}</div>
                <div onClick={()=>{setInVoice(false);setActiveVoice(null);}} style={{width:26,height:26,borderRadius:7,background:T.redLo,border:`1px solid ${T.red}44`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:11,color:T.red,fontWeight:800}}>✕</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* -- MAIN AREA -- */}
      <div className="cs-main">

        {/* header */}
        <div className="cs-main-header">
          <div className="cs-main-channel-name">
            {isVoice ? <><span><Icon name="speaker" size={13}/></span>{currentVoiceChan?.name}</> : <><span style={{color:T.textDim}}>#</span>{currentTextChan?.name}</>}
          </div>
          {!isVoice && currentTextChan?.topic && (
            <div className="cs-main-topic"> -  {currentTextChan.topic}</div>
          )}
          <div style={{marginLeft:"auto",display:"flex",gap:8}}>
            {!isVoice && (
              <button className="btn btn-ghost btn-sm" onClick={()=>setShowMembers(!showMembers)}>
                {showMembers ? "Hide Members" : "Members"}
              </button>
            )}
          </div>
        </div>

        {/* VOICE CHANNEL VIEW */}
        {isVoice ? (
          <div className="cs-voice-main">
            <div style={{textAlign:"center"}}>
              <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:22,marginBottom:4}}>{currentVoiceChan?.name}</div>
              <div style={{fontSize:13,color:T.textDim}}>{community.name} · Voice Channel</div>
            </div>
            <div className="cv-room" style={{borderColor:inVoice?`${T.green}44`:T.border}}>
              <div className="cv-room-header">
                <span style={{fontSize:18}}><Icon name="speaker" size={13}/></span>
                <span style={{fontWeight:700}}>{currentVoiceChan?.name}</span>
                {inVoice && <div className="cv-live-badge"><div className="live-dot" style={{background:T.green}}/>CONNECTED</div>}
              </div>
              <div className="cv-participants">
                {(currentVoiceChan?.members.length > 0 || inVoice) ? (
                  <>
                    {currentVoiceChan?.members.map(m => (
                      <div key={m.name} className={`cv-participant${m.speaking?" speaking":""}`}>
                        <div className="cv-av" style={{background:m.bg}}>
                          <div className="cv-av-ring"/>
                          {m.av==="DEFAULT_USER"?<DefaultAvatar size={28}/>:m.av}
                        </div>
                        <div className="cv-name">{m.name}</div>
                        {m.muted && <span className="cv-mic-off"><Icon name="muted" size={13}/></span>}
                      </div>
                    ))}
                    {inVoice && activeVoice === channelId && (
                      <div className="cv-participant speaking">
                        <div className="cv-av" style={{background:"linear-gradient(135deg,#9d6eff,#00e5ff)"}}>
                          <div className="cv-av-ring"/>RZ
                        </div>
                        <div className="cv-name">URBN LGND</div>
                        {muted && <span className="cv-mic-off"><Icon name="muted" size={13}/></span>}
                      </div>
                    )}
                  </>
                ) : (
                  !inVoice && (
                    <div style={{gridColumn:"1/-1",textAlign:"center",padding:"20px 0",color:T.textDim,fontSize:13}}>
                      No one here yet. Be the first to join.
                    </div>
                  )
                )}
              </div>
              <div className="cv-controls">
                {!inVoice ? (
                  <div className="cv-ctrl active" onClick={()=>{setInVoice(true);setActiveVoice(channelId);}}>
                    <Icon name="speaker" size={14}/> Join Voice Channel
                  </div>
                ) : activeVoice === channelId ? (
                  <>
                    <div className={`cv-ctrl${muted?" danger":""}`} onClick={()=>setMuted(!muted)}>
                      {muted ? <><Icon name="muted" size={13}/> Unmute</> : <><Icon name="speaker" size={13}/> Muted</> }
                    </div>
                    <div className={`cv-ctrl${deafened?" danger":""}`} onClick={()=>setDeafened(!deafened)}>
                      {deafened ? <><Icon name="deafen" size={13}/> Undeafen</> : <><Icon name="speaker" size={13}/> Deafen</>}
                    </div>
                    <div className="cv-ctrl danger" onClick={()=>{setInVoice(false);setActiveVoice(null);}}>
                      ✕ Disconnect
                    </div>
                  </>
                ) : (
                  <div className="cv-ctrl active" onClick={()=>{setInVoice(true);setActiveVoice(channelId);}}>
                    <Icon name="speaker" size={14}/> Switch Here
                  </div>
                )}
              </div>
            </div>
            <div style={{fontSize:12,color:T.textDim,textAlign:"center",maxWidth:380,lineHeight:1.6}}>
              Voice channels use your device microphone. In production this connects via WebRTC  -  crystal clear, end-to-end, inside Arden.
            </div>
          </div>
        ) : (
          /* TEXT CHANNEL VIEW */
          <>
            <div className="cs-messages">
              {messages.map((m, i) => {
                const showDate = i === 0 || messages[i-1]?.date !== m.date;
                return (
                  <React.Fragment key={m.id}>
                    {showDate && (
                      <div className="cs-date-sep">
                        <span className="cs-date-text">{m.date}</span>
                      </div>
                    )}
                    <div className={`cs-msg${m.grouped?" grouped":""}`}>
                      <div className="cs-msg-av" style={{background:m.av==="DEFAULT_USER"?"transparent":m.bg,overflow:"hidden",padding:m.av==="DEFAULT_USER"?0:undefined}}>{m.av==="DEFAULT_USER"?<DefaultAvatar size={28}/>:m.av}</div>
                      <div className="cs-msg-body">
                        {!m.grouped && (
                          <div className="cs-msg-header">
                            <span className="cs-msg-name" style={{
                              color: m.role==="owner" ? T.gold : m.role==="mod" ? T.green : T.text
                            }}>{m.user}</span>
                            {m.role==="owner" && <span style={{fontSize:10,color:T.gold,fontWeight:700,padding:"1px 5px",border:`1px solid ${T.gold}33`,borderRadius:4}}>OWNER</span>}
                            {m.role==="mod" && <span style={{fontSize:10,color:T.green,fontWeight:700,padding:"1px 5px",border:`1px solid ${T.green}33`,borderRadius:4}}>MOD</span>}
                            <span className="cs-msg-time">{m.time}</span>
                          </div>
                        )}
                        <div className="cs-msg-text">{m.text}</div>
                        {m.reactions?.length > 0 && (
                          <div className="cs-msg-reactions">
                            {m.reactions.map((r,ri) => (
                              <div key={ri} className={`cs-reaction${r.mine?" mine":""}`}>
                                {r.e} <span style={{fontSize:11,color:T.textDim}}>{r.n}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
              <div ref={msgEndRef}/>
            </div>

            <div className="cs-input-bar">
              <div className="cs-input-wrap">
                <div className="cs-input-btn">+</div>
                <textarea
                  className="cs-input"
                  rows={1}
                  placeholder={`Message #${currentTextChan?.name}`}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key==="Enter" && !e.shiftKey) { e.preventDefault(); sendMsg(); } }}
                />
                <div className="cs-input-actions">
                  <div className="cs-input-btn"><Icon name="emoji_btn" size={16}/></div>
                  <div className="cs-input-btn"><Icon name="feed" size={16}/></div>
                  <div className="cs-send" onClick={sendMsg}>↑</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* -- MEMBERS SIDEBAR -- */}
      {showMembers && !isVoice && (
        <div className="cs-members">
          <div className="cs-members-section">
            <div className="cs-members-label">Online  -  {ALL_MEMBERS.filter(m=>m.status!=="offline").length}</div>
            {ALL_MEMBERS.filter(m => m.status!=="offline").map(m => (
              <div key={m.name} className="cs-member">
                <div className="cs-member-av" style={{background:m.bg}}>
                  {m.av==="DEFAULT_USER"?<DefaultAvatar size={30}/>:m.av}
                  <div className="cs-member-status" style={{background:m.statusColor}}/>
                </div>
                <div>
                  <div className="cs-member-name">{m.name}</div>
                  <div className="cs-member-role" style={{color: m.role==="Owner"?T.gold : m.role==="Mod"?T.green : T.textDim}}>{m.role}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="cs-members-section">
            <div className="cs-members-label">Offline  -  {ALL_MEMBERS.filter(m=>m.status==="offline").length}</div>
            {ALL_MEMBERS.filter(m => m.status==="offline").map(m => (
              <div key={m.name} className="cs-member" style={{opacity:.4}}>
                <div className="cs-member-av" style={{background:m.bg}}>
                  {m.av==="DEFAULT_USER"?<DefaultAvatar size={30}/>:m.av}
                  <div className="cs-member-status" style={{background:m.statusColor}}/>
                </div>
                <div>
                  <div className="cs-member-name">{m.name}</div>
                  <div className="cs-member-role">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------
//  GAME CARDS FEED
// ---------------------------------------------
// -----------------------------------------------
//  ALL GAMES DATA + GAMES HUB COMPONENT
// -----------------------------------------------
const ALL_GAMES = [
  { id:"apex",    name:"Apex Legends",      emoji:"🎯", color:"#f87171", online:"142K", players:"130M", genre:["FPS","Battle Royale"], tags:["Competitive","Free to Play","Cross-platform"],        rank:"Diamond III",  trending:true  },
  { id:"destiny", name:"Destiny 2",          emoji:"🌌", color:"#00e5ff", online:"89K",  players:"40M",  genre:["FPS","MMO"],            tags:["Co-op","Looter Shooter","Free to Play"],               rank:"1820 PL",      trending:false },
  { id:"elden",   name:"Elden Ring",         emoji:"safety", color:"#ffcc00", online:"54K",  players:"25M",  genre:["RPG","Action"],         tags:["Souls-like","Open World","Co-op"],                    rank:"Elden Lord",   trending:true  },
  { id:"league",  name:"League of Legends",  emoji:"dev", color:"#9d6eff", online:"201K", players:"150M", genre:["MOBA"],                 tags:["Competitive","Team Based","Free to Play"],            rank:"Platinum II",  trending:true  },
  { id:"diablo",  name:"Diablo IV",          emoji:"🔥", color:"#ff8c42", online:"37K",  players:"20M",  genre:["ARPG"],                 tags:["Co-op","Seasonal","Dark Fantasy"],                    rank:"Paragon 120",  trending:false },
  { id:"valo",    name:"Valorant",           emoji:"🔫", color:"#ff4655", online:"98K",  players:"26M",  genre:["FPS","Tactical"],       tags:["Competitive","Team Based","Free to Play"],            rank:"Gold 2",       trending:true  },
  { id:"wow",     name:"World of Warcraft",  emoji:"🏰", color:"#f8b500", online:"61K",  players:"5M",   genre:["MMO","RPG"],            tags:["Subscription","Raiding","PvP"],                       rank:"Mythic raider",trending:false },
  { id:"mc",      name:"Minecraft",          emoji:"⛏️", color:"#5cb85c", online:"312K", players:"238M", genre:["Sandbox","Survival"],   tags:["Cross-platform","Creative","Multiplayer"],            rank:null,           trending:false },
  { id:"r6",      name:"Rainbow Six Siege",  emoji:"🛡️", color:"#0066cc", online:"44K",  players:"80M",  genre:["FPS","Tactical"],       tags:["Competitive","Team Based","Realistic"],               rank:"Platinum",     trending:false },
  { id:"ffxiv",   name:"Final Fantasy XIV",  emoji:"🌸", color:"#c084fc", online:"78K",  players:"30M",  genre:["MMO","RPG"],            tags:["Subscription","Story-rich","Raiding"],               rank:"Savage clear", trending:false },
  { id:"cod",     name:"Call of Duty: BO6",  emoji:"💣", color:"#a3a3a3", online:"124K", players:"100M", genre:["FPS"],                  tags:["Competitive","Battle Royale","Free to Play"],         rank:"Master",       trending:true  },
  { id:"genshin", name:"Genshin Impact",     emoji:"🌙", color:"#4fc3f7", online:"55K",  players:"60M",  genre:["RPG","Gacha"],          tags:["Free to Play","Open World","Co-op"],                  rank:null,           trending:false },
];

function GamesHub({ navigate, isHaven }) {
  const [search,    setSearch]    = useState("");
  const [following, setFollowing] = useState(new Set(["apex","destiny","elden"]));
  const [filter,    setFilter]    = useState("All");

  const toggleFollow = (id) => setFollowing(p => {
    const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n;
  });

  const filtered = ALL_GAMES.filter(g => {
    const matchSearch = g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "All" ? true
      : filter === "Following" ? following.has(g.id)
      : filter === "Trending"  ? g.trending
      : g.genre.includes(filter);
    return matchSearch && matchFilter;
  });

  const FILTERS = ["All","Following","Trending","FPS","RPG","MMO","MOBA","Sandbox"];

  return (
    <div className="games-hub">
      {/* header */}
      <div className="games-hub-header">
        <div>
          <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:22,letterSpacing:"-.5px",marginBottom:3}}>All Games</div>
          <div style={{fontSize:13,color:T.textDim}}>Follow games to get clips, LFG and community updates in your feed</div>
        </div>
        <div className="games-hub-search">
          <Icon name="search" size={16} color={T.textDim}/>
          <input placeholder="Search games..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* filter pills */}
      <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:20}}>
        {FILTERS.map(f => (
          <div key={f} onClick={() => setFilter(f)} style={{
            padding:"5px 14px", borderRadius:99, fontSize:12, fontWeight:600, cursor:"pointer",
            background: filter===f ? T.accentLo : T.card,
            border: `1px solid ${filter===f ? T.accent+"55" : T.border}`,
            color: filter===f ? T.accent : T.textDim, transition:"all .13s",
          }}>{f}</div>
        ))}
      </div>

      {/* games grid */}
      <div className="games-grid">
        {filtered.map(g => (
          <div key={g.id} className="game-hub-card" style={{"--ghc-color": g.color}}
            onClick={() => navigate("feed")}>
            <div className="ghc-banner">
              <div className="ghc-emoji">{g.emoji}</div>
              <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse 60% 80% at 50% 50%, ${g.color}15, transparent)`}}/>
              {g.trending && (
                <div style={{position:"absolute",top:10,left:10,background:"rgba(0,0,0,.6)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,.1)",borderRadius:99,padding:"3px 10px",fontSize:10,fontWeight:700,color:"#ffcc00"}}>
                  <Icon name="realm" size={14}/> Trending
                </div>
              )}
              <div className={`ghc-following-badge${following.has(g.id)?" following":""}`}>
                {following.has(g.id) ? "✓ Following" : "+ Follow"}
              </div>
            </div>
            <div className="ghc-body">
              <div className="ghc-name">{g.name}</div>
              <div className="ghc-meta">
                <span className="ghc-online"><div className="ghc-online-dot"/>{g.online} online</span>
                <span>{g.players} players</span>
              </div>
              <div className="ghc-tags">
                {g.genre.map(t => <span key={t} className="ghc-tag" style={{color:g.color,borderColor:g.color+"33",background:g.color+"10"}}>{t}</span>)}
                {g.tags.slice(0,2).map(t => <span key={t} className="ghc-tag">{t}</span>)}
              </div>
              <div className="ghc-footer">
                {g.rank && <div className="ghc-rank"><Icon name="ranks" size={11}/> {g.rank}</div>}
                <button className="btn btn-sm" style={{
                  marginLeft:"auto",
                  background: following.has(g.id) ? T.greenLo : T.accentLo,
                  color: following.has(g.id) ? T.green : T.accent,
                  border: `1px solid ${following.has(g.id) ? T.green+"44" : T.accent+"44"}`,
                }} onClick={e => { e.stopPropagation(); toggleFollow(g.id); }}>
                  {following.has(g.id) ? "✓ Following" : "+ Follow"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GameCard({ game, onNavigate, onInvite }) {
  const [open,    setOpen]    = useState(true);
  const [tab,     setTab]     = useState("feed");
  const [lfgOpen, setLfgOpen] = useState(false);

  const TABS = ["feed","lfg","community","dev"];
  const TAB_LABELS = { feed:"Feed", lfg:"LFG", community:"Community", dev:"Dev Updates" };

  return (
    <div className="game-card" style={{"--gc-color": game.color}}>
      {/* header */}
      <div className="gc-header" onClick={() => setOpen(o => !o)}>
        <div className="gc-game-dot">{game.emoji}</div>
        <div className="gc-game-info">
          <div className="gc-game-name">{game.name}</div>
          <div className="gc-game-meta">
            <span className="gc-online"><div className="gc-online-dot"/>{game.online} online</span>
            <span className="gc-platform-link"><Icon name="ranks" size={11}/> {game.rank}</span>
          </div>
        </div>
        <div className={`gc-chevron${open ? " open" : ""}`}>▾</div>
      </div>

      {open && (
        <>
          {/* tabs */}
          <div className="gc-tabs">
            {TABS.map(t => (
              <div key={t} className={`gc-tab${tab===t?" active":""}`} onClick={() => setTab(t)}>
                {TAB_LABELS[t]}
                {t==="lfg" && <span style={{marginLeft:5,fontSize:9,padding:"1px 5px",borderRadius:99,background:game.color+"22",color:game.color,fontWeight:700}}>{game.lfg.length}</span>}
              </div>
            ))}
          </div>

          <div className="gc-body">

            {/* FEED TAB */}
            {tab === "feed" && (
              <div>
                {/* followed clips */}
                <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:T.textDim,marginBottom:10}}>Recent Clips</div>
                {game.clips.map((c,i) => (
                  <div key={i} className="gc-mini-clip">
                    <div className="gc-mini-thumb" style={{background:c.bg}}>{c.emoji}</div>
                    <div className="gc-mini-info">
                      <div className="gc-mini-title">{c.title}</div>
                      <div className="gc-mini-meta">{c.user} · {c.views} views</div>
                    </div>
                    <div style={{fontSize:11,color:T.textDim,flexShrink:0}}>▶</div>
                  </div>
                ))}
                {/* followed discussions */}
                <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:T.textDim,margin:"14px 0 10px"}}>Discussions</div>
                {game.discussions.map((d,i) => (
                  <div key={i} style={{padding:"10px 0",borderBottom:i<game.discussions.length-1?`1px solid ${T.border}`:"none",cursor:"pointer"}} onClick={() => onNavigate("discuss")}>
                    <div style={{fontSize:13,fontWeight:600,marginBottom:4,lineHeight:1.4}}>{d.title}</div>
                    <div style={{fontSize:11,color:T.textDim,display:"flex",gap:10}}>
                      <span>{d.user}</span>
                      <span>▲ {d.votes.toLocaleString()}</span>
                      <span><Icon name="discuss" size={12}/> {d.comments}</span>
                      <span style={{marginLeft:"auto"}}>{d.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* LFG TAB */}
            {tab === "lfg" && (
              <div>
                {/* compose */}
                <div className="lfg-compose" onClick={() => setLfgOpen(true)}>
                  <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#9d6eff,#00e5ff)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"#fff",flexShrink:0}}>RZ</div>
                  <div className="lfg-compose-text">Looking for group in {game.name}...</div>
                  <button className="btn btn-primary btn-sm">+ Post LFG</button>
                </div>

                {/* posts */}
                {game.lfg.map((p,i) => (
                  <div key={i} className="lfg-post">
                    <div className="lfg-av" style={{background:p.bg}}>{p.av}</div>
                    <div className="lfg-info">
                      <div className="lfg-name">
                        {p.user}
                        <span className="lfg-rank" style={{background:game.color+"18",color:game.color,border:`1px solid ${game.color}33`}}>{p.rank}</span>
                        <span style={{fontSize:10,padding:"1px 6px",borderRadius:99,background:LFG_MODE_COLORS[p.mode]+"18",color:LFG_MODE_COLORS[p.mode],border:`1px solid ${LFG_MODE_COLORS[p.mode]}33`,fontWeight:700}}>{p.mode}</span>
                      </div>
                      <div className="lfg-text">{p.text}</div>
                      <div className="lfg-tags">
                        {p.tags.map(t => <span key={t} className="lfg-tag">{t}</span>)}
                      </div>
                    </div>
                    <div className="lfg-action">
                      <div className="lfg-time">{p.time}</div>
                      <button className="btn btn-primary btn-sm"
                        style={{background:game.color,boxShadow:"none",color:"#000"}}
                        onClick={() => onInvite && onInvite(p.user, `LFG invite from ${p.user} - ${game.name} - ${p.mode} - "${p.text.slice(0,60)}..."`)}>
                        Invite
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* COMMUNITY TAB */}
            {tab === "community" && (
              <div style={{textAlign:"center",padding:"24px 0"}}>
                <div style={{fontSize:28,marginBottom:10}}>{game.emoji}</div>
                <div style={{fontWeight:700,marginBottom:6}}>{game.name} Communities</div>
                <div style={{fontSize:13,color:T.textDim,marginBottom:16}}>Join the dedicated communities for this game</div>
                <button className="btn btn-primary" onClick={() => onNavigate("communities")} style={{margin:"0 auto"}}>Browse Communities →</button>
              </div>
            )}

            {/* DEV TAB */}
            {tab === "dev" && (
              <div style={{textAlign:"center",padding:"24px 0"}}>
                <div style={{fontSize:28,marginBottom:10}}><Icon name="dev" size={28}/></div>
                <div style={{fontWeight:700,marginBottom:6}}>Official Dev Updates</div>
                <div style={{fontSize:13,color:T.textDim,marginBottom:16}}>Follow the studio for patch notes, announcements and reveals</div>
                <button className="btn btn-ghost" onClick={() => onNavigate("dev")} style={{margin:"0 auto"}}>View Dev Updates →</button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function GameCardsFeed({ navigate, onInvite }) {
  return (
    <div className="games-feed">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <div>
          <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:22,letterSpacing:"-.5px",marginBottom:3}}>Your Games</div>
          <div style={{fontSize:13,color:T.textDim}}>Clips, discussions and LFG from the games you follow</div>
        </div>
        <button className="btn btn-ghost btn-sm">+ Follow a Game</button>
      </div>
      {GAME_CARDS.map(g => <GameCard key={g.id} game={g} onNavigate={navigate} onInvite={onInvite} />)}
    </div>
  );
}

// -----------------------------------------------
//  ONBOARDING  -  GAME SELECTION
// -----------------------------------------------
const ONBOARD_GAMES = [
  { id:"apex",    name:"Apex Legends",     emoji:"🎯", color:"#f87171" },
  { id:"destiny", name:"Destiny 2",         emoji:"🌌", color:"#00e5ff" },
  { id:"elden",   name:"Elden Ring",        emoji:"safety", color:"#ffcc00" },
  { id:"league",  name:"League of Legends", emoji:"dev", color:"#9d6eff" },
  { id:"valo",    name:"Valorant",          emoji:"🔫", color:"#ff4655" },
  { id:"diablo",  name:"Diablo IV",         emoji:"🔥", color:"#ff8c42" },
  { id:"mc",      name:"Minecraft",         emoji:"⛏️", color:"#5cb85c" },
  { id:"wow",     name:"World of Warcraft", emoji:"🏰", color:"#f8b500" },
  { id:"r6",      name:"Rainbow Six Siege", emoji:"🛡️", color:"#0066cc" },
  { id:"ffxiv",   name:"Final Fantasy XIV", emoji:"🌸", color:"#c084fc" },
  { id:"cod",     name:"Call of Duty",      emoji:"💣", color:"#a3a3a3" },
  { id:"genshin", name:"Genshin Impact",    emoji:"🌙", color:"#4fc3f7" },
];

function OnboardingGameSelect({ onComplete }) {
  const [selected, setSelected] = useState(new Set());
  const [exiting, setExiting]  = useState(false);

  const toggle = (id) => {
    setSelected(p => {
      const n = new Set(p);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const handleDone = () => {
    if (selected.size === 0) return;
    setExiting(true);
    setTimeout(() => onComplete([...selected]), 400);
  };

  return (
    <div className="onboard-wrap" style={{opacity: exiting ? 0 : 1, transition:"opacity .4s ease"}}>
      <div className="onboard-card">
        <div className="onboard-head">
          {/* Arden mark */}
          <div style={{display:"flex",justifyContent:"center",marginBottom:16}}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="24" fill="#0d0526"/>
  <line x1="8"  y1="8"  x2="40" y2="40" stroke="#5bc8ff" strokeWidth="0.7" opacity="0.28"/>
  <line x1="40" y1="8"  x2="8"  y2="40" stroke="#a78bfa" strokeWidth="0.7" opacity="0.22"/>
  <line x1="0"  y1="24" x2="48" y2="24" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round"/>
  <line x1="24" y1="0"  x2="24" y2="48" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round"/>
  <circle cx="24" cy="24" r="5.5" fill="#c084fc"/>
  <circle cx="24" cy="24" r="3.2" fill="#fde68a"/>
  <circle cx="24" cy="24" r="1.6" fill="white"/>
</svg>
          </div>
          <div className="onboard-title">Which games do you <em>play?</em></div>
          <div className="onboard-sub">Pick at least one. We'll build your feed, LFG matches, and community suggestions around the games you love.</div>
        </div>

        <div className="onboard-grid">
          {ONBOARD_GAMES.map(g => (
            <div
              key={g.id}
              className={`onboard-game${selected.has(g.id) ? " selected" : ""}`}
              style={selected.has(g.id) ? {"--sel-color": g.color} : {}}
              onClick={() => toggle(g.id)}
            >
              <div className="onboard-game-check">✓</div>
              <span className="onboard-game-emoji">{g.emoji}</span>
              <div className="onboard-game-name">{g.name}</div>
            </div>
          ))}
        </div>

        <div className="onboard-foot">
          <div className="onboard-count">
            {selected.size === 0
              ? "Select at least one game to continue"
              : <><span>{selected.size}</span> game{selected.size !== 1 ? "s" : ""} selected</>
            }
          </div>
          <button
            className="btn btn-primary"
            onClick={handleDone}
            disabled={selected.size === 0}
            style={{padding:"11px 28px",fontSize:15,fontFamily:"'Outfit',sans-serif",fontWeight:800}}
          >
            Let's go ✦
          </button>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------
//  NOTIFICATIONS
// -----------------------------------------------
const SEED_NOTIFS = [
  { id:1,  type:"lfg",       icon:"feed", iconBg:"linear-gradient(135deg,#f87171,#9d6eff)", text:<>VoidSniperX invited you to <strong>squad up in Apex Legends</strong></>,                            time:"2m ago",  unread:true  },
  { id:2,  type:"follow",    icon:"👤", iconBg:"linear-gradient(135deg,#4c1d95,#9d6eff)", text:<><strong>NovaDrift</strong> started following you</>,                                                  time:"14m ago", unread:true  },
  { id:3,  type:"reply",     icon:"discuss", iconBg:"linear-gradient(135deg,#0e7490,#00e5ff)", text:<><strong>TacticalOwl</strong> replied to your post: <em>"That clutch was insane"</em></>,             time:"1h ago",  unread:true  },
  { id:4,  type:"mention",   icon:"@",  iconBg:"linear-gradient(135deg,#7c3aed,#c084fc)", text:<><strong>KiraFlames</strong> mentioned you in <strong>#general</strong> in Apex IGL Academy</>,       time:"2h ago",  unread:false },
  { id:5,  type:"space",     icon:"spaces", iconBg:"linear-gradient(135deg,#065f46,#00c896)", text:<>New clip posted in <strong>Destiny Builders</strong> — <em>"Arc Warlock GM clear"</em></>,          time:"3h ago",  unread:false },
  { id:6,  type:"like",      icon:"♥", iconBg:"linear-gradient(135deg,#9d174d,#ff4d6a)", text:<><strong>VoidWarden</strong> liked your clip <em>"1v3 diamond ranked"</em></>,                        time:"5h ago",  unread:false },
  { id:7,  type:"system",    icon:"ranks",  iconBg:"linear-gradient(135deg,#1e0a38,#7c3aed)", text:<>Welcome to Arden, <strong>URBN LGND</strong>. Your WayFinder is ready.</>,                        time:"1d ago",  unread:false },
];

function NotificationsPanel({ onClose, navigate }) {
  const [notifs, setNotifs] = useState(SEED_NOTIFS);

  const unreadCount = notifs.filter(n => n.unread).length;

  const markAllRead = () => setNotifs(p => p.map(n => ({...n, unread:false})));
  const dismiss = (id, e) => { e.stopPropagation(); setNotifs(p => p.filter(n => n.id !== id)); };

  const handleClick = (n) => {
    setNotifs(p => p.map(x => x.id === n.id ? {...x, unread:false} : x));
    if (n.type === "lfg" || n.type === "mention" || n.type === "space") navigate("communities");
    else if (n.type === "follow") navigate("profile");
    else if (n.type === "reply" || n.type === "like") navigate("discuss");
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div style={{position:"fixed",inset:0,zIndex:199}} onClick={onClose}/>
      <div className="notif-panel">
        <div className="notif-panel-head">
          <div style={{display:"flex",alignItems:"center",gap:9}}>
            <div className="notif-panel-title">Notifications</div>
            {unreadCount > 0 && (
              <div style={{background:"#ff4d6a",color:"#fff",fontSize:10,fontWeight:800,padding:"1px 6px",borderRadius:99}}>{unreadCount}</div>
            )}
          </div>
          <div className="notif-actions">
            {unreadCount > 0 && <div className="notif-action-btn" onClick={markAllRead}>Mark all read</div>}
            <div className="notif-action-btn" onClick={() => setNotifs([])}>Clear all</div>
          </div>
        </div>
        <div className="notif-list">
          {notifs.length === 0 ? (
            <div className="notif-empty">
              <div style={{fontSize:32,marginBottom:8}}><Icon name="bell" size={16}/></div>
              You're all caught up
            </div>
          ) : notifs.map(n => (
            <div key={n.id} className={`notif-item${n.unread?" unread":""}`} onClick={() => handleClick(n)}>
              <div className="notif-icon" style={{background:n.iconBg,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={n.icon} size={16}/></div>
              <div className="notif-body">
                <div className="notif-text">{n.text}</div>
                <div className="notif-time">{n.time}</div>
              </div>
              <div style={{fontSize:16,color:"rgba(255,255,255,.2)",cursor:"pointer",padding:"0 4px",flexShrink:0}} onClick={e=>dismiss(n.id,e)}></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// -----------------------------------------------
//  DIRECT MESSAGES
// -----------------------------------------------
const SEED_CONVS = [
  {
    id:1, user:"VoidSniperX", av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)",
    online:true, unread:true,
    messages:[
      {id:1, me:false, text:"Yo RZ, saw your clutch clip. Absolutely mental bro", time:"2:14 PM"},
      {id:2, me:true,  text:"haha thanks man, got lucky with the rotation honestly", time:"2:15 PM"},
      {id:3, me:false, text:"Lucky or not that's clean. You free for ranked tonight? Need a third", time:"2:16 PM"},
      {id:4, me:true,  text:"Yeah I'm down, what time you thinking?", time:"2:17 PM"},
      {id:5, me:false, text:"Around 9pm GMT? KiraFlames is in too", time:"2:18 PM"},
    ],
  },
  {
    id:2, user:"KiraFlames", av:"KF", bg:"linear-gradient(135deg,#d97706,#ffcc00)",
    online:true, unread:false,
    messages:[
      {id:1, me:false, text:"That Malenia no-hit was something else. What build were you running?", time:"Yesterday"},
      {id:2, me:true,  text:"Blasphemous blade + fire giant ash of war, classic vig stacking", time:"Yesterday"},
      {id:3, me:false, text:"Send me the stats when you get a chance", time:"Yesterday"},
    ],
  },
  {
    id:3, user:"NovaDrift", av:"ND", bg:"linear-gradient(135deg,#4c1d95,#9d6eff)",
    online:false, unread:false,
    messages:[
      {id:1, me:false, text:"Following you from the IGL Academy space. Great IGL callouts", time:"Monday"},
      {id:2, me:true,  text:"Appreciate it, been grinding the strats for a while now", time:"Monday"},
    ],
  },
  {
    id:4, user:"LightSeeker", av:"LS", bg:"linear-gradient(135deg,#1a3a5c,#00e5ff)",
    online:true, unread:true,
    messages:[
      {id:1, me:false, text:"Raid night is Thursday - you confirmed for Root of Nightmares?", time:"10:22 AM"},
    ],
  },
];

function DMPage({ initialConvId, initialContext }) {
  const [convs,      setConvs]      = useState(SEED_CONVS);
  const [activeId,   setActiveId]   = useState(initialConvId || SEED_CONVS[0].id);
  const [input,      setInput]      = useState("");
  const [search,     setSearch]     = useState("");
  const endRef = useRef(null);

  const activeConv = convs.find(c => c.id === activeId);

  useEffect(() => { endRef.current?.scrollIntoView({behavior:"smooth"}); }, [activeId, convs]);

  const sendMsg = () => {
    if (!input.trim()) return;
    const now=new Date(), ts=now.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}), txt=input.trim();
    setMessages(p=>[...p,{id:Date.now(),user:GAMERTAG,av:"DEFAULT_USER",bg:"linear-gradient(135deg,#9d6eff,#00e5ff)",role:"member",text:txt,time:"Today at "+ts,date:"Today",grouped:false}]);
    setInput("");
    const ch=spaces.textChannels.find(c=>c.id===activeChannel);
    if(onPost&&ch&&!["announcements","rules","devnotes"].includes(ch.id)&&txt.length>20){
      onPost({id:"sp_"+Date.now(),type:"discussion",postType:"discussion",user:GAMERTAG,role:"member",avatar:"DEFAULT_USER",avatarBg:"linear-gradient(135deg,#9d6eff,#00e5ff)",tag:community.name,tagColor:community.color||"#9d6eff",time:"just now",title:txt.slice(0,80),body:"",flair:"discuss",votes:0,likes:0,comments:0,shares:0,liked:false,isNew:true,replies:[],fromSpace:community.id,spaceName:community.name,channelName:ch?.name||activeChannel});
    }
  };;

  const filteredConvs = convs.filter(c =>
    c.user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dm-layout">
      {/* Sidebar */}
      <div className="dm-sidebar">
        <div className="dm-sidebar-head">
          <div className="dm-sidebar-title">Messages</div>
          <div className="dm-new-btn" title="New message">+</div>
        </div>
        <div className="dm-search">
          <input className="dm-search-input" placeholder="Search conversations..."
            value={search} onChange={e => setSearch(e.target.value)}/>
        </div>
        <div className="dm-conv-list">
          {filteredConvs.map(c => {
            const last = c.messages[c.messages.length-1];
            return (
              <div key={c.id} className={`dm-conv-item${activeId===c.id?" active":""}`}
                onClick={()=>setActiveId(c.id)}>
                <div className="dm-conv-av" style={{background:c.bg}}>
                  {c.av}
                  <div className="dm-conv-online" style={{background:c.online?"#00c896":"#404468"}}/>
                </div>
                <div className="dm-conv-info">
                  <div className="dm-conv-name">
                    {c.user}
                    <span className="dm-conv-time">{last?.time || ""}</span>
                  </div>
                  <div className="dm-conv-preview">{last?.me ? "You: " : ""}{last?.text || ""}</div>
                </div>
                {c.unread && <div className="dm-conv-pip"/>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Thread */}
      {activeConv ? (
        <div className="dm-thread">
          <div className="dm-thread-head">
            <div className="dm-thread-av" style={{background:activeConv.bg}}>{activeConv.av}</div>
            <div>
              <div className="dm-thread-name">{activeConv.user}</div>
              <div className="dm-thread-status" style={{color:activeConv.online?"#00c896":"rgba(255,255,255,.3)"}}>
                {activeConv.online ? "Online" : "Offline"}
              </div>
            </div>
          </div>

          {/* LFG context banner */}
          {initialContext && activeId === initialConvId && (
            <div className="dm-context-banner">
              <span style={{flexShrink:0}}><Icon name="feed" size={16}/></span>
              <span>{initialContext}</span>
            </div>
          )}

          <div className="dm-messages">
            {activeConv.messages.map((m, i) => {
              const grouped = i > 0 && activeConv.messages[i-1].me === m.me;
              return (
                <div key={m.id} className={`dm-msg${m.me?" me":""}${grouped?" grouped":""}`}>
                  {!m.me && <div className="dm-msg-av" style={{background:activeConv.bg}}>{grouped?"":activeConv.av}</div>}
                  <div>
                    <div className="dm-bubble">{m.text}</div>
                    {!grouped && <div className="dm-msg-time">{m.time}</div>}
                  </div>
                </div>
              );
            })}
            <div ref={endRef}/>
          </div>

          <div className="dm-input-bar">
            <div className="dm-input-wrap">
              <textarea className="dm-input" rows={1}
                placeholder={`Message ${activeConv.user}...`}
                value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMsg();} }}/>
              <div style={{display:"flex",gap:6,flexShrink:0}}>
                <div style={{fontSize:18,cursor:"pointer",opacity:.4,transition:"opacity .13s"}}
                  onMouseEnter={e=>e.target.style.opacity=1} onMouseLeave={e=>e.target.style.opacity=.4}>
                  <Icon name="emoji_btn" size={16}/>
                </div>
                <button className="dm-send" onClick={sendMsg}>↑</button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="dm-empty">
          <div className="dm-empty-icon"><Icon name="discuss" size={28}/></div>
          <div>Select a conversation</div>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------
//  SEARCH
// -----------------------------------------------
function SearchPanel({ query, setQuery, onClose, navigate }) {
  const [debouncedQ, setDebouncedQ] = useState(query);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(query), 180);
    return () => clearTimeout(t);
  }, [query]);

  const q = debouncedQ.toLowerCase().trim();

  // Search across all data sources
  const results = q.length < 2 ? null : (() => {
    const games = ALL_GAMES.filter(g =>
      g.name.toLowerCase().includes(q) ||
      g.tags.some(t => t.toLowerCase().includes(q)) ||
      g.genre.some(t => t.toLowerCase().includes(q))
    ).slice(0, 4);

    const communities = COMMUNITIES.filter(c =>
      c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)
    ).slice(0, 4);

    const users = [
      {name:"VoidSniperX", av:"VS", bg:"linear-gradient(135deg,#f87171,#9d6eff)", tag:"Predator - Apex"},
      {name:"KiraFlames",  av:"KF", bg:"linear-gradient(135deg,#d97706,#ffcc00)", tag:"Elden Lord - Elden Ring"},
      {name:"NovaDrift",   av:"ND", bg:"linear-gradient(135deg,#4c1d95,#9d6eff)", tag:"Diamond - Apex"},
      {name:"LightSeeker", av:"LS", bg:"linear-gradient(135deg,#1a3a5c,#00e5ff)", tag:"Flawless - Destiny 2"},
      {name:"TacticalOwl", av:"TO", bg:"linear-gradient(135deg,#0e7490,#00e5ff)", tag:"IGL - Apex"},
      {name:"URBN LGND", av:"DEFAULT_USER", bg:"linear-gradient(135deg,#9d6eff,#00e5ff)", tag:"Creator - Arden"},
    ].filter(u => u.name.toLowerCase().includes(q)).slice(0, 3);

    const clips = feedItems.filter(f =>
      f.title.toLowerCase().includes(q) ||
      (f.tag && f.tag.toLowerCase().includes(q))
    ).slice(0, 3);

    return { games, communities, users, clips };
  })();

  const SUGGESTIONS = ["Apex Legends","Destiny 2","ranked tips","Elden Ring","IGL Academy","looking for group"];

  const goTo = (section) => { navigate(section); onClose(); };

  return (
    <>
      <div style={{position:"fixed",inset:0,zIndex:199}} onClick={onClose}/>
      <div className="search-panel">
        <div className="search-input-row">
          <Icon name="search" size={18} style={{opacity:.4}}/>
          <input
            ref={inputRef}
            className="search-main-input"
            placeholder="Search games, communities, players, clips..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === "Escape" && onClose()}
          />
          {query && <div className="search-close-btn" onClick={()=>setQuery("")}></div>}
        </div>

        <div className="search-results">
          {!results ? (
            <div className="search-suggestions">
              <div className="search-sug-label">Try searching for</div>
              <div className="search-sug-row">
                {SUGGESTIONS.map(s => (
                  <div key={s} className="search-sug-pill" onClick={()=>setQuery(s)}>{s}</div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {results.games.length > 0 && (
                <>
                  <div className="search-section-label">Games</div>
                  {results.games.map(g => (
                    <div key={g.id} className="search-result-item" onClick={()=>goTo("communities")}>
                      <div className="search-result-icon" style={{background:g.color+"20",border:`1px solid ${g.color}30`}}>{g.emoji}</div>
                      <div><div className="search-result-name">{g.name}</div><div className="search-result-sub">{g.online} online - {g.genre.join(", ")}</div></div>
                      <div className="search-result-tag">Game</div>
                    </div>
                  ))}
                </>
              )}
              {results.communities.length > 0 && (
                <>
                  <div className="search-section-label">Communities</div>
                  {results.communities.map(c => (
                    <div key={c.id} className="search-result-item" onClick={()=>goTo("communities")}>
                      <div className="search-result-icon" style={{background:c.color+"20",border:`1px solid ${c.color}30`,fontSize:20}}>{c.emoji}</div>
                      <div><div className="search-result-name">{c.name}</div><div className="search-result-sub">{c.members} members</div></div>
                      <div className="search-result-tag">Space</div>
                    </div>
                  ))}
                </>
              )}
              {results.users.length > 0 && (
                <>
                  <div className="search-section-label">Players</div>
                  {results.users.map(u => (
                    <div key={u.name} className="search-result-item" onClick={()=>goTo("profile")}>
                      <div style={{width:34,height:34,borderRadius:"50%",background:u.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:"#fff",flexShrink:0}}></div>
                      <div><div className="search-result-name">{u.name}</div><div className="search-result-sub">{u.tag}</div></div>
                      <div className="search-result-tag">Player</div>
                    </div>
                  ))}
                </>
              )}
              {results.clips.length > 0 && (
                <>
                  <div className="search-section-label">Clips</div>
                  {results.clips.map((c,i) => (
                    <div key={i} className="search-result-item" onClick={()=>goTo("clips")}>
                      <div className="search-result-icon" style={{background:c.bg||"rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"center"}}>{c.emoji ? c.emoji : <Icon name="feed" size={18}/>}</div>
                      <div><div className="search-result-name" style={{fontSize:12}}>{c.title}</div><div className="search-result-sub">{c.user} - {c.tag}</div></div>
                      <div className="search-result-tag">Clip</div>
                    </div>
                  ))}
                </>
              )}
              {!results.games.length && !results.communities.length && !results.users.length && !results.clips.length && (
                <div className="search-empty">
                  <div style={{marginBottom:8}}><Icon name="search" size={28}/></div>
                  No results for "{query}"
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

// -----------------------------------------------
//  CLIP UPLOAD MODAL
// -----------------------------------------------
const CLIP_GAMES = ["Apex Legends","Destiny 2","Elden Ring","League of Legends","Valorant","Diablo IV","Minecraft","Call of Duty","Other"];
const CLIP_RATINGS = [
  {value:"all",   label:"All Ages",  desc:"Suitable for everyone"},
  {value:"teen",  label:"Teen",      desc:"Mild violence, language"},
  {value:"mature",label:"Mature",    desc:"Strong content, 18+"},
];

function ClipUploadModal({ onClose, onPost }) {
  const [step,      setStep]     = useState(1);
  const [source,    setSource]   = useState(null);   // "device"|"url"|"giphy"|"camera"|"screen"
  const [mediaType, setMediaType]= useState("video"); // "video"|"photo"|"gif"
  const [file,      setFile]     = useState(null);
  const [preview,   setPreview]  = useState(null);
  const [urlInput,  setUrlInput] = useState("");
  const [urlError,  setUrlError] = useState("");
  const [drag,      setDrag]     = useState(false);
  const [caption,   setCaption]  = useState("");
  const [game,      setGame]     = useState("");
  const [rating,    setRating]   = useState("all");
  const [posting,   setPosting]  = useState(false);
  const [tags,      setTags]     = useState([]);
  const [tagInput,  setTagInput] = useState("");
  const fileRef  = useRef(null);
  const photoRef = useRef(null);

  // ── detect media type from file ──────────────────
  const detectType = (f) => {
    if (!f) return "video";
    if (f.type === "image/gif") return "gif";
    if (f.type.startsWith("image/")) return "photo";
    return "video";
  };

  // ── handle any file picked ────────────────────────
  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setMediaType(detectType(f));
    if (f.type.startsWith("video/") || f.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(f));
    }
    setStep(2);
  };

  // ── drag & drop ───────────────────────────────────
  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false);
    const f = e.dataTransfer.files?.[0];
    if (f) { setSource("device"); handleFile(f); }
  };

  // ── URL import ────────────────────────────────────
  const handleUrlImport = () => {
    const url = urlInput.trim();
    if (!url) return;
    const isYT    = url.includes("youtu");
    const isTwitch= url.includes("twitch.tv/clip");
    const isTikTok= url.includes("tiktok.com");
    const isGfycat= url.includes("gfycat") || url.includes("imgur");
    const isImg   = /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(url);
    const isVid   = /\.(mp4|mov|webm|m4v)(\?|$)/i.test(url);

    if (!isYT && !isTwitch && !isTikTok && !isGfycat && !isImg && !isVid) {
      setUrlError("Paste a YouTube, Twitch clip, TikTok, direct video/image URL, or Imgur/Gfycat link.");
      return;
    }
    setUrlError("");
    setPreview(isImg ? url : null);
    setMediaType(isImg ? (url.includes(".gif") ? "gif" : "photo") : "video");
    setFile({ name: url.split("/").pop() || "imported", size: 0, url, type: isImg ? "image/jpeg" : "video/mp4" });
    setStep(2);
  };

  // ── tag helpers ───────────────────────────────────
  const addTag = (t) => {
    const clean = t.replace(/^#/, "").trim();
    if (clean && !tags.includes(clean) && tags.length < 5) setTags(p => [...p, clean]);
    setTagInput("");
  };

  // ── post ──────────────────────────────────────────
  const handlePost = () => {
    if (!caption.trim() || !game) return;
    setPosting(true);
    setTimeout(() => {
      onPost({ caption, game, rating, tags, mediaType, preview, file });
      setStep(3);
      setPosting(false);
      setTimeout(onClose, 2000);
    }, 1000);
  };

  const STEP_LABELS = ["", "Choose Media", "Add Details", "Posted!"];

  // ── Source picker tiles ───────────────────────────
  const SOURCES = [
    {
      id:"device", icon:"upload", label:"Device",
      sub:"Videos, photos & GIFs from your computer or phone",
      accept:"video/*,image/*",
      ref: fileRef,
      gradient:"linear-gradient(135deg,rgba(124,58,237,.18),rgba(124,58,237,.06))",
      border:"rgba(124,58,237,.4)",
    },
    {
      id:"photo", icon:"photo", label:"Photo",
      sub:"Upload a screenshot or image",
      accept:"image/png,image/jpeg,image/webp,image/gif",
      ref: photoRef,
      gradient:"linear-gradient(135deg,rgba(91,200,255,.15),rgba(91,200,255,.04))",
      border:"rgba(91,200,255,.35)",
    },
    {
      id:"url", icon:"link", label:"Import URL",
      sub:"YouTube, Twitch clip, TikTok, Imgur, direct link",
      gradient:"linear-gradient(135deg,rgba(0,200,150,.15),rgba(0,200,150,.04))",
      border:"rgba(0,200,150,.35)",
    },
    {
      id:"giphy", icon:"gif", label:"GIF / GIPHY",
      sub:"Pick an animated GIF from GIPHY or paste a link",
      gradient:"linear-gradient(135deg,rgba(255,122,60,.15),rgba(255,122,60,.04))",
      border:"rgba(255,122,60,.35)",
    },
    {
      id:"screen", icon:"screen", label:"Screen Record",
      sub:"Record your screen directly in browser",
      gradient:"linear-gradient(135deg,rgba(255,204,0,.12),rgba(255,204,0,.04))",
      border:"rgba(255,204,0,.35)",
    },
    {
      id:"camera", icon:"camera", label:"Camera / Webcam",
      sub:"Record from your webcam right now",
      gradient:"linear-gradient(135deg,rgba(255,75,105,.15),rgba(255,75,105,.04))",
      border:"rgba(255,75,105,.35)",
    },
  ];

  const GIPHY_PICKS = [
    {id:"g1",emoji:"🎮",label:"Epic Win",  bg:"linear-gradient(135deg,#1a0840,#2a1060)"},
    {id:"g2",emoji:"💥",label:"Insane",    bg:"linear-gradient(135deg,#1a0505,#3a0a0a)"},
    {id:"g3",emoji:"😂",label:"Fail",      bg:"linear-gradient(135deg,#1a1000,#2a1800)"},
    {id:"g4",emoji:"ranks",label:"Champion",  bg:"linear-gradient(135deg,#0a1500,#152500)"},
    {id:"g5",emoji:"🌌",label:"Destiny",   bg:"linear-gradient(135deg,#040d1a,#081827)"},
    {id:"g6",emoji:"safety",label:"Elden Ring",bg:"linear-gradient(135deg,#150900,#2a1400)"},
  ];

  const mediaTypeColor = { video:"#c084fc", photo:"#5bc8ff", gif:"#ff8c42" };

  return (
    <div className="clip-upload-wrap" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="clip-upload-modal" style={{maxWidth:580}}>

        {/* Header */}
        <div className="cup-head">
          <div className="cup-title">
            {step===1 ? "New Post" : step===2 ? "Add Details" : "Posted!"}
          </div>
          <div className="cup-close" onClick={onClose}>✕</div>
        </div>

        {/* Step indicators */}
        <div className="cup-steps">
          {[1,2,3].map(s => (
            <div key={s} className={`cup-step${step===s?" active":step>s?" done":""}`}>
              {step>s ? "✓ " : ""}{STEP_LABELS[s]}
            </div>
          ))}
        </div>

        <div className="cup-body">

          {/* ══ STEP 1 — SOURCE PICKER ══ */}
          {step === 1 && source === null && (
            <>
              {/* Drag zone always visible at top */}
              <div
                className={`cup-drop${drag?" drag":""}`}
                style={{marginBottom:20}}
                onDragOver={e=>{e.preventDefault();setDrag(true);}}
                onDragLeave={()=>setDrag(false)}
                onDrop={handleDrop}
                onClick={()=>fileRef.current?.click()}
              >
                <span className="cup-drop-icon"><Icon name="video" size={40}/></span>
                <div className="cup-drop-title">Drop anything here</div>
                <div className="cup-drop-sub">Video · Photo · GIF · Up to 500 MB</div>
                <input ref={fileRef} type="file" accept="video/*,image/*" style={{display:"none"}}
                  onChange={e=>{ setSource("device"); handleFile(e.target.files?.[0]); }}/>
              </div>

              {/* Or choose a source */}
              <div style={{fontSize:11,fontWeight:700,letterSpacing:2,color:"rgba(255,255,255,.2)",textAlign:"center",marginBottom:14}}>OR CHOOSE HOW TO UPLOAD</div>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
                {SOURCES.map(src => (
                  <div key={src.id}
                    onClick={() => {
                      setSource(src.id);
                      if (src.ref) src.ref.current?.click();
                    }}
                    style={{
                      background:src.gradient,
                      border:`1px solid ${src.border}`,
                      borderRadius:14, padding:"14px 12px",
                      cursor:"pointer", transition:"all .16s", textAlign:"center",
                    }}
                    onMouseOver={e=>e.currentTarget.style.transform="translateY(-2px)"}
                    onMouseOut={e=>e.currentTarget.style.transform=""}
                  >
                    <div style={{marginBottom:8,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={src.icon} size={28}/></div>
                    <div style={{fontSize:13,fontWeight:700,marginBottom:4}}>{src.label}</div>
                    <div style={{fontSize:10,color:"rgba(255,255,255,.35)",lineHeight:1.4}}>{src.sub}</div>
                  </div>
                ))}
                {/* Hidden photo input */}
                <input ref={photoRef} type="file" accept="image/*" style={{display:"none"}}
                  onChange={e=>{ setSource("photo"); handleFile(e.target.files?.[0]); }}/>
              </div>
            </>
          )}

          {/* ══ STEP 1 — URL IMPORT ══ */}
          {step === 1 && source === "url" && (
            <div>
              <div style={{marginBottom:16}}>
                <button onClick={()=>setSource(null)} style={{background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer",fontSize:13,padding:0,display:"flex",alignItems:"center",gap:6}}>
                  ← Back
                </button>
              </div>
              <div style={{marginBottom:8,fontSize:13,fontWeight:600}}>Paste a link</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,.3)",marginBottom:14}}>
                Works with: YouTube · Twitch Clips · TikTok · Twitter/X video · Imgur · Gfycat · Direct .mp4 / .gif / .jpg
              </div>
              <div style={{display:"flex",gap:8}}>
                <input className="cup-input" style={{flex:1}} placeholder="https://..."
                  value={urlInput} onChange={e=>{setUrlInput(e.target.value);setUrlError("");}}
                  onKeyDown={e=>e.key==="Enter"&&handleUrlImport()}
                />
                <button className="btn btn-primary" onClick={handleUrlImport} style={{flexShrink:0}}>Import</button>
              </div>
              {urlError && <div style={{fontSize:12,color:T.red,marginTop:8}}>{urlError}</div>}

              {/* Supported platforms */}
              <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:18}}>
                {[
                  {icon:"▶️",name:"YouTube"},
                  {icon:"📺",name:"Twitch"},
                  {icon:"🎵",name:"TikTok"},
                  {icon:"𝕏",name:"X / Twitter"},
                  {icon:"photo",name:"Imgur"},
                  {icon:"link",name:"Direct link"},
                ].map(p=>(
                  <div key={p.name} style={{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.08)",borderRadius:8,padding:"5px 10px",fontSize:11,color:"rgba(255,255,255,.5)",display:"flex",alignItems:"center",gap:5}}>
                    <span style={{fontSize:14}}>{p.icon}</span>{p.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ STEP 1 — GIPHY PICKER ══ */}
          {step === 1 && source === "giphy" && (
            <div>
              <div style={{marginBottom:16}}>
                <button onClick={()=>setSource(null)} style={{background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer",fontSize:13,padding:0,display:"flex",alignItems:"center",gap:6}}>
                  ← Back
                </button>
              </div>
              <div style={{marginBottom:12,fontSize:13,fontWeight:600}}>Pick a GIF</div>
              <input className="cup-input" placeholder="Search GIPHY... (paste a Giphy URL to import)" style={{marginBottom:16}}
                onKeyDown={e=>{
                  if(e.key==="Enter"){
                    const val=e.target.value.trim();
                    if(val.includes("giphy.com")){
                      setUrlInput(val); setSource("url"); handleUrlImport();
                    }
                  }
                }}
              />
              {/* Mock GIF grid */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:12}}>
                {GIPHY_PICKS.map(g=>(
                  <div key={g.id}
                    onClick={()=>{
                      setMediaType("gif");
                      setFile({name:`${g.label}.gif`,size:0,type:"image/gif",giphy:true});
                      setPreview(null);
                      setStep(2);
                    }}
                    style={{
                      background:g.bg, borderRadius:10, aspectRatio:"4/3",
                      display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
                      cursor:"pointer",transition:"all .15s",border:"2px solid transparent",
                    }}
                    onMouseOver={e=>e.currentTarget.style.borderColor="rgba(255,122,60,.6)"}
                    onMouseOut={e=>e.currentTarget.style.borderColor="transparent"}
                  >
                    <div style={{fontSize:36,marginBottom:4}}>{g.emoji}</div>
                    <div style={{fontSize:10,fontWeight:700,color:"rgba(255,255,255,.6)"}}>{g.label}</div>
                  </div>
                ))}
              </div>
              <div style={{fontSize:11,color:"rgba(255,255,255,.25)",textAlign:"center"}}>
                Search powered by GIPHY · Paste a Giphy link to import directly
              </div>
            </div>
          )}

          {/* ══ STEP 1 — SCREEN/CAMERA (coming soon placeholders) ══ */}
          {step === 1 && (source === "screen" || source === "camera") && (
            <div style={{textAlign:"center",padding:"24px 0"}}>
              <div style={{fontSize:48,marginBottom:12}}>{source==="screen" ? <Icon name="screen" size={48}/> : <Icon name="camera" size={48}/>}</div>
              <div style={{fontWeight:700,fontSize:16,marginBottom:8}}>
                {source==="screen" ? "Screen Recording" : "Webcam Recording"}
              </div>
              <div style={{fontSize:13,color:"rgba(255,255,255,.35)",marginBottom:20,lineHeight:1.6}}>
                {source==="screen"
                  ? "Browser screen capture will launch. You'll be able to record your gameplay and post it directly to your feed."
                  : "Your browser will request camera permission. Record up to 5 minutes direct to Arden."}
              </div>
              <div style={{display:"inline-block",background:"rgba(255,204,0,.1)",border:"1px solid rgba(255,204,0,.3)",borderRadius:10,padding:"8px 16px",fontSize:12,color:T.gold,marginBottom:20}}>
                Coming with Realm — join the waitlist
              </div>
              <div><button className="btn btn-ghost btn-sm" onClick={()=>setSource(null)}>← Back</button></div>
            </div>
          )}

          {/* ══ STEP 2 — DETAILS ══ */}
          {step === 2 && (
            <>
              {/* Media type badge + preview */}
              <div style={{marginBottom:16}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                  {["video","photo","gif"].map(t=>(
                    <div key={t} onClick={()=>setMediaType(t)} style={{
                      padding:"5px 14px", borderRadius:99, fontSize:12, fontWeight:700,
                      cursor:"pointer", transition:"all .13s",
                      background: mediaType===t ? mediaTypeColor[t]+"22" : "rgba(255,255,255,.04)",
                      border:`1px solid ${mediaType===t ? mediaTypeColor[t]+"66" : "rgba(255,255,255,.08)"}`,
                      color: mediaType===t ? mediaTypeColor[t] : "rgba(255,255,255,.35)",
                    }}>
                      {t==="video"?"Video":t==="photo"?"Photo":"GIF"}
                    </div>
                  ))}
                  <button style={{marginLeft:"auto",background:"none",border:"none",fontSize:11,color:"rgba(255,255,255,.3)",cursor:"pointer"}}
                    onClick={()=>{setFile(null);setPreview(null);setSource(null);setStep(1);}}>
                    Change
                  </button>
                </div>

                {/* Preview thumbnail */}
                <div style={{
                  borderRadius:12, overflow:"hidden", position:"relative",
                  background: preview ? "#000" : "rgba(255,255,255,.04)",
                  border:"1px solid rgba(255,255,255,.08)",
                  aspectRatio:"16/9", display:"flex", alignItems:"center", justifyContent:"center",
                }}>
                  {preview && file?.type?.startsWith("image/") && (
                    <img src={preview} alt="preview" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                  )}
                  {preview && file?.type?.startsWith("video/") && (
                    <video src={preview} style={{width:"100%",height:"100%",objectFit:"cover"}} muted playsInline/>
                  )}
                  {!preview && (
                    <div style={{textAlign:"center",color:"rgba(255,255,255,.25)"}}>
                      <div style={{fontSize:32,marginBottom:6}}>
                        {mediaType==="video" ? <Icon name="video" size={52}/> : mediaType==="photo" ? <Icon name="photo" size={52}/> : <Icon name="gif" size={52}/>}
                      </div>
                      <div style={{fontSize:11}}>{file?.name || "Media ready"}</div>
                    </div>
                  )}
                  {file && (
                    <div style={{position:"absolute",bottom:8,left:8,background:"rgba(0,0,0,.75)",borderRadius:6,padding:"2px 8px",fontSize:10,fontWeight:700,color:mediaTypeColor[mediaType]}}>
                      {mediaType.toUpperCase()}
                      {file.size > 0 && ` · ${(file.size/1024/1024).toFixed(1)}MB`}
                    </div>
                  )}
                </div>
              </div>

              {/* Caption */}
              <div className="cup-field">
                <label>Caption <span style={{color:"#ff4d6a"}}>*</span></label>
                <textarea className="cup-input" rows={3} maxLength={300}
                  placeholder={`Share what's happening — tag people with @username, games with #game`}
                  value={caption} onChange={e=>setCaption(e.target.value)}
                  style={{resize:"none"}}
                />
                <div style={{fontSize:10,color:"rgba(255,255,255,.2)",textAlign:"right",marginTop:4}}>
                  {caption.length}/300
                </div>
              </div>

              {/* Game */}
              <div className="cup-field">
                <label>Game <span style={{color:"#ff4d6a"}}>*</span></label>
                <select className="cup-input" value={game} onChange={e=>setGame(e.target.value)} style={{cursor:"pointer"}}>
                  <option value="">Select game...</option>
                  {CLIP_GAMES.map(g=><option key={g} value={g}>{g}</option>)}
                </select>
              </div>

              {/* Tags */}
              <div className="cup-field">
                <label>Hashtags <span style={{fontSize:10,color:"rgba(255,255,255,.25)",fontWeight:400}}>Up to 5</span></label>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:8}}>
                  {tags.map(t=>(
                    <div key={t} style={{background:"rgba(192,132,252,.12)",border:"1px solid rgba(192,132,252,.3)",borderRadius:99,padding:"3px 10px",fontSize:12,color:"#c084fc",display:"flex",alignItems:"center",gap:5}}>
                      #{t}
                      <span style={{cursor:"pointer",opacity:.6}} onClick={()=>setTags(p=>p.filter(x=>x!==t))}>✕</span>
                    </div>
                  ))}
                </div>
                <input className="cup-input" placeholder="#ApexLegends  (press Enter to add)"
                  value={tagInput} onChange={e=>setTagInput(e.target.value)}
                  onKeyDown={e=>{if(e.key==="Enter"||e.key===" ") { e.preventDefault(); addTag(tagInput); }}}
                />
              </div>

              {/* Content Rating */}
              <div className="cup-field">
                <label>Rating</label>
                <div style={{display:"flex",gap:8}}>
                  {CLIP_RATINGS.map(r=>(
                    <div key={r.value} onClick={()=>setRating(r.value)} style={{
                      flex:1, padding:"8px 10px", borderRadius:10, cursor:"pointer",
                      background: rating===r.value ? "rgba(124,58,237,.18)" : "rgba(255,255,255,.04)",
                      border:`1px solid ${rating===r.value?"rgba(124,58,237,.5)":"rgba(255,255,255,.09)"}`,
                      textAlign:"center", transition:"all .14s",
                    }}>
                      <div style={{fontSize:12,fontWeight:700,color:rating===r.value?"#c084fc":"rgba(255,255,255,.6)"}}>{r.label}</div>
                      <div style={{fontSize:10,color:"rgba(255,255,255,.3)",marginTop:2}}>{r.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ══ STEP 3 — SUCCESS ══ */}
          {step === 3 && (
            <div style={{textAlign:"center",padding:"24px 0"}}>
              <div style={{fontSize:52,marginBottom:14}}>
                {mediaType==="video" ? <Icon name="video" size={52}/> : mediaType==="photo" ? <Icon name="photo" size={52}/> : <Icon name="gif" size={52}/>}
              </div>
              <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:22,marginBottom:8}}>
                {mediaType==="gif"?"GIF posted!":mediaType==="photo"?"Photo posted!":"Clip posted!"}
              </div>
              <div style={{fontSize:13,color:"rgba(255,255,255,.4)",marginBottom:20}}>
                Your post is live on the feed.
              </div>
              {tags.length > 0 && (
                <div style={{display:"flex",gap:6,justifyContent:"center",flexWrap:"wrap"}}>
                  {tags.map(t=><span key={t} style={{fontSize:12,color:"#c084fc"}}>#{t}</span>)}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer actions */}
        {step === 2 && (
          <div className="cup-foot">
            <button className="btn btn-ghost btn-sm" onClick={()=>{setStep(1);setSource(null);}}>Back</button>
            <button className="btn btn-primary" onClick={handlePost}
              disabled={posting || !caption.trim() || !game}
              style={{minWidth:110}}>
              {posting
                ? <span style={{display:"flex",alignItems:"center",gap:7}}><span className="auth-spinner"/>Posting...</span>
                : `Post ${mediaType==="gif"?"GIF":mediaType==="photo"?"Photo":"Clip"}`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// -----------------------------------------------
//  PARTICLE BACKGROUND — reusable, themed per section
// -----------------------------------------------
const SECTION_PARTICLE_THEMES = {
  clips:       { colors: ["#c084fc","#a78bfa","#7c3aed","#5bc8ff"],    line: "#9d6eff", count: 55, dist: 120, speed: 0.22 },
  discuss:     { colors: ["#00e5ff","#5bc8ff","#38bdf8","#a78bfa"],    line: "#00e5ff", count: 50, dist: 110, speed: 0.20 },
  realm:       { colors: ["#ff4d6a","#ff8c42","#9d6eff","#00e5ff"],    line: "#ff4d6a", count: 70, dist: 110, speed: 0.25 },
  communities: { colors: ["#00c896","#34d399","#c084fc","#5bc8ff"],    line: "#00c896", count: 50, dist: 115, speed: 0.18 },
  lb:          { colors: ["#ffcc00","#fbbf24","#ff8c42","#c084fc"],    line: "#ffcc00", count: 50, dist: 115, speed: 0.20 },
  shop:        { colors: ["#ffcc00","#c084fc","#a78bfa","#5bc8ff"],    line: "#fbbf24", count: 45, dist: 110, speed: 0.18 },
  safety:      { colors: ["#00c896","#34d399","#5bc8ff","#a78bfa"],    line: "#00c896", count: 45, dist: 110, speed: 0.16 },
  profile:     { colors: ["#c084fc","#a78bfa","#7c3aed","#5bc8ff"],    line: "#9d6eff", count: 50, dist: 115, speed: 0.18 },
  dm:          { colors: ["#7c3aed","#a78bfa","#c084fc","#5bc8ff"],    line: "#9d6eff", count: 45, dist: 110, speed: 0.16 },
  ai:          { colors: ["#c084fc","#a78bfa","#5bc8ff","#00e5ff"],    line: "#c084fc", count: 60, dist: 125, speed: 0.20 },
  admin:       { colors: ["#ff7a3c","#ffcc00","#c084fc","#ff4d6a"],    line: "#ff7a3c", count: 50, dist: 115, speed: 0.20 },
  default:     { colors: ["#9d6eff","#c084fc","#5bc8ff","#a78bfa"],    line: "#9d6eff", count: 50, dist: 115, speed: 0.20 },
};

// ── DEFAULT AVATAR ──────────────────────────────────────────────────────────
const SESSION_AVATAR_COLORS=(()=>{const p=[{a:"#9d6eff",b:"#00e5ff"},{a:"#ff6b6b",b:"#ffd93d"},{a:"#6bcb77",b:"#38bdf8"},{a:"#c084fc",b:"#f472b6"},{a:"#ff8c42",b:"#ffd93d"},{a:"#00c896",b:"#00e5ff"},{a:"#818cf8",b:"#a78bfa"},{a:"#f472b6",b:"#c084fc"},{a:"#38bdf8",b:"#818cf8"},{a:"#fb923c",b:"#f43f5e"}];return p[Math.floor(Math.random()*p.length)];})();
function DefaultAvatar({size=36,showGlow=false,style={}}){const{a,b}=SESSION_AVATAR_COLORS;const id=`dav_${size}`;return(<svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{flexShrink:0,borderRadius:"50%",display:"block",...style}}><defs><linearGradient id={`${id}_bg`} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor={a}/><stop offset="100%" stopColor={b}/></linearGradient><linearGradient id={`${id}_vs`} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="rgba(0,0,0,0.55)"/><stop offset="100%" stopColor="rgba(0,0,0,0.25)"/></linearGradient><clipPath id={`${id}_c`}><circle cx="18" cy="18" r="18"/></clipPath>{showGlow&&<filter id={`${id}_g`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>}</defs><circle cx="18" cy="18" r="18" fill={`url(#${id}_bg)`}/><ellipse cx="14" cy="9" rx="10" ry="7" fill="rgba(255,255,255,0.12)" clipPath={`url(#${id}_c)`}/><rect x="0" y="13.5" width="36" height="9" fill={`url(#${id}_vs)`} clipPath={`url(#${id}_c)`}/><path d="M9 17.5 L9 15.8 Q11.5 14.8 14 15.8 L14 17.5 Q11.5 16.8 9 17.5Z" fill="white" fillOpacity=".95"/><path d="M22 17.5 L22 15.8 Q24.5 14.8 27 15.8 L27 17.5 Q24.5 16.8 22 17.5Z" fill="white" fillOpacity=".95"/><circle cx="11.5" cy="16.5" r="1.1" fill="white" fillOpacity=".6"/><circle cx="24.5" cy="16.5" r="1.1" fill="white" fillOpacity=".6"/><path d="M13 24 Q16 26.5 20 25 Q22 24.2 23 23" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" strokeOpacity=".9"/><circle cx="18" cy="9.5" r="1" fill="white" fillOpacity=".5"/><line x1="18" y1="7.5" x2="18" y2="8.5" stroke="white" strokeWidth=".8" strokeOpacity=".4"/><line x1="16" y1="9.5" x2="17" y2="9.5" stroke="white" strokeWidth=".8" strokeOpacity=".4"/><line x1="19" y1="9.5" x2="20" y2="9.5" stroke="white" strokeWidth=".8" strokeOpacity=".4"/><line x1="18" y1="10.5" x2="18" y2="11.5" stroke="white" strokeWidth=".8" strokeOpacity=".4"/></svg>);}

function ParticleBackground({ section }) {
  const cvs = useRef(null);
  const theme = SECTION_PARTICLE_THEMES[section] || SECTION_PARTICLE_THEMES.default;

  useEffect(() => {
    const c = cvs.current; if (!c) return;
    const ctx = c.getContext("2d");
    let dpr = window.devicePixelRatio || 1;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      c.width  = c.offsetWidth  * dpr;
      c.height = c.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const obs = new ResizeObserver(resize);
    obs.observe(c);

    const W = () => c.offsetWidth;
    const H = () => c.offsetHeight;

    // ── Particles ──────────────────────────────────────────────────────
    const pts = Array.from({ length: theme.count }, () => ({
      x:   Math.random() * W(),
      y:   Math.random() * H(),
      r:   Math.random() * 1.4 + 0.3,
      vx:  (Math.random() - 0.5) * theme.speed,
      vy:  (Math.random() - 0.5) * theme.speed,
      a:   Math.random() * 0.5 + 0.1,
      col: theme.colors[Math.floor(Math.random() * theme.colors.length)],
    }));

    // ── Constellation flash state ───────────────────────────────────────
    // A "constellation" is a set of 4-7 particle indices that briefly
    // light up their connecting lines with a bright pulse, then fade out.
    let constellation = null; // { indices, progress, phase }
    // phase: "fadein" | "hold" | "fadeout"
    const CONST_FADE_IN  = 90;  // frames
    const CONST_HOLD     = 120; // frames
    const CONST_FADE_OUT = 90;  // frames
    const CONST_COOLDOWN = 400; // frames between constellations
    let cooldownFrames = 120;   // initial delay

    const spawnConstellation = () => {
      // Pick 5-7 particles that are roughly in the same region
      const count = 5 + Math.floor(Math.random() * 3);
      // Pick a random seed particle, find nearby ones
      const seed = Math.floor(Math.random() * pts.length);
      const w = W(), h = H();
      const radius = Math.min(w, h) * 0.35;
      const nearby = pts
        .map((p, i) => {
          const dx = p.x - pts[seed].x, dy = p.y - pts[seed].y;
          return { i, d: Math.sqrt(dx*dx + dy*dy) };
        })
        .filter(x => x.i !== seed && x.d < radius)
        .sort((a, b) => a.d - b.d)
        .slice(0, count - 1)
        .map(x => x.i);
      if (nearby.length < 3) return; // not enough nearby — skip
      const indices = [seed, ...nearby];
      constellation = { indices, progress: 0, phase: "fadein" };
    };

    // ── Draw ───────────────────────────────────────────────────────────
    let raf;
    let frame = 0;
    const draw = () => {
      frame++;
      const w = W(), h = H();
      ctx.clearRect(0, 0, w, h);

      // ─ Background ambient lines (faint, always on) ─────────────────
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < theme.dist) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = theme.line;
            ctx.globalAlpha = 0.035 * (1 - d / theme.dist);
            ctx.lineWidth   = 0.8;
            ctx.stroke();
          }
        }
      }

      // ─ Constellation flash ─────────────────────────────────────────
      if (constellation) {
        const { indices, phase } = constellation;
        let alpha = 0;
        if (phase === "fadein") {
          alpha = constellation.progress / CONST_FADE_IN;
          constellation.progress++;
          if (constellation.progress >= CONST_FADE_IN) {
            constellation.phase = "hold";
            constellation.progress = 0;
          }
        } else if (phase === "hold") {
          alpha = 1;
          constellation.progress++;
          if (constellation.progress >= CONST_HOLD) {
            constellation.phase = "fadeout";
            constellation.progress = 0;
          }
        } else if (phase === "fadeout") {
          alpha = 1 - constellation.progress / CONST_FADE_OUT;
          constellation.progress++;
          if (constellation.progress >= CONST_FADE_OUT) {
            constellation = null;
            cooldownFrames = CONST_COOLDOWN + Math.floor(Math.random() * 200);
          }
        }

        if (alpha > 0 && constellation) {
          // Draw constellation lines — bright, glowing
          for (let i = 0; i < indices.length; i++) {
            for (let j = i + 1; j < indices.length; j++) {
              const a = pts[indices[i]], b = pts[indices[j]];
              const dx = a.x - b.x, dy = a.y - b.y;
              const d = Math.sqrt(dx*dx + dy*dy);
              if (d < theme.dist * 1.4) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = theme.colors[0];
                ctx.globalAlpha = alpha * 0.55 * (1 - d / (theme.dist * 1.4));
                ctx.lineWidth   = 1.5;
                ctx.stroke();
              }
            }
          }
          // Draw star points of constellation — bigger and brighter
          indices.forEach((idx, rank) => {
            const p = pts[idx];
            const starR = rank === 0 ? p.r * 3.5 : p.r * 2.5;
            ctx.beginPath();
            ctx.arc(p.x, p.y, starR, 0, Math.PI * 2);
            ctx.fillStyle   = rank === 0 ? theme.colors[0] : theme.colors[Math.min(1, theme.colors.length-1)];
            ctx.globalAlpha = alpha * 0.9;
            ctx.fill();
            // soft halo
            ctx.beginPath();
            ctx.arc(p.x, p.y, starR * 2.5, 0, Math.PI * 2);
            ctx.fillStyle   = theme.colors[0];
            ctx.globalAlpha = alpha * 0.12;
            ctx.fill();
          });
        }
      } else {
        // Count down to next constellation
        cooldownFrames--;
        if (cooldownFrames <= 0) spawnConstellation();
      }

      // ─ Regular particles ───────────────────────────────────────────
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle   = p.col;
        ctx.globalAlpha = p.a;
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      });

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(raf); obs.disconnect(); };
  }, [section]);

  return (
    <canvas
      ref={cvs}
      style={{
        position: "fixed", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", zIndex: 0, opacity: 0.6,
      }}
    />
  );
}


// -----------------------------------------------
//  FEED CARD — renders photo / video / gif / dev posts
// -----------------------------------------------
function FeedCard({ item, onReport }) {
  const [liked,        setLiked]       = React.useState(item.liked || false);
  const [likeN,        setLikeN]       = React.useState(item.likes);
  const [playing,      setPlaying]     = React.useState(false);
  const [saved,        setSaved]       = React.useState(false);
  const [showComments, setShowComments] = React.useState(false);
  const [commentText,  setCommentText]  = React.useState("");
  const [comments,     setComments]     = React.useState(item.replies || []);
  const [commentLikes, setCommentLikes] = React.useState({});
  const [voted,        setVoted]        = React.useState(null); // "up" | "down" | null
  const [voteN,        setVoteN]        = React.useState(item.votes || 0);

  const isDiscussion = item.postType === "discussion";
  const flair = isDiscussion ? FLAIRS.find(f => f.id === item.flair) : null;

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked(p => !p);
    setLikeN(p => liked ? p - 1 : p + 1);
  };

  const handleVote = (dir) => {
    if (voted === dir) { setVoted(null); setVoteN(p => dir==="up" ? p-1 : p+1); }
    else { setVoteN(p => voted ? (dir==="up" ? p+2 : p-2) : (dir==="up" ? p+1 : p-1)); setVoted(dir); }
  };

  const submitComment = () => {
    if (!commentText.trim()) return;
    setComments(p => [...p, {
      id: Date.now(), author: "URBN LGND", av: "DEFAULT_USER",
      avBg:"linear-gradient(135deg,#9d6eff,#00e5ff)", role:"gamer",
      text: commentText.trim(), time:"just now", likes:0, liked:false
    }]);
    setCommentText("");
  };

  const fmtN = (n) => n >= 1000 ? (n/1000).toFixed(1)+"K" : String(n||0);

  const renderMedia = () => {
    if (item.type === "dev" || item.type === "discussion") return null;
    return (
      <div className={`feed-media ${item.type}`} onClick={() => item.type === "video" && setPlaying(p=>!p)}>
        <div className="feed-media-bg" style={{background: item.mediaBg}}>
          <div className="feed-media-emoji">{item.mediaEmoji}</div>
        </div>
        {item.type === "gif"   && <div className="feed-media-badge gif">GIF</div>}
        {item.type === "photo" && <div className="feed-media-badge photo"><Icon name="camera" size={10}/> PHOTO</div>}
        {item.type === "video" && (
          <div className="feed-play-btn">
            <div className="feed-play-inner">{playing ? "⏸" : "▶"}</div>
          </div>
        )}
        {item.type === "video" && item.duration && <div className="feed-duration">{item.duration}</div>}
        {item.type === "video" && item.views    && <div className="feed-views"><Icon name="search" size={12}/> {item.views}</div>}
      </div>
    );
  };

  return (
    <div className={`clip-card${item.type === "dev" ? " dev-update-card" : ""}${isDiscussion ? " discussion-card" : ""}`}>

      {/* Header */}
      <div className="cc-header">
        <div className="cc-avatar" style={{background:item.avatarBg||item.authorAvBg,width:38,height:38,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:700,color:"#fff"}}>
          {item.avatar||item.authorAv}
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div className="cc-username">
            {item.user||item.author}
            {(item.role||item.authorRole)==="dev"     && <span className="verified-dev">✓ DEV</span>}
            {(item.role||item.authorRole)==="creator" && <span className="verified-creator">✦ CREATOR</span>}
          </div>
          <div className="cc-sub">{item.tag||item.game} · {item.time}</div>
        </div>
        {/* Flair for discussions */}
        {flair && (
          <span style={{fontSize:10,fontWeight:800,padding:"2px 8px",borderRadius:99,
            background:flair.bg,color:flair.color,border:`1px solid ${flair.color}44`,
            letterSpacing:.3,flexShrink:0,textTransform:"uppercase"}}>
            {flair.label}
          </span>
        )}
        <div className="tag-pill" style={{background:(item.tagColor||item.gameColor||T.accent)+"20",color:item.tagColor||item.gameColor||T.accent,border:`1px solid ${item.tagColor||item.gameColor||T.accent}44`}}>
          {item.tag||item.game}
        </div>
        <button style={{background:"none",border:"none",cursor:"pointer",color:T.textDim,padding:"4px 6px"}}
          onClick={() => onReport && onReport("post")}><Icon name="report" size={13}/></button>
      </div>

      {/* Discussion: title + body */}
      {isDiscussion && (
        <div style={{padding:"4px 15px 10px"}}>
          {item.pinned && <div style={{fontSize:11,color:T.gold,marginBottom:6,display:"flex",alignItems:"center",gap:4}}><Icon name="pin" size={11}/> Pinned</div>}
          <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:15,letterSpacing:"-.2px",lineHeight:1.35,marginBottom:8,color:T.text}}>{item.title}</div>
          <div style={{fontSize:13,color:T.textMid,lineHeight:1.65}}>{item.body}</div>
        </div>
      )}

      {/* Media */}
      {renderMedia()}

      {/* Dev post body */}
      {item.type === "dev" && (
        <div style={{padding:"12px 15px 6px"}}>
          <div className="duc-label">Community Update</div>
          <div className="duc-title">{item.title}</div>
          <div className="duc-body">{item.body}</div>
        </div>
      )}

      {/* Caption / media title */}
      {!isDiscussion && item.caption && (
        <div className="feed-caption">
          <span style={{fontWeight:600,color:"#fff",marginRight:6}}>{item.user}</span>
          {item.caption.split(/(#\w+)/g).map((part, i) =>
            part.startsWith("#") ? <span key={i} className="feed-hashtag">{part}</span> : part
          )}
        </div>
      )}

      {/* Actions */}
      <div className="cc-actions">
        {isDiscussion ? (
          /* Discussion: vote arrows + comment + share */
          <>
            <div style={{display:"flex",alignItems:"center",gap:4,marginRight:4}}>
              <button className={`cc-action${voted==="up"?" liked":""}`} style={{padding:"6px 8px",minWidth:"auto",color:voted==="up"?T.accent:T.textDim}} onClick={()=>handleVote("up")}>▲</button>
              <span style={{fontSize:13,fontWeight:700,color:voted?T.accent:T.textMid,minWidth:36,textAlign:"center"}}>{fmtN(voteN)}</span>
              <button className={`cc-action${voted==="down"?" liked":""}`} style={{padding:"6px 8px",minWidth:"auto",color:voted==="down"?"#ff4d6a":T.textDim}} onClick={()=>handleVote("down")}>▼</button>
            </div>
            <button className="cc-action" onClick={() => setShowComments(p=>!p)} style={{color:showComments?T.accent:T.textDim}}>
              <Icon name="discuss" size={16}/> {fmtN(comments.length)}
            </button>
            <button className="cc-action"><span style={{fontSize:16}}>↗</span> {fmtN(item.shares)}</button>
            <button className="cc-action" style={{marginLeft:"auto",color:saved?T.gold:T.textDim}} onClick={() => setSaved(p=>!p)}>
              <Icon name="save" size={16} color={saved?T.gold:T.textDim}/> {saved?"Saved":"Save"}
            </button>
          </>
        ) : (
          /* Media: like + comment + share + save */
          <>
            <button className={`cc-action${liked?" liked":""}`} onClick={handleLike} style={{color:liked?T.accent:T.textDim}}>
              <span style={{fontSize:16}}>{liked ? "♥" : "♡"}</span> {fmtN(likeN)}
            </button>
            <button className="cc-action" onClick={() => setShowComments(p=>!p)} style={{color:showComments?T.accent:T.textDim}}>
              <Icon name="discuss" size={16}/> {fmtN(item.comments)}
            </button>
            <button className="cc-action"><span style={{fontSize:16}}>↗</span> {item.shares ? fmtN(item.shares) : "Share"}</button>
            <button className="cc-action" style={{marginLeft:"auto",color:saved?T.gold:T.textDim}} onClick={() => setSaved(p=>!p)}>
              <Icon name="save" size={16} color={saved?T.gold:T.textDim}/> {saved?"Saved":"Save"}
            </button>
          </>
        )}
      </div>

      {/* Comment section — expands on click */}
      {showComments && (
        <div style={{borderTop:`1px solid ${T.border}`,padding:"12px 15px"}}>
          {/* Compose */}
          <div style={{display:"flex",gap:10,marginBottom:14,alignItems:"flex-start"}}>
            <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#9d6eff,#00e5ff)",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"#fff"}}>RZ</div>
            <div style={{flex:1,display:"flex",gap:8,alignItems:"flex-end"}}>
              <input
                style={{flex:1,background:T.surface,border:`1px solid ${T.border}`,borderRadius:20,padding:"8px 14px",color:T.text,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",outline:"none"}}
                placeholder="Write a comment..."
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                onKeyDown={e => e.key==="Enter" && !e.shiftKey && submitComment()}
              />
              <button onClick={submitComment} style={{background:commentText.trim()?T.accent:"rgba(255,255,255,.08)",border:"none",borderRadius:"50%",width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0,color:commentText.trim()?"#000":"rgba(255,255,255,.3)",fontSize:14,transition:"all .15s"}}>↑</button>
            </div>
          </div>
          {/* Existing comments */}
          {comments.slice(0,4).map((r,i) => (
            <div key={r.id||i} style={{display:"flex",gap:9,marginBottom:11}}>
              <div style={{width:26,height:26,borderRadius:"50%",background:r.avBg||"rgba(255,255,255,.1)",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:"#fff"}}>{r.av==="DEFAULT_USER"?<DefaultAvatar size={30}/>:r.av}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:12,marginBottom:3}}>
                  <span style={{fontWeight:700,color:T.text,marginRight:6}}>{r.author}</span>
                  {r.role==="dev"     && <span className="verified-dev" style={{fontSize:9}}>✓ DEV</span>}
                  {r.role==="creator" && <span className="verified-creator" style={{fontSize:9}}>✦</span>}
                  <span style={{color:T.textDim,fontSize:11,marginLeft:6}}>{r.time}</span>
                </div>
                <div style={{fontSize:13,color:T.textMid,lineHeight:1.55}}>{r.text}</div>
                <button onClick={() => setCommentLikes(p=>({...p,[r.id]:!p[r.id]}))}
                  style={{background:"none",border:"none",cursor:"pointer",fontSize:11,color:commentLikes[r.id]?T.accent:T.textDim,marginTop:4,padding:0,display:"flex",alignItems:"center",gap:4}}>
                  <span>{commentLikes[r.id]?"♥":"♡"}</span> {r.likes+(commentLikes[r.id]?1:0)}
                </button>
              </div>
            </div>
          ))}
          {comments.length > 4 && (
            <div style={{fontSize:12,color:T.accent,cursor:"pointer",marginTop:4}}>View all {comments.length} comments</div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------
//  WAYFINDER TOUR
// ---------------------------------------------
function WayFinderTour({ onDone }) {
  const [step,      setStep]     = useState(0);
  const [typed,     setTyped]    = useState("");
  const [typing,    setTyping]   = useState(true);
  const [exiting,   setExiting]  = useState(false);
  const [confetti,  setConfetti] = useState([]);
  const typingRef = useRef(null);

  // Tour steps — coordinates match the new layout:
  // Dock: fixed left sidebar, ~160px wide, vertically centred, left: 20px
  // Header: fixed top bar, ~64px tall
  // WayFinder toggle: top-right of header, ~36px button
  // Profile avatar: top-right of header, next to WayFinder
  const STEPS = [
    {
      id: "intro",
      spotlight: null,
      cardClass: "center",
      title: "The WayFinder",
      status: "Awakening...",
      lines: [
        "Traveller.",
        "I am The WayFinder of Arden. I have watched every discussion, every clip, every community that has passed through this place.",
        "Let me show you the paths.",
      ],
    },
    {
      id: "dock",
      // Left sidebar dock — 160px wide, vertically centred, left 20px
      spotlight: { top: "50%", left: 14, width: 172, height: 520, transform: "translateY(-50%)" },
      spotClass: "",
      title: "The WayFinder",
      status: "Mapping the dock",
      lines: [
        "This is your <em>dock</em> — your left-hand navigator.",
        "<strong>Feed</strong>, <strong>Discuss</strong>, <strong>Realm</strong>, <strong>Spaces</strong> — every section of Arden, one click away. It lives on the left so your content always has the full stage.",
        "Click the <em>‹</em> arrow at the bottom to collapse it into just the beacon mark when you want more space.",
      ],
    },
    {
      id: "feed",
      // Main content area — right of the dock
      spotlight: { top: 64, left: 200, right: 0, bottom: 0 },
      title: "The WayFinder",
      status: "Reading the feed",
      lines: [
        "Your <em>feed</em> lives here.",
        "Videos, photos, GIFs — clips from players you follow, dev updates, community moments. Every game you follow fills this space with what matters to you.",
        "Hit <strong>+ Post</strong> in the header to share your own clip, screenshot, or GIF.",
      ],
    },
    {
      id: "header",
      // Top header bar
      spotlight: { top: 0, left: 190, right: 0, height: 64 },
      title: "The WayFinder",
      status: "Reading the header",
      lines: [
        "The <em>header</em> is your control strip.",
        "Search the whole platform from the bar. <strong>+ Post</strong> drops a clip. The bell is your notifications. And your avatar — that's you. Click it any time to reach your profile.",
      ],
    },
    {
      id: "wayfinder",
      // WayFinder toggle — top-right of header, roughly right: 8px, top: 14px, 36x36
      spotlight: { top: 10, right: 8, width: 44, height: 44 },
      spotClass: "pill",
      title: "The WayFinder",
      status: "Always here",
      lines: [
        "And that constellation — <em>that is me</em>.",
        "Click it from anywhere. Ask me anything. I don't just answer — I listen to what the community has already said and bring you to the voices worth hearing.",
        "I am always awake.",
      ],
    },
    {
      id: "spaces",
      // Spaces item in left dock — roughly 3rd from bottom of nav items
      spotlight: { top: "50%", left: 14, width: 172, height: 52, transform: "translateY(30px)" },
      spotClass: "",
      title: "The WayFinder",
      status: "Mapping communities",
      lines: [
        "<strong>Spaces</strong> are where communities live.",
        "Text channels, voice rooms, brackets, LFG — your communities have real rooms you inhabit, not just pages you visit.",
        "Join a Space. Say something. Your people are already there.",
      ],
    },
    {
      id: "done",
      spotlight: null,
      cardClass: "center",
      title: "The WayFinder",
      status: "Path is clear",
      lines: [
        "The Arden is yours, Traveller.",
        "Go find your people.",
      ],
    },
  ];

  const step_data = STEPS[step];
  const FULL_TEXT = step_data.lines.join(" ");
  const isLast = step === STEPS.length - 1;

  // Typewriter effect
  useEffect(() => {
    setTyped("");
    setTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(FULL_TEXT.slice(0, i));
      if (i >= FULL_TEXT.length) {
        clearInterval(interval);
        setTyping(false);
      }
    }, 18);
    typingRef.current = interval;
    return () => clearInterval(interval);
  }, [step]);

  const skipTyping = () => {
    if (typing) {
      clearInterval(typingRef.current);
      setTyped(FULL_TEXT);
      setTyping(false);
    }
  };

  const nextStep = () => {
    if (typing) { skipTyping(); return; }
    if (isLast) {
      // Confetti burst
      const pieces = Array.from({length: 28}, (_, i) => ({
        id: i,
        color: ["#c084fc","#5bc8ff","#a78bfa","#ffcc00","#00c896","#ff7a3c"][i % 6],
        x: `${(Math.random() - .5) * 600}px`,
        y: `${-200 - Math.random() * 300}px`,
        r: `${(Math.random() - .5) * 720}deg`,
        left: `${30 + Math.random() * 40}%`,
        top: "50%",
      }));
      setConfetti(pieces);
      setTimeout(() => { setExiting(true); setTimeout(onDone, 500); }, 900);
      return;
    }
    setStep(s => s + 1);
  };

  const skipTour = () => {
    setExiting(true);
    setTimeout(onDone, 400);
  };

  // Render the highlighted text with inline HTML tags
  const renderText = (text) => {
    const parts = text.split(/(<em>.*?<\/em>|<strong>.*?<\/strong>)/g);
    return parts.map((part, i) => {
      if (part.startsWith("<em>"))     return <em key={i}>{part.slice(4,-5)}</em>;
      if (part.startsWith("<strong>")) return <strong key={i}>{part.slice(8,-9)}</strong>;
      return part;
    });
  };

  const spot = step_data.spotlight;

  return (
    <div style={{
      position:"fixed", inset:0, zIndex:9990,
      opacity: exiting ? 0 : 1,
      transition: "opacity .4s ease",
      pointerEvents: exiting ? "none" : "all",
    }}>
      {/* Dark overlay */}
      <div style={{
        position:"absolute", inset:0,
        background: spot ? "rgba(3,4,12,.75)" : "rgba(3,4,12,.88)",
        transition: "background .5s ease",
      }} onClick={skipTyping}/>

      {/* Spotlight */}
      {spot && (
        <div className={`tour-spotlight${step_data.spotClass ? " "+step_data.spotClass : ""}`}
          style={{
            position:"fixed",
            bottom:   spot.bottom   !== undefined ? spot.bottom   : undefined,
            top:      spot.top      !== undefined ? spot.top      : undefined,
            left:     spot.left     !== undefined ? spot.left     : undefined,
            right:    spot.right    !== undefined ? spot.right    : undefined,
            width:    spot.width    !== undefined ? spot.width    : undefined,
            height:   spot.height   !== undefined ? spot.height   : undefined,
            transform: spot.transform || undefined,
          }}
        />
      )}

      {/* WayFinder card */}
      <div
        key={step} // re-mounts = re-animates on step change
        className={`tour-card${step_data.cardClass ? " "+step_data.cardClass : ""}`}
      >
        {/* Top accent line rendered via CSS ::before */}

        <div className="tour-card-head">
          {/* Constellation orb */}
          <div className="tour-wf-orb">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <line x1="12" y1="3"  x2="20" y2="8"  stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
              <line x1="20" y1="8"  x2="17" y2="17" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
              <line x1="17" y1="17" x2="7"  y2="20" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
              <line x1="7"  y1="20" x2="4"  y2="11" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
              <line x1="4"  y1="11" x2="12" y2="3"  stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
              <circle cx="12" cy="3"  r="2.2" fill="#c084fc"/>
              <circle cx="20" cy="8"  r="1.7" fill="#a78bfa"/>
              <circle cx="17" cy="17" r="1.7" fill="#5bc8ff"/>
              <circle cx="7"  cy="20" r="1.7" fill="#a78bfa"/>
              <circle cx="4"  cy="11" r="2.2" fill="#c084fc"/>
            </svg>
          </div>
          <div>
            <div className="tour-wf-name">The WayFinder</div>
            <div className="tour-wf-status">{step_data.status}</div>
          </div>
        </div>

        <div className="tour-card-body" onClick={skipTyping} style={{cursor: typing ? "pointer" : "default"}}>
          {renderText(typed)}
          {typing && <span className="tour-cursor"/>}
        </div>

        <div className="tour-card-foot">
          {/* Progress dots */}
          <div className="tour-dots">
            {STEPS.map((_, i) => (
              <div key={i} className={`tour-dot${i === step ? " active" : i < step ? " done" : ""}`}/>
            ))}
          </div>

          <div className="tour-actions">
            {!isLast && (
              <div className="tour-skip" onClick={skipTour}>Skip tour</div>
            )}
            <button
              className={`tour-next${isLast ? " finish" : ""}`}
              onClick={nextStep}
            >
              {typing ? "Skip >" : isLast ? "Enter Arden ✦" : "Next →"}
            </button>
          </div>
        </div>
      </div>

      {/* Confetti */}
      {confetti.map(p => (
        <div key={p.id} className="tour-confetti-piece" style={{
          background: p.color, left: p.left, top: p.top,
          "--cx": p.x, "--cy": p.y, "--cr": p.r,
        }}/>
      ))}
    </div>
  );
}

// ---------------------------------------------
//  WELCOME SCREEN
// ---------------------------------------------
function WelcomeScreen({ onDone }) {
  const cvs = useRef(null);
  const [out, setOut] = useState(false);

  useEffect(() => {
    const c = cvs.current; if (!c) return;
    const ctx = c.getContext("2d");
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    // Arden aurora particle system  -  purple, violet, sky blue, ember accent
    const ARDEN_COLS = ["#c084fc", "#a78bfa", "#7c3aed", "#5bc8ff", "#9d6eff", "#c084fc88"];
    const pts = Array.from({ length: 120 }, () => ({
      x:   Math.random() * window.innerWidth,
      y:   Math.random() * window.innerHeight,
      r:   Math.random() * 1.8 + .3,
      vx:  (Math.random() - .5) * .25,
      vy:  (Math.random() - .5) * .25,
      a:   Math.random() * .4 + .08,
      col: ARDEN_COLS[Math.floor(Math.random() * ARDEN_COLS.length)],
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      // soft connection lines in Arden purple
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = "#a78bfa";
            ctx.globalAlpha = .035 * (1 - dist / 110);
            ctx.lineWidth = .8;
            ctx.stroke();
          }
        }
      }
      pts.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.col; ctx.globalAlpha = p.a; ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = c.width;  if (p.x > c.width)  p.x = 0;
        if (p.y < 0) p.y = c.height; if (p.y > c.height) p.y = 0;
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => { setOut(true); setTimeout(onDone, 700); }, 4800);
    return () => clearTimeout(t);
  }, [onDone]);

  const skip = () => { setOut(true); setTimeout(onDone, 700); };

  return (
    <div className={`ws${out ? " out" : ""}`} onClick={skip}>
      <canvas className="ws-canvas" ref={cvs} />
      <div className="ws-aurora-1" />
      <div className="ws-aurora-2" />
      <div className="ws-grid" />
      <div className="ws-vignette" />
      <div className="ws-content">

        {/* Arden beacon mark with spinning conic ring */}
        <div className="ws-logo-ring">
          <div className="ws-logo-bg" />
          <svg width="64" height="64" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:"relative",zIndex:1}}>
            <circle cx="24" cy="24" r="24" fill="#0d0526"/>
            <line x1="8"  y1="8"  x2="40" y2="40" stroke="#5bc8ff" strokeWidth="0.7" opacity="0.35"/>
            <line x1="40" y1="8"  x2="8"  y2="40" stroke="#a78bfa" strokeWidth="0.7" opacity="0.28"/>
            <line x1="0"  y1="24" x2="48" y2="24" stroke="#c084fc" strokeWidth="1.6" strokeLinecap="round"/>
            <line x1="24" y1="0"  x2="24" y2="48" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round"/>
            <circle cx="24" cy="24" r="6"   fill="#c084fc"/>
            <circle cx="24" cy="24" r="3.6" fill="#fde68a"/>
            <circle cx="24" cy="24" r="1.8" fill="white"/>
          </svg>
        </div>

        <div className="ws-eyebrow">* your community awaits *</div>

        <div className="ws-title">
          <span className="ws-t1">Welcome to</span>
          <span className="ws-t2">ARDEN</span>
        </div>
        <div className="ws-tagline">The community is scattered. Let's bring them home.</div>

        <div className="ws-tag">
          Signed in as <strong>{GAMERTAG}</strong>
        </div>

        <div className="ws-progress">
          <div className="ws-prog-track"><div className="ws-prog-fill" /></div>
          <div className="ws-prog-label">Loading your world...</div>
        </div>
      </div>
      <div className="ws-hint">Tap anywhere to skip →</div>
    </div>
  );
}

// ---------------------------------------------
//  CREATE COMMUNITY MODAL
// ---------------------------------------------
const EMOJIS = ["🎮","⚔️","🌌","🎯","🔥","⚡","🛡️","👾","🏆","globe","🎬","🛠️","🎵","💫","🚀","🎲"];
const ACCENT_COLORS = [T.accent, T.green, T.purple, T.gold, T.red, T.orange, "#ff6eb4", "#00cfff"];

function CreateCommunityModal({ onClose }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [emoji, setEmoji] = useState("🎮");
  const [color, setColor] = useState(T.accent);
  const [type, setType] = useState("public");

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">Create a Community</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Community Icon</label>
            <div className="emoji-grid">
              {EMOJIS.map(e => (
                <div key={e} className={`emoji-opt${emoji === e ? " selected" : ""}`} onClick={() => setEmoji(e)}>{e}</div>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Accent Color</label>
            <div className="color-grid">
              {ACCENT_COLORS.map(c => (
                <div key={c} className={`color-swatch${color === c ? " selected" : ""}`}
                  style={{ background: c }} onClick={() => setColor(c)} />
              ))}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Community Name</label>
            <input className="form-input" placeholder="e.g. Elden Ring Lore Deep Dive" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input" placeholder="What is this community about? Who is it for?" value={desc} onChange={e => setDesc(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Privacy</label>
            <div style={{ display: "flex", gap: 10 }}>
              {["public", "private", "invite"].map(t => (
                <div key={t} onClick={() => setType(t)} style={{
                  flex: 1, padding: "10px 12px", borderRadius: 10, cursor: "pointer",
                  background: type === t ? T.accentLo : T.card,
                  border: `1px solid ${type === t ? T.accent + "60" : T.border}`,
                  textAlign: "center", transition: "all .13s"
                }}>
                  <div style={{ marginBottom: 3, display:"flex", justifyContent:"center" }}>{t === "public" ? <Icon name="spaces" size={18}/> : t === "private" ? <Icon name="lock" size={18}/> : <Icon name="messages" size={18}/>}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: type === t ? T.accent : T.textMid, textTransform: "capitalize" }}>{t}</div>
                  <div style={{ fontSize: 10, color: T.textDim, marginTop: 2 }}>
                    {t === "public" ? "Anyone can join" : t === "private" ? "Approval needed" : "Invite only"}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Preview */}
          {name && (
            <div style={{ padding: "12px 14px", background: T.card, borderRadius: 12, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 32, width: 52, height: 52, borderRadius: 12, background: color + "20", border: `1px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center" }}>{emoji}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{name}</div>
                <div style={{ fontSize: 12, color: T.textDim, marginTop: 2 }}>{desc || "Your community description"}</div>
                <div style={{ fontSize: 11, color: T.textDim, marginTop: 4 }}>0 members · {type}</div>
              </div>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={onClose} disabled={!name}>
            Create Community
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------
//  CONNECT PLATFORMS MODAL
// ---------------------------------------------
function ConnectModal({ onClose }) {
  const [connected, setConnected] = useState({ xbox: true, ps: true, steam: true });

  const toggle = (id) => setConnected(p => ({ ...p, [id]: !p[id] }));

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">Connect Platforms & Socials</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div style={{ marginBottom: 8 }} className="form-label">Gaming Platforms</div>
          {PLATFORMS.map(p => (
            <div key={p.id} className="platform-connect-row">
              <div className="pc-icon">{p.icon}</div>
              <div className="pc-info">
                <div className="pc-name">{p.name}</div>
                <div className="pc-desc">{connected[p.id] ? p.handle : "Not connected"}</div>
              </div>
              <div className="pc-action">
                <button className="btn btn-sm" style={{
                  background: connected[p.id] ? T.greenLo : T.accentLo,
                  color: connected[p.id] ? T.green : T.accent,
                  border: `1px solid ${connected[p.id] ? T.green + "44" : T.accent + "44"}`,
                }} onClick={() => toggle(p.id)}>
                  {connected[p.id] ? "✓ Connected" : "+ Connect"}
                </button>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 16, marginBottom: 8 }} className="form-label">Social Media</div>
          {SOCIALS.map(s => (
            <div key={s.id} className="platform-connect-row">
              <div className="pc-icon">{s.icon}</div>
              <div className="pc-info">
                <div className="pc-name">{s.name}</div>
                <div className="pc-desc" style={{ color: s.linked ? T.textMid : T.textDim }}>
                  {s.linked ? s.handle : "Not linked"}
                </div>
              </div>
              <div className="pc-action">
                <button className="btn btn-sm" style={{
                  background: s.linked ? T.greenLo : T.accentLo,
                  color: s.linked ? T.green : T.accent,
                  border: `1px solid ${s.linked ? T.green + "44" : T.accent + "44"}`,
                }}>
                  {s.linked ? "✓ Linked" : "+ Link"}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>Save</button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------
//  MAIN APP
// ---------------------------------------------
export default function Arden() {
  const [showWelcome, setShowWelcome] = useState(true);   // show welcome animation
  const [authDone,    setAuthDone]    = useState(false);  // require auth
  const [isNewUser,   setIsNewUser]   = useState(false);  // DEV: true to show tour
  const [showTour,    setShowTour]    = useState(false);  // DEV: true to preview tour
  const [showOnboard, setShowOnboard] = useState(false);  // game selection step
  const [showNotifs,  setShowNotifs]  = useState(false); // notifications panel
  const [notifCount,  setNotifCount]  = useState(3);     // unread badge
  const [showSearch,  setShowSearch]  = useState(false); // search panel
  const [searchQuery, setSearchQuery] = useState("");
  const [showDM,      setShowDM]      = useState(false); // DM in section or modal
  const [dmInitConv,  setDmInitConv]  = useState(null);  // initial conversation id
  const [dmInitCtx,   setDmInitCtx]   = useState(null);  // LFG context string
  const [showClipUpload, setShowClipUpload] = useState(false);
  const [isAdmin,     setIsAdmin]     = useState(true);  // gate on backend role in production
  const [section, setSection] = useState("feed");
  const [tab, setTab] = useState("All");
  const [liked, setLiked] = useState(new Set());
  const [joined,     setJoined]     = useState(new Set([1, 2]));
  const [following,  setFollowing]  = useState(new Set(["aztecross","ImperialHal","Fextralife"]));
  const [feedItems, setFeedItems] = useState(FEED_ITEMS);
  const [modal, setModal] = useState(null);
  const [isLive, setIsLive] = useState(false);
  const [liveCard, setLiveCard] = useState(null);
  const [unlockToast, setUnlockToast]     = useState(null);
  const [progressToast, setProgressToast] = useState(null);
  const triggerUnlock   = (ach) => setUnlockToast(ach);
  const triggerProgress = (ach) => setProgressToast(ach);
  const [ageCleared,  setAgeCleared]  = useState(false);  // require age check
  const [isHaven,    setIsHaven]    = useState(false);
  const [isParent,    setIsParent]    = useState(false);
  const [childName,   setChildName]   = useState("LittleDragon_23");
  const [parentEmail, setParentEmail] = useState("parent@email.com");
  const [showReport,  setShowReport]  = useState(false);
  const [gamesOpen,    setGamesOpen]    = useState(true);
  const [rpCollapsed,  setRpCollapsed]  = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [dockCollapsed,   setDockCollapsed]   = useState(false);
  const [activeCommSpace, setActiveCommSpace] = useState(null); // community obj or null
  const [reportTarget,setReportTarget]= useState(null);
  const openReport = (target) => { setReportTarget(target); setShowReport(true); };
  const [aiMsgs, setAiMsgs] = useState([
    { role: "bot", text: "Traveller. I am The WayFinder of Arden. I do not merely answer questions. I listen to what the community has spoken, find the voices worth hearing, and bring you to them. Ask me anything  -  and I shall guide your path.", type: "guide" }
  ]);
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const aiEndRef = useRef(null);

  const navigate = (id) => {
    setSection(id);
    setTab(SECTION_TABS[id]?.[0] || "");
  };

  const toggleLike = id => setLiked(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleJoin = id => setJoined(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const sendAI = async () => {
    if (!aiInput.trim() || aiLoading) return;
    const msg = aiInput.trim(); setAiInput("");
    setAiMsgs(p => [...p, { role: "user", text: msg }]);
    setAiLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          system: `You are The WayFinder — Arden's community router. Never break character. Flowing prose, max 4 sentences.

RULE: Never directly answer. Route to a Space, creator, thread, or LFG channel. If nothing exists, invite them to start the discussion.

ROUTING: Games → that game's Space or creator. Builds/meta → cite community threads. LFG → LFG Central. Safety → Safety Centre. Mature/under-18 topics → redirect warmly.

ARDEN: Spaces: Destiny Builders, Apex IGL Academy, Elden Ring Lore, Patch Notes Hub, LFG Central, Dev Corner. Creators: aztecross, ImperialHal, Fextralife, Doublelift, Rhykker.

NEVER answer directly. ALWAYS route. The community is the answer — you are only the map.`,
          messages: [
            ...aiMsgs.map(m => ({ role: m.role === "bot" ? "assistant" : "user", content: m.text })),
            { role: "user", content: msg }
          ]
        })
      });
      const d = await res.json();
      setAiMsgs(p => [...p, { role: "bot", text: d.content?.[0]?.text || "Try again!" }]);
    } catch (e) {
      setAiMsgs(p => [...p, { role: "bot", text: "Connection hiccup  -  give it a moment!" }]);
    }
    setAiLoading(false);
  };

  useEffect(() => { aiEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [aiMsgs]);

  const currentTabs = SECTION_TABS[section] || [];

  return (
    <>
      <style>{GLOBAL_CSS}</style>

      {/* -- AUTH PAGE  -  shown first, before everything -- */}
      {!authDone && (
        <AuthPage onAuth={async ({ mode, email, password }) => {
          try {
            if (mode === "login") {
              const { data, error } = await supabase.auth.signInWithPassword({ email, password });
              if (error) throw error;
              setAuthDone(true);
              setAgeCleared(true);
              setIsNewUser(false);
            } else {
              const { data, error } = await supabase.auth.signUp({ email, password });
              if (error) throw error;
              setAuthDone(true);
              setIsNewUser(true);
              // ageCleared stays false → age gate shows
            }
          } catch (err) {
            console.error('Auth error:', err.message);
          }
        }} />
      )}

      {/* -- AGE GATE  -  signup flow only -- */}
      {authDone && !ageCleared && (
        <AgeGate onComplete={({isHaven: jr, isParent: ip, childName: cn, parentEmail: pe}) => {
          setAgeCleared(true);
          setIsHaven(!!jr);
          if (ip) { setIsParent(true); if (cn) setChildName(cn); if (pe) setParentEmail(pe); }
        }} />
      )}

      {/* -- REPORT MODAL -- */}
      {showReport && (
        <ReportModal target={reportTarget} onClose={() => { setShowReport(false); setReportTarget(null); }} />
      )}

      {modal === "community" && <CreateCommunityModal onClose={() => setModal(null)} />}
      {/* -- PROGRESSION TOASTS -- */}
      {unlockToast && (
        <UnlockToast achievement={unlockToast} onClose={() => setUnlockToast(null)} />
      )}
      {progressToast && (
        <ProgressToast data={progressToast} onClose={() => setProgressToast(null)} />
      )}
      {modal === "connect" && <ConnectModal onClose={() => setModal(null)} />}
      {modal === "golive" && (
        <GoLiveModal
          onClose={() => setModal(null)}
          onGoLive={({ title, game }) => {
            setIsLive(true);
            setLiveCard({ title, game, viewers: 0, id: Date.now() });
            setModal(null);
            navigate("feed");
          }}
        />
      )}

      <div className="app" style={{display: authDone && ageCleared ? "flex" : "none"}}>
          <ParticleBackground section={section} />

          {/* -- ARDEN SHIELD BANNER -- */}
          {isHaven && (
            <div className="shield-banner">
              <div className="shield-dot"/>
              <span className="shield-text">Arden Shield</span>
              <span className="shield-sub"> -  Safe mode active. Content filtered. DMs restricted.</span>
              {isParent && <span className="shield-badge" style={{cursor:"pointer"}} onClick={()=>navigate("parent")}><Icon name="parent" size={13}/> Parent Dashboard</span>}
              <span className="shield-badge"><Icon name="safety" size={13}/> Protected</span>
            </div>
          )}

          {/* -- MAIN CONTENT -- full width, no sidebars -- */}
          <div className={`arden-main${dockCollapsed?" dock-collapsed":""}`}>

            {/* header */}
            <div className="arden-header">
              <div className="arden-header-title">{SECTION_TITLES[section] || "Your Games"}</div>
              <div className="arden-search">
                <Icon name="search" size={16} color={T.textDim}/>
                <input
                  placeholder="Search Arden..."
                  readOnly
                  style={{cursor:"pointer"}}
                  onClick={() => setShowSearch(true)}
                  onFocus={() => setShowSearch(true)}
                />
              </div>
              <div className="arden-header-actions">
                {section === "feed" && (
                  <button className="btn btn-primary btn-sm" onClick={() => setShowClipUpload(true)}>
                    + Post
                  </button>
                )}
                {section === "communities" && <button className="btn btn-primary btn-sm" onClick={() => setModal("community")}>+ Create</button>}
                {(isLive || section === "feed") && (
                  <button className={`go-live-btn${isLive?" is-live":""}`} style={{fontSize:13,padding:"8px 16px"}} onClick={() => setModal("golive")}>
                    <div className="go-live-dot" />{isLive ? "● LIVE" : "Go Live"}
                  </button>
                )}
                {/* Notifications bell */}
                <div className="notif-bell-wrap">
                  <div className="notif-bell" onClick={() => { setShowNotifs(p=>!p); setNotifCount(0); }}>
                    🔔
                    {notifCount > 0 && <div className="notif-pip"/>}
                  </div>
                  {showNotifs && (
                    <NotificationsPanel
                      onClose={() => setShowNotifs(false)}
                      navigate={navigate}
                    />
                  )}
                </div>
                {/* Profile avatar + dropdown */}
                <div style={{position:"relative",flexShrink:0}}>
                  <div onClick={() => setShowProfileMenu(p=>!p)} title="My Profile" style={{
                    width:36, height:36, borderRadius:"50%", cursor:"pointer",
                    background:"linear-gradient(135deg,#9d6eff,#00e5ff)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:13, fontWeight:700, color:"#fff",
                    border:`2px solid rgba(157,110,255,${showProfileMenu?".9":".4"})`,
                                        transition:"all .15s", position:"relative", overflow:"hidden",
                  }}>
                    <DefaultAvatar size={36}/>
                    <div style={{position:"absolute",bottom:0,right:0,width:9,height:9,borderRadius:"50%",background:"#00c896",border:"2px solid #050409"}}/>
                  </div>
                  {showProfileMenu && (
                    <div style={{
                      position:"absolute",top:"calc(100% + 8px)",right:0,
                      background:"#0c0e1a",border:"1px solid rgba(255,255,255,.09)",
                      borderRadius:14,overflow:"hidden",zIndex:300,minWidth:160,
                      boxShadow:"0 16px 48px rgba(0,0,0,.7)",
                      animation:"ulCardIn .18s cubic-bezier(.16,1,.3,1)",
                    }}>
                      {[
                        { icon:"profile", label:"My Profile",  action:() => { navigate("profile"); setShowProfileMenu(false); }},
                        { icon:"settings", label:"Settings",    action:() => { navigate("settings"); setShowProfileMenu(false); }},
                        { icon:"safety", label:"Safety Centre",action:() => { navigate("safety"); setShowProfileMenu(false); }},
                      ].map(item => (
                        <div key={item.label} onClick={item.action} style={{
                          display:"flex",alignItems:"center",gap:10,padding:"11px 16px",
                          cursor:"pointer",fontSize:13,fontWeight:600,
                          transition:"background .12s",
                        }}
                          onMouseOver={e=>e.currentTarget.style.background="rgba(255,255,255,.06)"}
                          onMouseOut={e=>e.currentTarget.style.background="transparent"}
                        >
                          <Icon name={item.icon} size={16} color="rgba(167,139,250,0.7)"/>{item.label}
                        </div>
                      ))}
                      <div style={{height:"1px",background:"rgba(255,255,255,.07)",margin:"0 12px"}}/>
                      <div onClick={() => setShowProfileMenu(false)} style={{
                        display:"flex",alignItems:"center",gap:10,padding:"11px 16px",
                        cursor:"pointer",fontSize:13,fontWeight:600,color:"rgba(255,75,75,.7)",
                        transition:"background .12s",
                      }}
                        onMouseOver={e=>e.currentTarget.style.background="rgba(255,0,0,.06)"}
                        onMouseOut={e=>e.currentTarget.style.background="transparent"}
                      >
                        <Icon name="signout" size={16}/>Sign out
                      </div>
                    </div>
                  )}
                </div>
                {/* WayFinder toggle — glows when closed to hint it's there */}
                <div style={{
                    width:36, height:36, borderRadius:10, flexShrink:0,
                    background:"linear-gradient(135deg,#12082a,#0a0416)",
                    border:"1px solid rgba(192,132,252,.3)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    cursor:"pointer", transition:"all .15s",
                    animation: rpCollapsed ? "wfGlow 2.8s ease-in-out infinite" : "none",
                  }}
                  onClick={()=>setRpCollapsed(p=>!p)}
                  title="WayFinder">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <line x1="12" y1="3"  x2="20" y2="8"  stroke="#a78bfa" strokeWidth=".8" opacity=".6"/>
                    <line x1="20" y1="8"  x2="17" y2="17" stroke="#a78bfa" strokeWidth=".8" opacity=".6"/>
                    <line x1="17" y1="17" x2="7"  y2="20" stroke="#a78bfa" strokeWidth=".8" opacity=".6"/>
                    <line x1="7"  y1="20" x2="4"  y2="11" stroke="#a78bfa" strokeWidth=".8" opacity=".6"/>
                    <line x1="4"  y1="11" x2="12" y2="3"  stroke="#a78bfa" strokeWidth=".8" opacity=".6"/>
                    <circle cx="12" cy="3"  r="2"   fill="#c084fc"/>
                    <circle cx="20" cy="8"  r="1.5" fill="#a78bfa"/>
                    <circle cx="17" cy="17" r="1.5" fill="#5bc8ff"/>
                    <circle cx="7"  cy="20" r="1.5" fill="#a78bfa"/>
                    <circle cx="4"  cy="11" r="2"   fill="#c084fc"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* section tab row for sections that have sub-tabs */}
            {SECTION_TABS[section] && (
              <div className="section-tabs">
                {SECTION_TABS[section].map(t => (
                  <div key={t} className={`section-tab${tab===t?" active":""}`} onClick={() => setTab(t)}>{t}</div>
                ))}
              </div>
            )}

            {/* -- SECTION CONTENT -- */}

            {/* Unified feed — media + discussions together */}
            {section === "feed" && tab === "All" && (
              <div className="page-inner">
                {liveCard && (
                  <div className="clip-card" style={{border:`1px solid ${T.red}44`,background:T.redLo}}>
                    <div className="cc-header" style={{padding:"14px 16px"}}>
                      <div className="cc-avatar" style={{background:"linear-gradient(135deg,#9d6eff,#00e5ff)",width:36,height:36,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",padding:0}}><DefaultAvatar size={36}/></div>
                      <div>
                        <div className="cc-username">{GAMERTAG} <div className="live-badge" style={{display:"inline-flex"}}><div className="live-dot"/>LIVE NOW</div></div>
                        <div className="cc-sub">{liveCard.game} · Started just now</div>
                      </div>
                    </div>
                    <div style={{padding:"0 16px 14px",fontSize:14,fontWeight:600}}>{liveCard.title}</div>
                  </div>
                )}
                {[...feedItems].sort((a,b) => (b.pinned?1:0)-(a.pinned?1:0)).map(item => (
                  <FeedCard key={item.id} item={item} onReport={openReport} />
                ))}
              </div>
            )}

            {section === "feed" && tab === "Media" && (
              <div className="page-inner">
                {feedItems.filter(i => i.postType === "media").map(item => (
                  <FeedCard key={item.id} item={item} onReport={openReport} />
                ))}
              </div>
            )}

            {section === "feed" && tab === "Discussions" && (
              <div className="page-inner">
                {feedItems.filter(i => i.postType === "discussion").map(item => (
                  <FeedCard key={item.id} item={item} onReport={openReport} />
                ))}
              </div>
            )}

            {section === "feed" && tab === "Dev Updates" && (
              <div className="page-inner">
                {feedItems.filter(i => i.postType === "dev").map(item => (
                  <FeedCard key={item.id} item={item} onReport={openReport} />
                ))}
              </div>
            )}

            {section === "feed" && tab === "Trending" && (
              <div className="page-inner">
                {[...feedItems].sort((a,b) => (b.likes||0)-(a.likes||0)).map(item => (
                  <FeedCard key={item.id} item={item} onReport={openReport} />
                ))}
              </div>
            )}

            {section === "feed" && tab === "Spaces" && (
              <div className="page-inner">
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
                  <div><div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:17,marginBottom:3}}>My Spaces</div><div style={{fontSize:12,color:T.textDim}}>{COMMUNITIES.filter(c=>joined.has(c.id)).map(c=>c.name).join(", ")||"Spaces you've joined"}</div></div>
                  <button onClick={()=>{setSection("communities");setTab("My Spaces");}} style={{fontSize:12,fontWeight:600,padding:"6px 14px",borderRadius:99,cursor:"pointer",background:T.accentLo,color:T.accent,border:"1px solid "+T.accent+"44"}}>Browse Spaces</button>
                </div>
                {feedItems.filter(i=>i.fromSpace&&joined.has(i.fromSpace)).length===0?(
                  <div style={{textAlign:"center",padding:"72px 0",color:T.textDim}}><div style={{fontSize:44,marginBottom:14,opacity:.3}}>🌌</div><div style={{fontWeight:700,fontSize:16,color:T.text,marginBottom:6}}>Post in a Space to see it here</div><button className="btn btn-primary" onClick={()=>{setSection("communities");setTab("Discover");}}>Discover Spaces</button></div>
                ):feedItems.filter(i=>i.fromSpace&&joined.has(i.fromSpace)).map(item=>(
                  <div key={item.id}>
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><Icon name="spaces" size={11} color={T.textDim}/><span style={{fontSize:11,color:T.textDim,fontWeight:600}}>{item.spaceName}</span><span style={{fontSize:10,color:T.textDim}}>· #{item.channelName}</span></div>
                    <FeedCard item={item} onReport={openReport} onHashtag={(tag)=>{setSearchQuery(tag);setShowSearch(true);}} onDelete={(id)=>setFeedItems(prev=>prev.filter(i=>i.id!==id))} onEdit={(id,cap)=>setFeedItems(prev=>prev.map(i=>i.id===id?{...i,caption:cap,title:cap.slice(0,80)}:i))}/>
                  </div>
                ))}
              </div>
            )}

            {section === "feed" && tab === "Following" && (
              <div className="page-inner">
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
                  <div><div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:17,marginBottom:3}}>Following</div><div style={{fontSize:12,color:T.textDim}}>Posts from {[...following].slice(0,3).join(", ")}{following.size>3?" and "+(following.size-3)+" others":""}</div></div>
                  <button style={{fontSize:12,fontWeight:600,padding:"6px 14px",borderRadius:99,cursor:"pointer",background:T.accentLo,color:T.accent,border:"1px solid "+T.accent+"44"}}>Manage</button>
                </div>
                {feedItems.filter(i=>following.has(i.user||i.author)).map(item=>(<FeedCard key={item.id} item={item} onReport={openReport} onHashtag={(tag)=>{setSearchQuery(tag);setShowSearch(true);}} onDelete={(id)=>setFeedItems(prev=>prev.filter(i=>i.id!==id))} onEdit={(id,cap)=>setFeedItems(prev=>prev.map(i=>i.id===id?{...i,caption:cap,title:cap.slice(0,80)}:i))}/>))}
              </div>
            )}


            {section === "dev" && (
              <div className="page-inner">
                {/* Partnership CTA banner */}
                <div style={{
                  background:"linear-gradient(135deg,rgba(124,58,237,.12),rgba(0,229,255,.06))",
                  border:"1px solid rgba(124,58,237,.25)", borderRadius:18,
                  padding:"22px 26px", marginBottom:24, display:"flex",
                  alignItems:"center", gap:20, flexWrap:"wrap"
                }}>
                  <div style={{flexShrink:0}}><Icon name="spaces" size={36}/></div>
                  <div style={{flex:1,minWidth:200}}>
                    <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:17,letterSpacing:"-.3px",marginBottom:5}}>
                      Are you a game developer?
                    </div>
                    <div style={{fontSize:13,color:T.textDim,lineHeight:1.65}}>
                      Post patch notes, host live Q&As, and connect directly with your player community on Arden. Verified developer accounts get priority placement and direct community analytics.
                    </div>
                  </div>
                  <button style={{
                    padding:"10px 22px", borderRadius:11, border:"none", cursor:"pointer",
                    background:"linear-gradient(135deg,#7c3aed,#a78bfa)", color:"#fff",
                    fontFamily:"'Outfit',sans-serif", fontWeight:700, fontSize:13,
                    whiteSpace:"nowrap", flexShrink:0
                  }}>Apply for Dev Access</button>
                </div>

                {/* Dev update cards */}
                {feedItems.filter(i => i.type === "dev").map(item => (
                  <div key={item.id} className="dev-update-card">
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:13}}>
                      <div className="cc-avatar" style={{background:item.avatarBg,width:40,height:40,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,overflow:"hidden",padding:item.avatar==="DEFAULT_USER"?0:undefined}}>{item.avatar==="DEFAULT_USER"?<DefaultAvatar size={40}/>:item.avatar}</div>
                      <div>
                        <div className="cc-username">{item.user} <span className="verified-dev">✓ DEVELOPER</span> <div className="live-badge" style={{display:"inline-flex"}}><div className="live-dot"/>OFFICIAL</div></div>
                        <div className="cc-sub">{item.tag} · {item.time}</div>
                      </div>
                    </div>
                    <div className="duc-label">Community Update</div>
                    <div className="duc-title">{item.title}</div>
                    <div className="duc-body">{item.body}</div>
                    <div style={{display:"flex",gap:12,marginTop:14,paddingTop:14,borderTop:`1px solid ${T.border}`}}>
                      <span style={{fontSize:12,color:T.textDim,cursor:"pointer",transition:"color .13s"}}
                            onMouseOver={e=>e.target.style.color="#fff"} onMouseOut={e=>e.target.style.color=T.textDim}>
                        <Icon name="check" size={14}/> {(item.likes/1000).toFixed(1)}K
                      </span>
                      <span style={{fontSize:12,color:T.textDim,cursor:"pointer",transition:"color .13s"}}
                            onMouseOver={e=>e.target.style.color="#fff"} onMouseOut={e=>e.target.style.color=T.textDim}>
                        <Icon name="discuss" size={13}/> {item.comments?.toLocaleString()} comments
                      </span>
                      <span style={{fontSize:12,color:T.textDim,cursor:"pointer",transition:"color .13s"}}
                            onMouseOver={e=>e.target.style.color="#fff"} onMouseOut={e=>e.target.style.color=T.textDim}>
                        <Icon name="share" size={14}/> Share
                      </span>
                    </div>
                  </div>
                ))}

                {/* Suggest a game developer */}
                <div style={{
                  marginTop:8, padding:"20px 24px", borderRadius:16,
                  border:`1px solid ${T.border}`, background:T.card,
                  display:"flex", alignItems:"center", gap:16
                }}>
                  <div style={{}}><Icon name="dev" size={28}/></div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>Want to see your favourite developer here?</div>
                    <div style={{fontSize:12,color:T.textDim}}>Vote for studios and publishers you want to see on Arden. The most requested get a direct invite from our partnerships team.</div>
                  </div>
                  <button style={{padding:"8px 18px",borderRadius:10,border:`1px solid ${T.borderHi}`,background:"transparent",color:T.text,fontSize:12,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>
                    Suggest a Dev →
                  </button>
                </div>
              </div>
            )}

            {section === "realm" && <RealmPage onGoLive={() => setModal("golive")} />}

            {section === "ai" && (
              <WayFinderPage msgs={aiMsgs} setMsgs={setAiMsgs} input={aiInput} setInput={setAiInput} loading={aiLoading} onSend={sendAI} navigate={navigate} />
            )}

            {section === "communities" && !activeCommSpace && (
              <div style={{maxWidth:1100,margin:"0 auto"}}>
                {/* search bar */}
                <div className="spaces-search" style={{paddingTop:20}}>
                  <div className="spaces-search-bar">
                    <Icon name="search" size={16} color={T.textDim}/>
                    <input placeholder="Search games and communities..." />
                  </div>
                </div>

                {/* tabs */}
                <div className="section-tabs" style={{padding:"0 28px",marginTop:4}}>
                  {["My Spaces","Games","Discover"].map(t => (
                    <div key={t} className={`section-tab${tab===t?" active":""}`} onClick={() => setTab(t)}>{t}</div>
                  ))}
                </div>

                {/* MY SPACES tab */}
                {tab === "My Spaces" && (
                  <div style={{padding:"20px 28px"}}>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}>
                      {COMMUNITIES.filter(c => joined.has(c.id)).map(c => (
                        <div key={c.id} className="community-card">
                          <div className="community-banner" style={{background:`linear-gradient(135deg,${c.color}22,${c.color}08)`}}>
                            <span style={{fontSize:40,position:"relative",zIndex:1}}>{c.emoji}</span>
                          </div>
                          <div className="community-body">
                            <div className="community-name">{c.name}</div>
                            <div className="community-desc">{c.desc}</div>
                            <div className="community-meta">
                              <div className="community-members"><Icon name="spaces" size={13}/> {c.members}</div>
                              <div style={{display:"flex",gap:6}}>
                                <button className="btn btn-primary btn-sm" style={{fontSize:11,padding:"4px 10px"}} onClick={()=>setActiveCommSpace(c)}>Enter →</button>
                                <button className="join-btn joined" onClick={()=>toggleJoin(c.id)}>✓ Joined</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className="create-community" onClick={()=>setModal("community")}>
                        <div className="create-community-icon">✦</div>
                        <div className="create-community-title">Create a Community</div>
                        <div className="create-community-desc">Build your own space</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* GAMES tab */}
                {tab === "Games" && <GamesHub navigate={navigate} isHaven={isHaven} />}

                {/* DISCOVER tab */}
                {tab === "Discover" && (
                  <div style={{padding:"20px 28px"}}>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:14}}>
                      {COMMUNITIES.filter(c => !joined.has(c.id)).map(c => (
                        <div key={c.id} className="community-card">
                          <div className="community-banner" style={{background:`linear-gradient(135deg,${c.color}22,${c.color}08)`}}>
                            <span style={{fontSize:40,position:"relative",zIndex:1}}>{c.emoji}</span>
                          </div>
                          <div className="community-body">
                            <div className="community-name">{c.name}</div>
                            <div className="community-desc">{c.desc}</div>
                            <div className="community-meta">
                              <div className="community-members"><Icon name="spaces" size={13}/> {c.members}</div>
                              <button className={`join-btn${joined.has(c.id)?" joined":""}`} onClick={()=>toggleJoin(c.id)}>{joined.has(c.id)?"✓ Joined":"+ Join"}</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {section === "communities" && activeCommSpace && (
              <CommunitySpacePage community={activeCommSpace} onBack={() => setActiveCommSpace(null)} onPost={(post)=>setFeedItems(prev=>[post,...prev])} joined={joined}/>
            )}

            {section === "profile" && (
              <ProfilePage onNavigate={navigate} onOpenConnect={() => setModal("connect")} onGoLive={() => setModal("golive")} isLive={isLive} onUnlock={triggerUnlock} onProgress={triggerProgress} feedItems={feedItems} />
            )}

            {section === "shop" && <ShopPage />}

            {section === "lb"     && <LeaderboardsPage />}
            {section === "safety" && <SafetyCentrePage isHaven={isHaven} onReport={() => setShowReport(true)} />}
            {section === "dm"     && <DMPage initialConvId={dmInitConv} initialContext={dmInitCtx} />}
            {section === "parent" && <ParentDashboard childName={childName} parentEmail={parentEmail} navigate={navigate} onHandover={() => { setIsParent(false); setIsHaven(false); }} />}
            {section === "admin"  && isAdmin && <AdminDashboard navigate={navigate} />}
            {section === "settings" && <SettingsPage navigate={navigate} />}

          </div>{/* /arden-main */}

          {/* Search panel */}
          {showSearch && (
            <SearchPanel
              query={searchQuery}
              setQuery={setSearchQuery}
              onClose={() => { setShowSearch(false); setSearchQuery(""); }}
              navigate={navigate}
            />
          )}

          {/* Clip upload modal */}
          {showClipUpload && (
            <ClipUploadModal
              onClose={() => setShowClipUpload(false)}
              onPost={async ({ caption, game, mediaType, tags }) => {
                setShowClipUpload(false);
                const postData = {
                  author: GAMERTAG,
                  avatar_bg: "linear-gradient(135deg,#9d6eff,#00e5ff)",
                  type: mediaType === "clip" ? "video" : "photo",
                  post_type: "media",
                  title: caption || "New clip",
                  body: "",
                  tag: game || "Arden",
                  tag_color: "#9d6eff",
                  flair: "clip",
                  likes: 0, comments: 0, shares: 0,
                  liked: false, pinned: false,
                };
                const { data } = await supabase.from('posts').insert([postData]).select().single();
                if (data) setFeedItems(prev => [data, ...prev]);
              }}
            />
          )}

          {/* -- FLOATING DOCK -- */}
          <div className={`dock-wrap${dockCollapsed?" collapsed":""}`}>
            {/* Arden logo — always visible, click navigates home */}
            <div className="dock-logo" onClick={() => navigate("feed")}>
              <div className="dock-logo-mark" style={{background:"none",width:36,height:36,padding:0}}>
                <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="24" fill="#0d0526"/>
  <line x1="8"  y1="8"  x2="40" y2="40" stroke="#5bc8ff" strokeWidth="0.7" opacity="0.28"/>
  <line x1="40" y1="8"  x2="8"  y2="40" stroke="#a78bfa" strokeWidth="0.7" opacity="0.22"/>
  <line x1="0"  y1="24" x2="48" y2="24" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round"/>
  <line x1="24" y1="0"  x2="24" y2="48" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round"/>
  <circle cx="24" cy="24" r="5.5" fill="#c084fc"/>
  <circle cx="24" cy="24" r="3.2" fill="#fde68a"/>
  <circle cx="24" cy="24" r="1.6" fill="white"/>
</svg>
              </div>
              <div className="dock-logo-text">ARDEN</div>
            </div>

            {/* All nav items — hidden when collapsed */}
            <div className="dock-nav-items" style={{display:"flex",flexDirection:"column",gap:2,width:"100%"}}>
              {[
                { id:"feed", label:"Feed", icon:(
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="4" width="20" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.2" opacity=".9"/>
                    <path d="M9.5 9 L9.5 15 L15.5 12 Z" fill="#fde68a" opacity=".85"/>
                    <circle cx="22" cy="4" r="1.8" fill="#c084fc"/>
                    <circle cx="2" cy="18" r="1.2" fill="#a78bfa" opacity=".6"/>
                  </svg>
                )},
                { id:"dm", label:"Messages", icon:(
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.2" opacity=".85"/>
                    <path d="M2 7 L12 14 L22 7" stroke="currentColor" strokeWidth="1.2" opacity=".85"/>
                    <circle cx="20" cy="5" r="2.5" fill="#050409"/>
                    <circle cx="20" cy="5" r="1.8" fill="#00e5ff"/>
                  </svg>
                )},
                { id:"realm", label:"Realm", pip:"#ff4d6a", icon:(
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="20" r="1.5" fill="#ff4d6a" opacity=".9"/>
                    <line x1="12" y1="18.5" x2="12" y2="15" stroke="#ff4d6a" strokeWidth="1.2" opacity=".7"/>
                    <path d="M8.5 14 Q12 10.5 15.5 14" stroke="#ff7a3c" strokeWidth="1.1" fill="none" opacity=".7" strokeLinecap="round"/>
                    <path d="M5.5 11.5 Q12 5.5 18.5 11.5" stroke="#ff4d6a" strokeWidth="1.1" fill="none" opacity=".5" strokeLinecap="round"/>
                    <path d="M3 9 Q12 1.5 21 9" stroke="#c084fc" strokeWidth="1" fill="none" opacity=".3" strokeLinecap="round"/>
                    <circle cx="12" cy="3" r="1.3" fill="#c084fc" opacity=".5"/>
                  </svg>
                )},
                { id:"communities", label:"Spaces", icon:(
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <line x1="12" y1="5"  x2="5"  y2="17" stroke="currentColor" strokeWidth="1" opacity=".5"/>
                    <line x1="12" y1="5"  x2="19" y2="17" stroke="currentColor" strokeWidth="1" opacity=".5"/>
                    <line x1="5"  y1="17" x2="19" y2="17" stroke="#5bc8ff" strokeWidth="1" opacity=".4"/>
                    <line x1="5"  y1="17" x2="15" y2="9"  stroke="currentColor" strokeWidth=".7" opacity=".2"/>
                    <line x1="19" y1="17" x2="9"  y2="9"  stroke="currentColor" strokeWidth=".7" opacity=".2"/>
                    <circle cx="12" cy="5"  r="2.5" fill="#c084fc"/>
                    <circle cx="5"  cy="17" r="2"   fill="#a78bfa"/>
                    <circle cx="19" cy="17" r="2"   fill="#5bc8ff"/>
                    <circle cx="12" cy="13" r="1.2" fill="#fde68a" opacity=".7"/>
                  </svg>
                )},
                { id:"lb", label:"Ranks", icon:(
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="1.5" y="13" width="6"   height="8"  rx="1.2" stroke="currentColor" strokeWidth="1.1" opacity=".6"/>
                    <rect x="9"   y="9"  width="6"   height="12" rx="1.2" stroke="#fde68a"     strokeWidth="1.2" opacity=".9"/>
                    <rect x="16.5" y="15" width="6"  height="6"  rx="1.2" stroke="currentColor" strokeWidth="1.1" opacity=".6"/>
                    <circle cx="12" cy="7" r="2.2" fill="#fde68a" opacity=".9"/>
                    <circle cx="12" cy="7" r="1.1" fill="white"/>
                  </svg>
                )},
                { id:"shop", label:"Shop", pip:"#ffcc00", icon:(
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M7 10 L12 3 L17 10 Z" stroke="#fde68a" strokeWidth="1.2" opacity=".8" strokeLinejoin="round"/>
                    <path d="M5 11 L7 10 L17 10 L19 11 L12 21 Z" stroke="#fde68a" strokeWidth="1.2" opacity=".8" strokeLinejoin="round"/>
                    <line x1="5" y1="11" x2="19" y2="11" stroke="#fde68a" strokeWidth="1.2" opacity=".8"/>
                    <line x1="12" y1="3"  x2="5"  y2="11" stroke="#c084fc" strokeWidth=".8" opacity=".4"/>
                    <line x1="12" y1="3"  x2="19" y2="11" stroke="#c084fc" strokeWidth=".8" opacity=".4"/>
                    <line x1="12" y1="21" x2="5"  y2="11" stroke="#5bc8ff" strokeWidth=".7" opacity=".3"/>
                    <line x1="12" y1="21" x2="19" y2="11" stroke="#5bc8ff" strokeWidth=".7" opacity=".3"/>
                    <circle cx="12" cy="3" r="1.5" fill="#fde68a"/>
                  </svg>
                )},
                { id:"safety", label:"Safety", icon:(
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2 L21 6 L21 12 Q21 18 12 22 Q3 18 3 12 L3 6 Z" stroke="#00c896" strokeWidth="1.2" opacity=".8" fill="none" strokeLinejoin="round"/>
                    <path d="M8.5 12 L11 15 L15.5 9" stroke="#00e5d4" strokeWidth="1.4" opacity=".85" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="2" r="1.5" fill="#00c896" opacity=".8"/>
                  </svg>
                )},
              ].map(n => (
                <div key={n.id} className={`dock-item${section===n.id?" active":""}`} onClick={() => navigate(n.id)}
                  style={{color: section===n.id ? "#c084fc" : "rgba(167,139,250,0.5)"}}>
                  {n.pip && <div className="dock-pip" style={{background:n.pip}}/>}
                  <div className="dock-icon">{n.icon}</div>
                  <div className="dock-label">{n.label}</div>
                </div>
              ))}

              {/* Parent dashboard — Shield accounts only */}
              {isHaven && isParent && (
                <div className="dock-parent-btn" onClick={() => navigate("parent")}>
                  <div className="dock-parent-pip"/>
                  <div className="dock-parent-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <circle cx="9"  cy="7"  r="3"   stroke="#00c896" strokeWidth="1.2" opacity=".9"/>
                      <circle cx="17" cy="8"  r="2.2" stroke="#00c896" strokeWidth="1.1" opacity=".6"/>
                      <path d="M3 20 Q3 15 9 15 Q15 15 15 20" stroke="#00c896" strokeWidth="1.2" opacity=".9" fill="none" strokeLinecap="round"/>
                      <path d="M15 16 Q16 14 19 14 Q22 14 22 17" stroke="#00c896" strokeWidth="1" opacity=".55" fill="none" strokeLinecap="round"/>
                      <circle cx="9"  cy="7"  r="1.2" fill="#00c896" opacity=".5"/>
                    </svg>
                  </div>
                  <div className="dock-parent-label">Dashboard</div>
                </div>
              )}

              <div className="dock-sep"/>

              {/* WayFinder */}
              <div className={`dock-item${section==="ai"?" active":""}`} onClick={() => navigate("ai")} title="WayFinder">
                <div className="dock-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{display:"block"}}>
                    <line x1="12" y1="3"  x2="20" y2="8"  stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
                    <line x1="20" y1="8"  x2="17" y2="17" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
                    <line x1="17" y1="17" x2="7"  y2="20" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
                    <line x1="7"  y1="20" x2="4"  y2="11" stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
                    <line x1="4"  y1="11" x2="12" y2="3"  stroke="#a78bfa" strokeWidth=".9" opacity=".7"/>
                    <circle cx="12" cy="3"  r="2.2" fill="#c084fc"/>
                    <circle cx="20" cy="8"  r="1.7" fill="#a78bfa"/>
                    <circle cx="17" cy="17" r="1.7" fill="#5bc8ff"/>
                    <circle cx="7"  cy="20" r="1.7" fill="#a78bfa"/>
                    <circle cx="4"  cy="11" r="2.2" fill="#c084fc"/>
                  </svg>
                </div>
                <div className="dock-label" style={section==="ai"?{color:"#c084fc"}:{}}>Guide</div>
              </div>
            </div>

            {/* Collapse toggle — always visible at bottom */}
            <div className="dock-collapse-btn" onClick={() => setDockCollapsed(p=>!p)} title={dockCollapsed?"Expand dock":"Collapse dock"}>
              ‹
            </div>
          </div>

          {/* -- WAYFINDER DRAWER -- */}
          <div className={`rp-drawer-overlay${!rpCollapsed?" open":""}`}>
            <div className="rp-drawer-backdrop" onClick={() => setRpCollapsed(true)}/>
            <div className="rp-drawer">
              <div style={{padding:"16px 16px 12px",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
                <span style={{fontWeight:700,fontSize:14,color:"#c084fc"}}><Icon name="wayfinder" size={16}/> WayFinder</span>
                <div style={{cursor:"pointer",color:T.textDim,fontSize:18,lineHeight:1}} onClick={() => setRpCollapsed(true)}>✕</div>
              </div>
              <div className="gg-widget" style={{border:"none",borderRadius:0,flex:1}}>
                <div className="gg-widget-head">
                  <div className="gg-widget-orb"><Icon name="wayfinder" size={18}/></div>
                  <div style={{flex:1}}>
                    <div className="gg-widget-name">The WayFinder</div>
                    <div className="gg-widget-status">Reading the paths...</div>
                  </div>
                  <div className="live-badge" style={{background:"#7c3aed18",borderColor:"#7c3aed55",color:"#c084fc"}}>
                    <div className="live-dot" style={{background:"#c084fc"}}/>AWAKE
                  </div>
                </div>
                <div className="gg-widget-msgs" style={{maxHeight:"none",flex:1}}>
                  {aiMsgs.slice(-4).map((m,i) => (
                    <div key={i} className={`gg-widget-bub ${m.role}`}>
                      {m.text.length > 120 ? m.text.slice(0,120)+"..." : m.text}
                    </div>
                  ))}
                  {aiLoading && <div className="gg-widget-bub bot" style={{color:"#7c3aed",letterSpacing:3}}>⬡ ⬡ ⬡</div>}
                  <div ref={aiEndRef}/>
                </div>
                <div className="gg-widget-input-row">
                  <input className="gg-widget-input" placeholder="Seek your path..." value={aiInput} onChange={e => setAiInput(e.target.value)} onKeyDown={e => e.key==="Enter" && sendAI()}/>
                  <button className="gg-widget-send" onClick={sendAI}>↑</button>
                </div>
              </div>
              <div style={{padding:"12px 16px",borderTop:`1px solid ${T.border}`,flexShrink:0}}>
                <button className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={() => { navigate("ai"); setRpCollapsed(true); }}>
                  Open full WayFinder →
                </button>
              </div>

              {/* Trending */}
              <div style={{padding:"14px 16px",borderTop:`1px solid ${T.border}`}}>
                <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:T.textDim,marginBottom:10}}>Trending on Arden</div>
                {TRENDING.map((t,i) => (
                  <div key={i} className="trend-row">
                    <div className="trend-num">0{i+1}</div>
                    <div><div className="trend-name">{t.name}</div><div className="trend-count">{t.count}</div></div>
                    <div className="trend-arrow">↗</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {authDone && ageCleared && showWelcome && (
            <WelcomeScreen onDone={() => {
              setShowWelcome(false);
              if (isNewUser) setShowTour(true); // show tour after welcome for new signups
            }} />
          )}
          {authDone && ageCleared && !showWelcome && showTour && (
            <WayFinderTour onDone={() => { setShowTour(false); if (isNewUser) setShowOnboard(true); }} />
          )}
          {showOnboard && (
            <OnboardingGameSelect onComplete={(games) => {
              setShowOnboard(false);
              // In production: store followed games. Here they're already seeded.
            }} />
          )}
        </div>{/* /app */}
    </>
  );
}  // ── SUPABASE: Load feed ──────────────────────────────────────────────────
  useEffect(() => {
    async function loadFeed() {
      setFeedLoading(true);
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (data) setFeedItems(data);
      setFeedLoading(false);
    }
    loadFeed();

    // Realtime subscription
    const channel = supabase
      .channel('feed')
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'posts' },
        (payload) => setFeedItems(prev => [payload.new, ...prev])
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);
