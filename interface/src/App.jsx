import { useState, useEffect, useRef } from "react";
import { ethers } from "ethers";

const CONTRAT_ADRESSE = "0x5813234955eD265645Ffdd129B238fF8d4185590";

const ABI = [
  "function prime() view returns (uint)",
  "function getSolde() view returns (uint)",
  "function getAssures() view returns (address[])",
  "function souscrire() payable",
  "function declarerSinistre()",
  "function sinistreDeclenche() view returns (bool)",
  "function admin() view returns (address)",
  "function estAssure(address) view returns (bool)",
];

const TEST_USERS = [
  { nom: "User 1", cle: "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d" },
  { nom: "User 2", cle: "0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a" },
  { nom: "User 3", cle: "0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6" },
];

const COLORS = {
  bg: "#0a0a0f",
  surface: "#12121a",
  surfaceHover: "#1a1a28",
  border: "#2a2a40",
  borderGlow: "#7c3aed",
  violet: "#7c3aed",
  violetLight: "#a78bfa",
  violetDark: "#4c1d95",
  accent: "#06b6d4",
  accentGlow: "#0891b2",
  green: "#10b981",
  red: "#ef4444",
  gold: "#f59e0b",
  text: "#e2e8f0",
  textMuted: "#64748b",
  textDim: "#334155",
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: ${COLORS.bg};
    --surface: ${COLORS.surface};
    --border: ${COLORS.border};
    --violet: ${COLORS.violet};
    --violet-light: ${COLORS.violetLight};
    --accent: ${COLORS.accent};
    --text: ${COLORS.text};
    --text-muted: ${COLORS.textMuted};
    --green: ${COLORS.green};
    --red: ${COLORS.red};
    --gold: ${COLORS.gold};
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Syne', sans-serif;
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* Noise texture overlay */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
    opacity: 0.4;
  }

  /* Ambient glow */
  .ambient-glow {
    position: fixed;
    top: -30%;
    left: 50%;
    transform: translateX(-50%);
    width: 800px;
    height: 600px;
    background: radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  .ambient-glow-2 {
    position: fixed;
    bottom: -20%;
    right: -10%;
    width: 500px;
    height: 500px;
    background: radial-gradient(ellipse, rgba(6,182,212,0.07) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  /* Grid pattern background */
  .grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(124,58,237,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(124,58,237,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
    z-index: 0;
  }

  .content { position: relative; z-index: 1; }

  /* Header */
  .header {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(10, 10, 15, 0.85);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid ${COLORS.border};
    padding: 0 2rem;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .logo-icon {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, #7c3aed, #06b6d4);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    box-shadow: 0 0 20px rgba(124,58,237,0.4);
  }

  .logo-text { font-size: 18px; font-weight: 800; letter-spacing: -0.5px; }
  .logo-sub { font-size: 11px; color: var(--text-muted); font-family: 'DM Mono', monospace; letter-spacing: 1px; }

  /* Buttons */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 600;
    font-family: 'Syne', sans-serif;
    cursor: pointer;
    border: none;
    transition: all 0.2s ease;
    letter-spacing: 0.3px;
  }

  .btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .btn-primary {
    background: linear-gradient(135deg, #7c3aed, #5b21b6);
    color: white;
    box-shadow: 0 4px 20px rgba(124,58,237,0.35);
  }
  .btn-primary:hover:not(:disabled) {
    background: linear-gradient(135deg, #8b5cf6, #7c3aed);
    box-shadow: 0 4px 30px rgba(124,58,237,0.55);
    transform: translateY(-1px);
  }

  .btn-accent {
    background: linear-gradient(135deg, #06b6d4, #0284c7);
    color: white;
    box-shadow: 0 4px 20px rgba(6,182,212,0.3);
  }
  .btn-accent:hover:not(:disabled) {
    box-shadow: 0 4px 30px rgba(6,182,212,0.5);
    transform: translateY(-1px);
  }

  .btn-danger {
    background: linear-gradient(135deg, #ef4444, #b91c1c);
    color: white;
    box-shadow: 0 4px 20px rgba(239,68,68,0.3);
  }
  .btn-danger:hover:not(:disabled) {
    box-shadow: 0 4px 30px rgba(239,68,68,0.5);
    transform: translateY(-1px);
  }

  .btn-green {
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
    box-shadow: 0 4px 20px rgba(16,185,129,0.3);
  }
  .btn-green:hover:not(:disabled) {
    box-shadow: 0 4px 30px rgba(16,185,129,0.5);
    transform: translateY(-1px);
  }

  .btn-ghost {
    background: rgba(255,255,255,0.05);
    color: var(--text);
    border: 1px solid ${COLORS.border};
  }
  .btn-ghost:hover:not(:disabled) {
    background: rgba(255,255,255,0.08);
    border-color: var(--violet);
  }

  .btn-full { width: 100%; justify-content: center; }

  /* Cards */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }

  .card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(124,58,237,0.5), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .card:hover::before { opacity: 1; }
  .card:hover { border-color: rgba(124,58,237,0.3); }

  .card-glow { box-shadow: 0 0 40px rgba(124,58,237,0.08); }

  /* Stat card */
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 20px;
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
  }

  .stat-card::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 100%; height: 2px;
    border-radius: 0 0 14px 14px;
  }

  .stat-card.violet::after { background: linear-gradient(90deg, #7c3aed, #a78bfa); }
  .stat-card.cyan::after { background: linear-gradient(90deg, #06b6d4, #67e8f9); }
  .stat-card.green::after { background: linear-gradient(90deg, #10b981, #6ee7b7); }
  .stat-card.red::after { background: linear-gradient(90deg, #ef4444, #fca5a5); }

  .stat-icon {
    width: 42px; height: 42px;
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    margin-bottom: 14px;
  }

  .stat-icon.violet { background: rgba(124,58,237,0.15); }
  .stat-icon.cyan { background: rgba(6,182,212,0.15); }
  .stat-icon.green { background: rgba(16,185,129,0.15); }
  .stat-icon.red { background: rgba(239,68,68,0.15); }

  .stat-value { font-size: 26px; font-weight: 800; letter-spacing: -1px; margin-bottom: 4px; }
  .stat-label { font-size: 12px; color: var(--text-muted); font-family: 'DM Mono', monospace; letter-spacing: 0.5px; text-transform: uppercase; }

  /* Tabs */
  .tabs {
    display: flex;
    gap: 4px;
    background: rgba(255,255,255,0.03);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 4px;
  }

  .tab {
    flex: 1;
    padding: 10px 20px;
    border-radius: 9px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: all 0.2s ease;
    color: var(--text-muted);
    background: transparent;
    font-family: 'Syne', sans-serif;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }

  .tab.active {
    background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(124,58,237,0.1));
    color: var(--violet-light);
    border: 1px solid rgba(124,58,237,0.3);
    box-shadow: 0 0 20px rgba(124,58,237,0.1);
  }

  .tab:hover:not(.active) { color: var(--text); background: rgba(255,255,255,0.04); }

  /* Badge */
  .badge {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 4px 10px; border-radius: 6px;
    font-size: 11px; font-weight: 600;
    font-family: 'DM Mono', monospace;
    letter-spacing: 0.5px;
  }

  .badge-violet { background: rgba(124,58,237,0.15); color: #a78bfa; border: 1px solid rgba(124,58,237,0.3); }
  .badge-green { background: rgba(16,185,129,0.15); color: #6ee7b7; border: 1px solid rgba(16,185,129,0.3); }
  .badge-red { background: rgba(239,68,68,0.15); color: #fca5a5; border: 1px solid rgba(239,68,68,0.3); }
  .badge-cyan { background: rgba(6,182,212,0.15); color: #67e8f9; border: 1px solid rgba(6,182,212,0.3); }
  .badge-gold { background: rgba(245,158,11,0.15); color: #fcd34d; border: 1px solid rgba(245,158,11,0.3); }

  /* Address display */
  .address {
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    color: var(--text-muted);
    background: rgba(255,255,255,0.04);
    padding: 6px 10px;
    border-radius: 6px;
    border: 1px solid var(--border);
  }

  /* Table */
  .data-table { width: 100%; border-collapse: collapse; }
  .data-table th {
    text-align: left;
    padding: 10px 16px;
    font-size: 11px;
    font-family: 'DM Mono', monospace;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--text-muted);
    border-bottom: 1px solid var(--border);
  }
  .data-table td {
    padding: 14px 16px;
    font-size: 13px;
    border-bottom: 1px solid rgba(255,255,255,0.03);
    transition: background 0.2s;
  }
  .data-table tr:hover td { background: rgba(124,58,237,0.04); }
  .data-table tr:last-child td { border-bottom: none; }

  /* Toast notification */
  .toast {
    position: fixed;
    top: 80px; right: 24px;
    z-index: 999;
    padding: 14px 20px;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 600;
    display: flex; align-items: center; gap: 10px;
    backdrop-filter: blur(20px);
    border: 1px solid;
    animation: slideIn 0.3s ease, fadeOut 0.3s ease 4.7s forwards;
    max-width: 380px;
  }

  .toast-success { background: rgba(16,185,129,0.15); border-color: rgba(16,185,129,0.4); color: #6ee7b7; }
  .toast-error { background: rgba(239,68,68,0.15); border-color: rgba(239,68,68,0.4); color: #fca5a5; }
  .toast-info { background: rgba(6,182,212,0.15); border-color: rgba(6,182,212,0.4); color: #67e8f9; }

  @keyframes slideIn {
    from { transform: translateX(120%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; pointer-events: none; }
  }

  /* Pulse dot */
  .pulse-dot {
    width: 8px; height: 8px; border-radius: 50%;
    display: inline-block;
    position: relative;
  }
  .pulse-dot::after {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    animation: pulse 2s infinite;
  }
  .pulse-dot.green { background: #10b981; }
  .pulse-dot.green::after { background: rgba(16,185,129,0.4); }
  .pulse-dot.red { background: #ef4444; }
  .pulse-dot.red::after { background: rgba(239,68,68,0.4); }

  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 0.8; }
    50% { transform: scale(1.8); opacity: 0; }
  }

  /* User card */
  .user-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
    transition: all 0.3s ease;
  }
  .user-card:hover { border-color: rgba(124,58,237,0.3); }

  .user-card-header {
    padding: 20px 24px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    background: rgba(124,58,237,0.04);
  }

  .user-avatar {
    width: 44px; height: 44px; border-radius: 12px;
    background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3));
    border: 1px solid rgba(124,58,237,0.3);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; font-weight: 800; color: #a78bfa;
    font-family: 'DM Mono', monospace;
  }

  .user-card-body { padding: 20px 24px; }

  .balance-display {
    display: flex; align-items: baseline; gap: 6px;
    margin: 16px 0;
  }
  .balance-value { font-size: 32px; font-weight: 800; letter-spacing: -1px; }
  .balance-unit { font-size: 14px; color: var(--text-muted); font-family: 'DM Mono', monospace; }

  .balance-change {
    font-size: 12px; font-family: 'DM Mono', monospace;
    padding: 3px 8px; border-radius: 5px;
  }
  .balance-change.positive { background: rgba(16,185,129,0.15); color: #6ee7b7; }
  .balance-change.negative { background: rgba(239,68,68,0.15); color: #fca5a5; }

  /* Divider */
  .divider { height: 1px; background: var(--border); margin: 16px 0; }

  /* Progress bar */
  .progress-bar {
    height: 4px; background: rgba(255,255,255,0.05);
    border-radius: 2px; overflow: hidden;
    margin: 8px 0;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #7c3aed, #06b6d4);
    border-radius: 2px;
    transition: width 0.6s ease;
  }

  /* Welcome page */
  .welcome-page {
    min-height: calc(100vh - 64px);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    text-align: center; padding: 40px;
    position: relative;
  }

  .welcome-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(124,58,237,0.1);
    border: 1px solid rgba(124,58,237,0.3);
    padding: 8px 16px; border-radius: 50px;
    font-size: 12px; font-family: 'DM Mono', monospace;
    color: #a78bfa; letter-spacing: 1px;
    margin-bottom: 32px;
    animation: fadeUp 0.6s ease;
  }

  .welcome-title {
    font-size: clamp(40px, 6vw, 72px);
    font-weight: 800; letter-spacing: -2px;
    line-height: 1;
    margin-bottom: 20px;
    background: linear-gradient(135deg, #e2e8f0 0%, #a78bfa 50%, #67e8f9 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: fadeUp 0.6s ease 0.1s both;
  }

  .welcome-sub {
    font-size: 16px; color: var(--text-muted);
    max-width: 480px; line-height: 1.6;
    margin-bottom: 48px;
    animation: fadeUp 0.6s ease 0.2s both;
  }

  .welcome-features {
    display: flex; gap: 16px; flex-wrap: wrap; justify-content: center;
    margin-bottom: 48px;
    animation: fadeUp 0.6s ease 0.3s both;
  }

  .feature-chip {
    display: flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,0.04);
    border: 1px solid var(--border);
    padding: 10px 16px; border-radius: 10px;
    font-size: 13px; color: var(--text-muted);
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Loading spinner */
  .spinner {
    width: 14px; height: 14px;
    border: 2px solid rgba(255,255,255,0.2);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    display: inline-block;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Section header */
  .section-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 20px;
  }

  .section-title {
    font-size: 16px; font-weight: 700; letter-spacing: -0.3px;
    display: flex; align-items: center; gap: 10px;
  }

  .section-title-icon {
    width: 32px; height: 32px; border-radius: 8px;
    background: rgba(124,58,237,0.15);
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
  }

  /* Connected account pill */
  .account-pill {
    display: flex; align-items: center; gap: 10px;
    background: rgba(255,255,255,0.04);
    border: 1px solid var(--border);
    padding: 8px 14px; border-radius: 50px;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .account-pill:hover { border-color: rgba(124,58,237,0.4); }

  /* Admin panel warning */
  .danger-zone {
    border: 1px solid rgba(239,68,68,0.2);
    border-radius: 14px;
    padding: 20px 24px;
    background: rgba(239,68,68,0.04);
    position: relative;
    overflow: hidden;
  }
  .danger-zone::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(239,68,68,0.6), transparent);
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: rgba(124,58,237,0.3); border-radius: 3px; }

  /* Responsive */
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
  @media (max-width: 1024px) { .grid-4 { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 768px) {
    .grid-4, .grid-3, .grid-2 { grid-template-columns: 1fr; }
    .welcome-title { font-size: 40px; }
  }

  .main-layout { display: grid; grid-template-columns: 1fr; gap: 20px; }
  @media (min-width: 1200px) { .main-layout-wide { grid-template-columns: 2fr 1fr; } }
`;

export default function App() {
  const [vue, setVue] = useState("admin");
  const [adminSigner, setAdminSigner] = useState(null);
  const [provider, setProvider] = useState(null);
  const [prime, setPrime] = useState(null);
  const [solde, setSolde] = useState(null);
  const [assures, setAssures] = useState([]);
  const [sinistre, setSinistre] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState("");
  const [toast, setToast] = useState(null);
  const [connecte, setConnecte] = useState(false);
  const [adminAdresse, setAdminAdresse] = useState("");
  const [users, setUsers] = useState([
    { nom: "User 1", adresse: "", soldeAvant: null, soldeApres: null, assure: false },
    { nom: "User 2", adresse: "", soldeAvant: null, soldeApres: null, assure: false },
    { nom: "User 3", adresse: "", soldeAvant: null, soldeApres: null, assure: false },
  ]);

  const showToast = (msg, type = "info") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 5000);
  };

  const connecter = async () => {
    try {
      if (!window.ethereum) { showToast("MetaMask non detecte !", "error"); return; }
      setLoadingAction("connect");
      setLoading(true);
      const prov = new ethers.BrowserProvider(window.ethereum);
      const signer = await prov.getSigner();
      const adresse = await signer.getAddress();
      setAdminAdresse(adresse);
      setAdminSigner(signer);
      setProvider(prov);

      const c = new ethers.Contract(CONTRAT_ADRESSE, ABI, signer);
      const [p, s, a, sin] = await Promise.all([c.prime(), c.getSolde(), c.getAssures(), c.sinistreDeclenche()]);
      setPrime(ethers.formatEther(p));
      setSolde(ethers.formatEther(s));
      setAssures(a);
      setSinistre(sin);

      const newUsers = await Promise.all(TEST_USERS.map(async (u, i) => {
        const wallet = new ethers.Wallet(u.cle, prov);
        const [soldeWei, estAssure] = await Promise.all([prov.getBalance(wallet.address), c.estAssure(wallet.address)]);
        return { nom: u.nom, adresse: wallet.address, soldeAvant: ethers.formatEther(soldeWei), soldeApres: null, assure: estAssure };
      }));
      setUsers(newUsers);
      setConnecte(true);
      showToast("Connexion reussie !", "success");
    } catch (err) {
      showToast("Erreur de connexion", "error");
    } finally {
      setLoading(false);
      setLoadingAction("");
    }
  };

  const rafraichir = async () => {
    if (!provider || !adminSigner) return;
    const c = new ethers.Contract(CONTRAT_ADRESSE, ABI, adminSigner);
    const [s, a, sin] = await Promise.all([c.getSolde(), c.getAssures(), c.sinistreDeclenche()]);
    setSolde(ethers.formatEther(s));
    setAssures(a);
    setSinistre(sin);
    const newUsers = await Promise.all(TEST_USERS.map(async (u, i) => {
      const wallet = new ethers.Wallet(u.cle, provider);
      const [soldeWei, estAssure] = await Promise.all([provider.getBalance(wallet.address), c.estAssure(wallet.address)]);
      return { ...users[i], adresse: wallet.address, soldeAvant: ethers.formatEther(soldeWei), assure: estAssure };
    }));
    setUsers(newUsers);
    showToast("Donnees mises a jour", "success");
  };

  const financerUser = async (index) => {
    try {
      setLoadingAction(`fund-${index}`);
      setLoading(true);
      const wallet = new ethers.Wallet(TEST_USERS[index].cle, provider);
      const tx = await adminSigner.sendTransaction({ to: wallet.address, value: ethers.parseEther("0.002") });
      showToast(`Financement de ${users[index].nom} en cours...`, "info");
      await tx.wait();
      const soldeWei = await provider.getBalance(wallet.address);
      const newUsers = [...users];
      newUsers[index].soldeAvant = ethers.formatEther(soldeWei);
      setUsers(newUsers);
      showToast(`${users[index].nom} finance avec 0.002 ETH !`, "success");
    } catch (err) {
      showToast("Erreur de financement", "error");
    } finally {
      setLoading(false);
      setLoadingAction("");
    }
  };

  const souscrireUser = async (index) => {
    try {
      setLoadingAction(`sub-${index}`);
      setLoading(true);
      const wallet = new ethers.Wallet(TEST_USERS[index].cle, provider);
      const c = new ethers.Contract(CONTRAT_ADRESSE, ABI, wallet);
      const primeWei = await c.prime();
      const tx = await c.souscrire({ value: primeWei });
      showToast("Souscription en cours...", "info");
      await tx.wait();
      const soldeWei = await provider.getBalance(wallet.address);
      const newUsers = [...users];
      newUsers[index].soldeAvant = ethers.formatEther(soldeWei);
      newUsers[index].assure = true;
      setUsers(newUsers);
      const c2 = new ethers.Contract(CONTRAT_ADRESSE, ABI, adminSigner);
      const [s, a] = await Promise.all([c2.getSolde(), c2.getAssures()]);
      setSolde(ethers.formatEther(s));
      setAssures(a);
      showToast(`${users[index].nom} est maintenant assure !`, "success");
    } catch (err) {
      showToast("Erreur : " + (err.reason || err.message), "error");
    } finally {
      setLoading(false);
      setLoadingAction("");
    }
  };

  const declarerSinistre = async () => {
    try {
      setLoadingAction("sinistre");
      setLoading(true);
      const c = new ethers.Contract(CONTRAT_ADRESSE, ABI, adminSigner);
      const tx = await c.declarerSinistre();
      showToast("Declaration du sinistre en cours...", "info");
      await tx.wait();
      setSinistre(true);
      const s = await c.getSolde();
      setSolde(ethers.formatEther(s));
      const newUsers = await Promise.all(TEST_USERS.map(async (u, i) => {
        const wallet = new ethers.Wallet(u.cle, provider);
        const soldeWei = await provider.getBalance(wallet.address);
        return { ...users[i], soldeApres: ethers.formatEther(soldeWei) };
      }));
      setUsers(newUsers);
      showToast("Sinistre declare ! Tous les assures ont ete rembourses.", "success");
    } catch (err) {
      showToast("Erreur : " + (err.reason || err.message), "error");
    } finally {
      setLoading(false);
      setLoadingAction("");
    }
  };

  const isLoading = (action) => loading && loadingAction === action;

  const totalAssures = assures.length;
  const totalFonds = solde ? parseFloat(solde).toFixed(4) : "0.0000";
  const progress = totalAssures > 0 ? Math.min((totalAssures / 5) * 100, 100) : 0;

  return (
    <>
      <style>{styles}</style>
      <div className="grid-bg" />
      <div className="ambient-glow" />
      <div className="ambient-glow-2" />

      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.type === "success" ? "✓" : toast.type === "error" ? "✕" : "⟳"}</span>
          {toast.msg}
        </div>
      )}

      <div className="content">
        {/* Header */}
        <header className="header">
          <div className="logo">
            <div className="logo-icon">🛡</div>
            <div>
              <div className="logo-text">AssuranceChain</div>
              <div className="logo-sub">ETHEREUM · SEPOLIA</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {connecte && (
              <>
                <div className="address">{CONTRAT_ADRESSE.slice(0, 10)}...{CONTRAT_ADRESSE.slice(-6)}</div>
                <button className="btn btn-ghost" onClick={rafraichir} style={{ padding: "8px 14px" }}>
                  ↻ Sync
                </button>
              </>
            )}
            {!connecte ? (
              <button className="btn btn-primary" onClick={connecter} disabled={isLoading("connect")}>
                {isLoading("connect") ? <span className="spinner" /> : "🦊"}
                Connecter MetaMask
              </button>
            ) : (
              <div className="account-pill">
                <span className="pulse-dot green" />
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px" }}>
                  {adminAdresse.slice(0, 6)}...{adminAdresse.slice(-4)}
                </span>
                <span className="badge badge-gold" style={{ padding: "2px 7px", fontSize: "10px" }}>ADMIN</span>
              </div>
            )}
          </div>
        </header>

        {!connecte ? (
          /* === WELCOME PAGE === */
          <div className="welcome-page">
            <div className="welcome-badge">
              <span className="pulse-dot green" />
              SEPOLIA TESTNET · LIVE
            </div>
            <h1 className="welcome-title">AssuranceChain</h1>
            <p className="welcome-sub">
              Plateforme d'assurance decentralisee sur Ethereum. Transparente, automatique, sans intermediaire.
            </p>
            <div className="welcome-features">
              {["🔒 Smart Contract Audite", "⚡ Paiement Instantane", "🌐 100% Decentralise", "👁 Transparent & Verifiable"].map(f => (
                <div className="feature-chip" key={f}>{f}</div>
              ))}
            </div>
            <button className="btn btn-primary" onClick={connecter} disabled={isLoading("connect")}
              style={{ padding: "16px 40px", fontSize: "16px", borderRadius: "14px" }}>
              {isLoading("connect") ? <span className="spinner" /> : "🦊"}
              Connecter MetaMask
            </button>
            <div style={{ marginTop: "20px", fontFamily: "'DM Mono', monospace", fontSize: "11px", color: COLORS.textMuted }}>
              Contrat : {CONTRAT_ADRESSE.slice(0, 16)}...{CONTRAT_ADRESSE.slice(-8)}
            </div>
          </div>
        ) : (
          /* === DASHBOARD === */
          <div style={{ padding: "28px 32px", maxWidth: "1400px", margin: "0 auto" }}>

            {/* Stats Row */}
            <div className="grid-4" style={{ marginBottom: "24px" }}>
              <div className="stat-card violet">
                <div className="stat-icon violet">💰</div>
                <div className="stat-value" style={{ color: "#a78bfa" }}>{prime} ETH</div>
                <div className="stat-label">Prime d'Assurance</div>
              </div>
              <div className="stat-card cyan">
                <div className="stat-icon cyan">🏦</div>
                <div className="stat-value" style={{ color: "#67e8f9" }}>{totalFonds}</div>
                <div className="stat-label">Solde du Contrat (ETH)</div>
                <div className="progress-bar" style={{ marginTop: "10px" }}>
                  <div className="progress-fill" style={{ width: `${Math.min(parseFloat(totalFonds) * 1000, 100)}%` }} />
                </div>
              </div>
              <div className="stat-card green">
                <div className="stat-icon green">👥</div>
                <div className="stat-value" style={{ color: "#6ee7b7" }}>{totalAssures}</div>
                <div className="stat-label">Assures Actifs</div>
                <div className="progress-bar" style={{ marginTop: "10px" }}>
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
              <div className={`stat-card ${sinistre ? "red" : "green"}`}>
                <div className={`stat-icon ${sinistre ? "red" : "green"}`}>{sinistre ? "🚨" : "✅"}</div>
                <div className="stat-value" style={{ color: sinistre ? "#fca5a5" : "#6ee7b7", fontSize: "20px" }}>
                  {sinistre ? "SINISTRE" : "OPERATIONNEL"}
                </div>
                <div className="stat-label">Statut du Systeme</div>
              </div>
            </div>

            {/* Tabs */}
            <div className="tabs" style={{ marginBottom: "24px", maxWidth: "400px" }}>
              <button className={`tab ${vue === "admin" ? "active" : ""}`} onClick={() => setVue("admin")}>
                👮 Admin
              </button>
              <button className={`tab ${vue === "users" ? "active" : ""}`} onClick={() => setVue("users")}>
                👥 Utilisateurs
              </button>
            </div>

            {/* === VUE ADMIN === */}
            {vue === "admin" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "20px" }}>

                {/* Assures Table */}
                <div className="card card-glow">
                  <div className="section-header">
                    <div className="section-title">
                      <div className="section-title-icon">📋</div>
                      Liste des Assures
                      <span className="badge badge-violet">{totalAssures}</span>
                    </div>
                    <span className={`badge ${sinistre ? "badge-red" : "badge-green"}`}>
                      <span className={`pulse-dot ${sinistre ? "red" : "green"}`} style={{ width: "6px", height: "6px" }} />
                      {sinistre ? "Sinistre Declenche" : "Contrat Actif"}
                    </span>
                  </div>

                  {assures.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "60px 20px", color: COLORS.textMuted }}>
                      <div style={{ fontSize: "40px", marginBottom: "12px" }}>🔍</div>
                      <div style={{ fontSize: "14px" }}>Aucun assure pour le moment</div>
                      <div style={{ fontSize: "12px", fontFamily: "'DM Mono', monospace", marginTop: "6px" }}>
                        Les souscriptions apparaitront ici
                      </div>
                    </div>
                  ) : (
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Adresse</th>
                          <th>Prime</th>
                          <th>Statut</th>
                        </tr>
                      </thead>
                      <tbody>
                        {assures.map((addr, i) => (
                          <tr key={i}>
                            <td>
                              <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "rgba(124,58,237,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "700", color: "#a78bfa" }}>
                                {i + 1}
                              </div>
                            </td>
                            <td>
                              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: COLORS.textMuted }}>
                                {addr.slice(0, 14)}...{addr.slice(-10)}
                              </div>
                            </td>
                            <td>
                              <span className="badge badge-cyan">{prime} ETH</span>
                            </td>
                            <td>
                              {sinistre
                                ? <span className="badge badge-green">✓ Rembourse</span>
                                : <span className="badge badge-violet">🛡 Assure</span>
                              }
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                {/* Right Panel */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

                  {/* Contract Info */}
                  <div className="card">
                    <div className="section-title" style={{ marginBottom: "16px" }}>
                      <div className="section-title-icon">⛓</div>
                      Contrat Blockchain
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {[
                        { label: "Reseau", value: "Ethereum Sepolia" },
                        { label: "Adresse", value: `${CONTRAT_ADRESSE.slice(0, 10)}...${CONTRAT_ADRESSE.slice(-6)}` },
                        { label: "Prime", value: `${prime} ETH` },
                        { label: "Total Fonds", value: `${totalFonds} ETH` },
                      ].map(({ label, value }) => (
                        <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: "12px", color: COLORS.textMuted, fontFamily: "'DM Mono', monospace" }}>{label}</span>
                          <span style={{ fontSize: "12px", color: COLORS.text, fontWeight: "600" }}>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="danger-zone">
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                      <span style={{ fontSize: "16px" }}>🚨</span>
                      <span style={{ fontSize: "14px", fontWeight: "700", color: "#fca5a5" }}>Zone Admin</span>
                    </div>
                    <p style={{ fontSize: "12px", color: COLORS.textMuted, lineHeight: "1.6", marginBottom: "16px" }}>
                      Declarer un sinistre remboursera automatiquement tous les {totalAssures} assures. Cette action est irreversible.
                    </p>
                    <button
                      className="btn btn-danger btn-full"
                      onClick={declarerSinistre}
                      disabled={loading || sinistre || totalAssures === 0}
                    >
                      {isLoading("sinistre") ? <><span className="spinner" /> En cours...</> : sinistre ? "✕ Deja Declenche" : "🚨 Declarer Sinistre"}
                    </button>
                    {totalAssures === 0 && !sinistre && (
                      <p style={{ fontSize: "11px", color: COLORS.textMuted, textAlign: "center", marginTop: "8px", fontFamily: "'DM Mono', monospace" }}>
                        Aucun assure enregistre
                      </p>
                    )}
                  </div>

                </div>
              </div>
            )}

            {/* === VUE UTILISATEURS === */}
            {vue === "users" && (
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                  <div style={{ fontSize: "13px", color: COLORS.textMuted }}>
                    💡 Financez chaque utilisateur depuis le compte admin, puis laissez-les souscrire a l'assurance.
                  </div>
                </div>
                <div className="grid-3">
                  {users.map((user, index) => (
                    <div className="user-card" key={index}>
                      <div className="user-card-header">
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <div className="user-avatar">U{index + 1}</div>
                          <div>
                            <div style={{ fontWeight: "700", fontSize: "15px" }}>{user.nom}</div>
                            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: COLORS.textMuted }}>
                              {user.adresse ? `${user.adresse.slice(0, 10)}...${user.adresse.slice(-6)}` : "..."}
                            </div>
                          </div>
                        </div>
                        <span className={`badge ${user.assure ? "badge-green" : "badge-red"}`}>
                          {user.assure ? "🛡 Assure" : "✕ Non assure"}
                        </span>
                      </div>

                      <div className="user-card-body">
                        {/* Balance */}
                        <div style={{ marginBottom: "16px" }}>
                          <div style={{ fontSize: "11px", color: COLORS.textMuted, fontFamily: "'DM Mono', monospace", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "1px" }}>Solde Actuel</div>
                          <div className="balance-display">
                            <span className="balance-value" style={{ color: "#a78bfa" }}>
                              {user.soldeAvant ? parseFloat(user.soldeAvant).toFixed(6) : "0.000000"}
                            </span>
                            <span className="balance-unit">ETH</span>
                          </div>
                        </div>

                        {/* After sinistre */}
                        {user.soldeApres && (
                          <div style={{ marginBottom: "16px", padding: "12px", background: "rgba(16,185,129,0.08)", borderRadius: "10px", border: "1px solid rgba(16,185,129,0.2)" }}>
                            <div style={{ fontSize: "11px", color: "#6ee7b7", fontFamily: "'DM Mono', monospace", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "1px" }}>Apres Remboursement</div>
                            <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                              <span style={{ fontSize: "22px", fontWeight: "800", color: "#6ee7b7" }}>
                                {parseFloat(user.soldeApres).toFixed(4)}
                              </span>
                              <span style={{ fontSize: "12px", color: "#6ee7b7", fontFamily: "'DM Mono', monospace" }}>ETH</span>
                              <span className="balance-change positive">
                                +{(parseFloat(user.soldeApres) - parseFloat(user.soldeAvant)).toFixed(4)} ETH
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="divider" />

                        {/* Actions */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                          <button
                            className="btn btn-accent btn-full"
                            onClick={() => financerUser(index)}
                            disabled={loading || parseFloat(user.soldeAvant) > 0.002}
                          >
                            {isLoading(`fund-${index}`) ? <><span className="spinner" /> En cours...</> : parseFloat(user.soldeAvant) > 0.002 ? "✓ Deja finance" : "💸 Financer (0.002 ETH)"}
                          </button>
                          <button
                            className="btn btn-green btn-full"
                            onClick={() => souscrireUser(index)}
                            disabled={loading || user.assure || sinistre || parseFloat(user.soldeAvant) < parseFloat(prime)}
                          >
                            {isLoading(`sub-${index}`) ? <><span className="spinner" /> En cours...</>
                              : user.assure ? "✓ Deja assure"
                              : sinistre ? "✕ Sinistre clos"
                              : parseFloat(user.soldeAvant) < parseFloat(prime) ? "Financez d'abord"
                              : `📝 Souscrire (${prime} ETH)`}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </>
  );
}