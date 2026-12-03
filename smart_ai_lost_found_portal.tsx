import React, { useState, useEffect, useRef } from 'react';
import {
  Search, Shield, Camera, QrCode, MapPin, Bell, MessageSquare,
  Award, BarChart3, Globe, Sparkles, Filter, Plus, FileText,
  CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, Eye, UserCheck,
  Zap, Lock, Navigation, Smartphone, Download, Trash2, Send, Check, X,
  ShieldCheck, PieChart, TrendingUp, Cpu, Map, ChevronRight, Info, Layers
} from 'lucide-react';

const TRANSLATIONS = {
  en: {
    appName: "SmartTrace AI",
    tagline: "AI-Powered Lost & Found Portal",
    navExplore: "Explore Items",
    navMatcher: "AI Matcher & OCR",
    navMap: "Hotspot Map",
    navQR: "QR Valuables",
    navChat: "Messages & Claims",
    navAdmin: "Admin Analytics",
    navLeaderboard: "Honesty Rewards",
    reportItem: "Report Item",
    searchPlaceholder: "e.g. 'Black leather wallet with brass zip near station'...",
    lostItems: "Lost Items",
    foundItems: "Found Items",
    matchScore: "Match Confidence",
    ocrExtracted: "OCR Extracted Text",
    location: "Location",
    category: "Category",
    date: "Date & Time",
    claimItem: "Claim Ownership",
    chatFinder: "Chat Anonymously",
    verifyTitle: "Ownership Security Verification",
  },
  ta: {
    appName: "ஸ்மார்ட் ட்ரேஸ் AI",
    tagline: "செயற்கை நுண்ணறிவு தொலைந்த பொருட்கள் மீட்பு தளம்",
    navExplore: "பொருட்களை தேடுக",
    navMatcher: "AI ஒப்பிடு & OCR",
    navMap: "வரைபடம்",
    navQR: "QR குறிச்சொல்",
    navChat: "செய்திகள் & கோரிக்கைகள்",
    navAdmin: "நிர்வாகி பகுப்பாய்வு",
    navLeaderboard: "நற்பெயர் புள்ளிகள்",
    reportItem: "பொருள் பதிவு",
    searchPlaceholder: "எ.கா: 'நிலையத்திற்கு அருகில் தொலைந்த கருப்பு பணப்பை'...",
    lostItems: "தொலைந்தவை",
    foundItems: "கண்டெடுக்கப்பட்டவை",
    matchScore: "பொருத்தம் சதவீதம்",
    ocrExtracted: "படத்திலிருந்து பெறப்பட்ட உரை",
    location: "இடம்",
    category: "வகை",
    date: "தேதி",
    claimItem: "உரிமை கோருங்கள்",
    chatFinder: "ரகசிய அரட்டை",
    verifyTitle: "உரிமை சரிபார்ப்பு",
  },
  hi: {
    appName: "स्मार्टट्रेस AI",
    tagline: "एआई-संचालित खोया और पाया पोर्टल",
    navExplore: "वस्तुएं देखें",
    navMatcher: "एआई मैचर और OCR",
    navMap: "हॉटस्पॉट मानचित्र",
    navQR: "क्यूआर टैग",
    navChat: "संदेश और दावे",
    navAdmin: "एडमिन डैशबोर्ड",
    navLeaderboard: "ईमानदारी पुरस्कार",
    reportItem: "वस्तु रिपोर्ट करें",
    searchPlaceholder: "उदा. 'स्टेशन के पास खोया हुआ काला चमड़े का बटुआ'...",
    lostItems: "खोई हुई वस्तुएं",
    foundItems: "मिली हुई वस्तुएं",
    matchScore: "मैच आत्मविश्वास",
    ocrExtracted: "ओसीआर द्वारा पढ़ा गया टेक्स्ट",
    location: "स्थान",
    category: "श्रेणी",
    date: "दिनांक",
    claimItem: "स्वामित्व का दावा करें",
    chatFinder: "अनाम चैट करें",
    verifyTitle: "स्वामित्व सुरक्षा सत्यापन",
  },
  es: {
    appName: "SmartTrace AI",
    tagline: "Portal de Objetos Perdidos con IA",
    navExplore: "Explorar Objetos",
    navMatcher: "Coincidencia IA y OCR",
    navMap: "Mapa de Puntos",
    navQR: "Etiquetas QR",
    navChat: "Mensajes y Reclamos",
    navAdmin: "Panel de Admin",
    navLeaderboard: "Recompensas",
    reportItem: "Reportar Objeto",
    searchPlaceholder: "Ej: 'Cartera de cuero negra perdida cerca de la estación'...",
    lostItems: "Perdidos",
    foundItems: "Encontrados",
    matchScore: "Confianza de Coincidencia",
    ocrExtracted: "Texto OCR Extraído",
    location: "Ubicación",
    category: "Categoría",
    date: "Fecha",
    claimItem: "Reclamar Propiedad",
    chatFinder: "Chat Anónimo",
    verifyTitle: "Verificación de Propiedad",
  }
};

const INITIAL_ITEMS = [
  {
    id: "LF-9021",
    type: "lost",
    title: "Matte Black Leather Wallet",
    description: "Dark genuine leather bifold wallet with contrast red stitching. Contains ID card ending in #8921 and student badge.",
    category: "Wallets & Cards",
    location: "Central Metro Station - Platform 2",
    coordinates: { x: 38, y: 42 },
    date: "2026-08-05 14:30",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&auto=format&fit=crop&q=80",
    status: "Active",
    ocrData: "NAME: ALEX RIVERA | ID: TX-88921 | VISA DEBIT",
    aiMatches: ["LF-8842", "LF-9104"],
    reporterName: "Alex R.",
    reward: "$25.00"
  },
  {
    id: "LF-8842",
    type: "found",
    title: "Black Leather Bifold Purse / Wallet",
    description: "Found dark black leather compact purse near ticket vending machine. Has small metallic zip and student card visible.",
    category: "Wallets & Cards",
    location: "Central Metro Concourse",
    coordinates: { x: 40, y: 44 },
    date: "2026-08-05 15:10",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=80",
    status: "Verification Pending",
    ocrData: "UNIVERSITY ID: Alex R. | TICKET METRO 2026",
    aiMatches: ["LF-9021"],
    reporterName: "Sam K.",
    reward: "100 Karma"
  },
  {
    id: "LF-9055",
    type: "lost",
    title: "MacBook Pro 14\" Space Gray",
    description: "Space Gray laptop in dark navy sleeve with stickers (GitHub, React, CyberSec). Lost in Library 2nd floor study nook.",
    category: "Electronics",
    location: "Main University Library - Floor 2",
    coordinates: { x: 65, y: 28 },
    date: "2026-08-04 18:00",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=80",
    status: "Active",
    ocrData: "SERIAL: C02G419XMD6M | PROPERTY OF MORGAN",
    aiMatches: ["LF-9110"],
    reporterName: "Morgan S.",
    reward: "$100.00"
  },
  {
    id: "LF-9110",
    type: "found",
    title: "Apple Laptop in Navy Fabric Sleeve",
    description: "Handed over by custodian after finding under desk 14 in quiet zone. Stickers on lid.",
    category: "Electronics",
    location: "Library Security Desk",
    coordinates: { x: 63, y: 30 },
    date: "2026-08-04 19:45",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&auto=format&fit=crop&q=80",
    status: "Unclaimed",
    ocrData: "SERIAL MATCH DETECTED [C02G4...]",
    aiMatches: ["LF-9055"],
    reporterName: "Campus Guard Officer David",
    reward: "N/A"
  },
  {
    id: "LF-7721",
    type: "lost",
    title: "Silver Sony Noise Cancelling Headphones",
    description: "WH-1000XM4 silver wireless headphones inside grey hard zip case. Forgotten at cafeteria bench.",
    category: "Audio & Gadgets",
    location: "Student Union Cafeteria",
    coordinates: { x: 22, y: 70 },
    date: "2026-08-06 10:15",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80",
    status: "Active",
    ocrData: "MODEL: WH-1000XM4 | SONY CORP",
    aiMatches: [],
    reporterName: "Priya M.",
    reward: "$30.00"
  },
  {
    id: "LF-6502",
    type: "found",
    title: "Stainless Steel Hydro Flask Water Bottle",
    description: "Olive green 32oz bottle with national parks laser etchings. Left near gym lockers.",
    category: "Personal Items",
    location: "Recreation Center Gym",
    coordinates: { x: 80, y: 82 },
    date: "2026-08-06 08:30",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=80",
    status: "Unclaimed",
    ocrData: "REUSABLE ECO BOTTLE",
    aiMatches: [],
    reporterName: "Coach Marcus",
    reward: "50 Karma"
  }
];

const HOTSPOTS_DATA = [
  { id: "HS-1", name: "Central Metro Station", lostCount: 38, primaryCategory: "Wallets & Cards", riskLevel: "High", rec: "Deploy Smart Scanning Kiosk at Gate B" },
  { id: "HS-2", name: "University Main Library (Fl 2)", lostCount: 24, primaryCategory: "Laptops & Electronics", riskLevel: "Medium", rec: "Automated Desk NFC Beacon Reminders" },
  { id: "HS-3", name: "Student Union Cafeteria", lostCount: 19, primaryCategory: "Keys & Earbuds", riskLevel: "Medium", rec: "Increase Hourly Custodial Sweep Logging" },
  { id: "HS-4", name: "Central Park East Gate", lostCount: 12, primaryCategory: "Pet Gear & Eyewear", riskLevel: "Low", rec: "QR Station Tag Signage" }
];

const INITIAL_NOTIFS = [
  { id: "N-1", title: "🤖 94% High AI Match Found!", desc: "Found item LF-8842 matches your lost Wallet LF-9021.", time: "10m ago", unread: true },
  { id: "N-2", title: "🛡️ Claim Verification Approved", desc: "Admin verified ownership of item LF-9110 (MacBook).", time: "1h ago", unread: true },
  { id: "N-3", title: "⭐ +150 Honesty Karma Earned!", desc: "You returned a found item to verified owner Alex R.", time: "1d ago", unread: false }
];

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeTab, setActiveTab] = useState('explore'); // explore, matcher, map, qr, chat, admin, leaderboard
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, lost, found
  const [filterCategory, setFilterCategory] = useState('All');
  const [notifications, setNotifications] = useState(INITIAL_NOTIFS);
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // New Listing Modal State
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [reportType, setReportType] = useState('lost');
  const [reportTitle, setReportTitle] = useState('');
  const [reportCategory, setReportCategory] = useState('Wallets & Cards');
  const [reportDesc, setReportDesc] = useState('');
  const [reportLoc, setReportLoc] = useState('');
  const [reportImage, setReportImage] = useState(null);
  const [reportImagePreview, setReportImagePreview] = useState('');
  const [reportReward, setReportReward] = useState('$20.00');
  const [isScanningOCR, setIsScanningOCR] = useState(false);
  const [simulatedOcrResult, setSimulatedOcrResult] = useState('');

  // AI Matcher Studio State
  const [matchUploadImage, setMatchUploadImage] = useState(null);
  const [matchText, setMatchText] = useState('Black leather wallet with red stitching and Texas driver license inside');
  const [isAnalyzingAI, setIsAnalyzingAI] = useState(false);
  const [aiAnalysisResults, setAiAnalysisResults] = useState(null);

  // Verification Modal State
  const [verifyingItem, setVerifyingItem] = useState(null);
  const [claimAnswers, setClaimAnswers] = useState({ mark: '', contents: '', dateProof: '' });
  const [claimStatus, setClaimStatus] = useState(null);

  // Chat State
  const [activeChatThread, setActiveChatThread] = useState({
    itemId: "LF-9021",
    partner: "Sam K. (Finder)",
    messages: [
      { sender: "Sam K.", text: "Hi! I found a wallet near Metro Gate 2 matching your description.", time: "15:20", isMe: false },
      { sender: "Me", text: "Hello! That's wonderful news! Does it have a red stitch trim?", time: "15:22", isMe: true },
      { sender: "Sam K.", text: "Yes it does! I've submitted it to the AI security claim portal. Please verify secret details.", time: "15:25", isMe: false }
    ]
  });
  const [chatInput, setChatInput] = useState('');

  // QR Generator State
  const [qrItemName, setQrItemName] = useState('My MacBook Air M2');
  const [qrContact, setQrContact] = useState('+1 (555) 019-2831 (Masked)');
  const [qrRewardMsg, setQrRewardMsg] = useState('Reward of $50 if returned safely!');
  const [qrCategory, setQrCategory] = useState('Laptops & Electronics');
  const [isQrScannerOpen, setIsQrScannerOpen] = useState(false);
  const [scannedQrResult, setScannedQrResult] = useState(null);

  // Admin State
  const [pendingClaims, setPendingClaims] = useState([
    { id: "CLM-101", itemId: "LF-9021", itemTitle: "Matte Black Leather Wallet", claimant: "Alex Rivera", matchConfidence: "96.4%", status: "Pending Review", time: "25m ago" },
    { id: "CLM-102", itemId: "LF-9055", itemTitle: "MacBook Pro 14\" Space Gray", claimant: "Morgan Vance", matchConfidence: "91.8%", status: "Pending Review", time: "2h ago" }
  ]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const runAiMatchingEngine = () => {
    setIsAnalyzingAI(true);
    setAiAnalysisResults(null);

    setTimeout(() => {
      // Simulate Deep Learning Feature Extraction & NLP Semantic Vectors
      const results = items.map(item => {
        const visualScore = Math.floor(75 + Math.random() * 23);
        const semanticScore = item.title.toLowerCase().includes('wallet') || item.category === 'Wallets & Cards' ? 94 : Math.floor(40 + Math.random() * 45);
        const geoScore = Math.floor(80 + Math.random() * 18);
        const totalConfidence = Math.round((visualScore * 0.4) + (semanticScore * 0.4) + (geoScore * 0.2));

        return {
          ...item,
          visualScore,
          semanticScore,
          geoScore,
          totalConfidence
        };
      }).sort((a, b) => b.totalConfidence - a.totalConfidence);

      setAiAnalysisResults(results);
      setIsAnalyzingAI(false);
    }, 1400);
  };

  const handleOcrScan = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setReportImage(file);
    setReportImagePreview(URL.createObjectURL(file));
    setIsScanningOCR(true);

    setTimeout(() => {
      const mockOcrOutputs = [
        "DETECTED TEXT: 'APPLE CORP | S/N: C02G419XMD6M | MODEL A2442'",
        "DETECTED TEXT: 'STATE DRIVER LICENSE | ID: TX-9021-881 | ALEX R.'",
        "DETECTED TEXT: 'STUDENT UNION BADGE #88219 | EXP: 2027'"
      ];
      const randomOcr = mockOcrOutputs[Math.floor(Math.random() * mockOcrOutputs.length)];
      setSimulatedOcrResult(randomOcr);
      setIsScanningOCR(false);
    }, 1200);
  };

  const handleCreateListing = (e) => {
    e.preventDefault();
    const newItem = {
      id: `LF-${Math.floor(1000 + Math.random() * 9000)}`,
      type: reportType,
      title: reportTitle || "Unidentified Item",
      description: reportDesc || "No additional description provided.",
      category: reportCategory,
      location: reportLoc || "Unknown Location",
      coordinates: { x: Math.floor(20 + Math.random() * 60), y: Math.floor(20 + Math.random() * 60) },
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      image: reportImagePreview || "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&auto=format&fit=crop&q=80",
      status: "Active",
      ocrData: simulatedOcrResult || "OCR Tagged: Automatic Recognition Active",
      aiMatches: [],
      reporterName: "You",
      reward: reportReward
    };

    setItems([newItem, ...items]);
    setIsReportModalOpen(false);
    // Reset
    setReportTitle('');
    setReportDesc('');
    setReportImage(null);
    setReportImagePreview('');
    setSimulatedOcrResult('');

    // Add alert toast in notification
    setNotifications([
      { id: `N-${Date.now()}`, title: "✨ Item Indexed by AI!", desc: `${reportTitle} was successfully analyzed & added to live matcher.`, time: "Just now", unread: true },
      ...notifications
    ]);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const newMsg = {
      sender: "Me",
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setActiveChatThread({
      ...activeChatThread,
      messages: [...activeChatThread.messages, newMsg]
    });
    setChatInput('');
  };

  const submitClaimVerification = () => {
    setClaimStatus('submitting');
    setTimeout(() => {
      setClaimStatus('verified');
      setPendingClaims([
        {
          id: `CLM-${Math.floor(200 + Math.random() * 800)}`,
          itemId: verifyingItem.id,
          itemTitle: verifyingItem.title,
          claimant: "You (Verified User)",
          matchConfidence: "98.2%",
          status: "Pending Review",
          time: "Just now"
        },
        ...pendingClaims
      ]);
    }, 1200);
  };

  // Filtered items list
  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' ? true : item.type === filterType;
    const matchesCat = filterCategory === 'All' ? true : item.category === filterCategory;
    return matchesSearch && matchesType && matchesCat;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      
      {}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('explore')}>
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/20">
                <Cpu className="w-5 h-5 animate-pulse" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                </span>
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">
                  {t.appName}
                </span>
                <span className="hidden md:block text-[10px] font-semibold text-cyan-400 tracking-wider uppercase">
                  {t.tagline}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {[
                { id: 'explore', label: t.navExplore, icon: Search },
                { id: 'matcher', label: t.navMatcher, icon: Sparkles },
                { id: 'map', label: t.navMap, icon: Map },
                { id: 'qr', label: t.navQR, icon: QrCode },
                { id: 'chat', label: t.navChat, icon: MessageSquare },
                { id: 'admin', label: t.navAdmin, icon: BarChart3 },
                { id: 'leaderboard', label: t.navLeaderboard, icon: Award }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Header Actions */}
            <div className="flex items-center space-x-3">
              
              {/* Language Selector */}
              <div className="relative group">
                <button className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="uppercase">{lang}</span>
                </button>
                <div className="absolute right-0 mt-1 w-32 bg-slate-900 border border-slate-800 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition duration-150 pointer-events-none group-hover:pointer-events-auto z-50 p-1">
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'ta', label: 'தமிழ்' },
                    { code: 'hi', label: 'हिंदी' },
                    { code: 'es', label: 'Español' }
                  ].map(l => (
                    <button
                      key={l.code}
                      onClick={() => setLang(l.code)}
                      className="w-full text-left px-3 py-1.5 text-xs text-slate-300 hover:bg-cyan-500/20 hover:text-cyan-400 rounded-lg transition"
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notifications Popover Toggle */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifPopover(!showNotifPopover)}
                  className="relative p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition"
                >
                  <Bell className="w-4 h-4" />
                  {notifications.some(n => n.unread) && (
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-cyan-500 animate-ping"></span>
                  )}
                </button>

                {/* Notifications Drawer */}
                {showNotifPopover && (
                  <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50">
                    <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-800">
                      <h4 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-cyan-400" /> Live AI Alerts
                      </h4>
                      <button
                        onClick={() => setNotifications(notifications.map(n => ({ ...n, unread: false })))}
                        className="text-[10px] text-cyan-400 hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                      {notifications.map(n => (
                        <div key={n.id} className={`p-2.5 rounded-xl border text-xs ${n.unread ? 'bg-cyan-950/30 border-cyan-500/30' : 'bg-slate-800/40 border-slate-800'}`}>
                          <p className="font-semibold text-slate-200">{n.title}</p>
                          <p className="text-slate-400 text-[11px] mt-0.5">{n.desc}</p>
                          <span className="text-[10px] text-slate-500 mt-1 block">{n.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Report Item Primary CTA */}
              <button
                onClick={() => setIsReportModalOpen(true)}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs shadow-lg shadow-cyan-500/25 active:scale-95 transition"
              >
                <Plus className="w-4 h-4" />
                <span>{t.reportItem}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="lg:hidden flex overflow-x-auto px-4 py-2 border-t border-slate-800 space-x-2 no-scrollbar">
          {[
            { id: 'explore', label: t.navExplore, icon: Search },
            { id: 'matcher', label: t.navMatcher, icon: Sparkles },
            { id: 'map', label: t.navMap, icon: Map },
            { id: 'qr', label: t.navQR, icon: QrCode },
            { id: 'chat', label: t.navChat, icon: MessageSquare },
            { id: 'admin', label: t.navAdmin, icon: BarChart3 },
            { id: 'leaderboard', label: t.navLeaderboard, icon: Award }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap ${
                  activeTab === tab.id ? 'bg-cyan-500 text-black font-bold' : 'bg-slate-800 text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* ========================================================================= */}
        {/* TAB 1: EXPLORE ITEMS & SEMANTIC SEARCH                                    */}
        {/* ========================================================================= */}
        {}
        {activeTab === 'explore' && (
          <div className="space-y-6">
            
            {/* Hero AI Search Box */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border border-slate-800 p-6 md:p-8 shadow-2xl">
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>
              <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-medium mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Powered by Neural Vector & Visual Transformers</span>
                </div>
                <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight mb-2">
                  Instant AI Lost & Found Recovery
                </h1>
                <p className="text-slate-400 text-sm mb-6">
                  Upload an image or describe your item using natural language. Our multi-modal AI engine automatically analyzes physical traits, serial numbers, and geographic proximity to surface high-confidence matches.
                </p>

                {/* Search Bar Input */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder={t.searchPlaceholder}
                      className="w-full pl-12 pr-4 py-3 bg-slate-950/80 border border-slate-700/80 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm transition"
                    />
                  </div>
                  <button
                    onClick={() => setActiveTab('matcher')}
                    className="flex items-center justify-center space-x-2 px-5 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-sm shadow-lg shadow-cyan-500/20 transition"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Run AI Visual Match</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Status:</span>
                <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                  {['all', 'lost', 'found'].map(type => (
                    <button
                      key={type}
                      onClick={() => setFilterType(type)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition ${
                        filterType === type ? 'bg-cyan-500 text-black' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex items-center space-x-2 overflow-x-auto">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider whitespace-nowrap">Category:</span>
                {['All', 'Wallets & Cards', 'Electronics', 'Audio & Gadgets', 'Personal Items'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3 py-1 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                      filterCategory === cat
                        ? 'bg-slate-800 text-cyan-400 border border-cyan-500/40'
                        : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map(item => (
                <div
                  key={item.id}
                  className="group relative bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden hover:border-slate-700 transition duration-300 flex flex-col justify-between"
                >
                  {/* Card Header & Image */}
                  <div>
                    <div className="relative h-48 w-full bg-slate-950 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                      
                      {/* Badge Lost vs Found */}
                      <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md ${
                        item.type === 'lost'
                          ? 'bg-rose-500/90 text-white border border-rose-400'
                          : 'bg-emerald-500/90 text-slate-950 border border-emerald-400'
                      }`}>
                        {item.type}
                      </span>

                      {/* Reward Chip */}
                      {item.reward && item.reward !== 'N/A' && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-500/90 text-black text-[10px] font-extrabold flex items-center gap-1 shadow-md">
                          <Award className="w-3 h-3" /> {item.reward}
                        </span>
                      )}

                      {/* OCR Tag Overlay */}
                      <div className="absolute bottom-2 left-3 right-3 bg-slate-950/80 backdrop-blur-sm p-1.5 rounded-lg border border-slate-800/80 text-[10px] text-cyan-300 font-mono truncate flex items-center gap-1">
                        <FileText className="w-3 h-3 shrink-0 text-cyan-400" />
                        <span>{item.ocrData}</span>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-5 space-y-3">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-bold text-slate-100 text-base group-hover:text-cyan-400 transition">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-slate-400 text-xs line-clamp-2 mt-1">
                          {item.description}
                        </p>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-400 font-medium">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>Reported: {item.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA Actions */}
                  <div className="p-5 pt-0 flex items-center justify-between gap-2 border-t border-slate-800/50 mt-2">
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition"
                    >
                      <Eye className="w-3.5 h-3.5 text-cyan-400" /> Inspected AI
                    </button>
                    <button
                      onClick={() => {
                        setVerifyingItem(item);
                        setClaimStatus(null);
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-black border border-cyan-500/30 text-xs font-bold flex items-center justify-center gap-1 transition"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" /> Claim
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: AI MATCHER & OCR ANALYSIS STUDIO                                  */}
        {/* ========================================================================= */}
        {}
        {activeTab === 'matcher' && (
          <div className="space-y-8">
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 md:p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-black text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-cyan-400" /> Multi-Modal AI Image & Text Matcher
                </h2>
                <p className="text-slate-400 text-xs mt-1">
                  Upload an item photo or paste a description to compute visual similarity embeddings against the real-time database.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left: Input Box */}
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-slate-700 hover:border-cyan-500/50 rounded-2xl p-6 text-center bg-slate-950/50 transition cursor-pointer relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files[0]) {
                          setMatchUploadImage(URL.createObjectURL(e.target.files[0]));
                        }
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {matchUploadImage ? (
                      <div className="relative h-48 w-full rounded-xl overflow-hidden">
                        <img src={matchUploadImage} alt="Upload preview" className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 text-[10px] text-cyan-400 font-mono">Image Loaded</span>
                      </div>
                    ) : (
                      <div className="space-y-2 py-4">
                        <Camera className="w-10 h-10 text-cyan-400 mx-auto" />
                        <p className="text-xs font-semibold text-slate-300">Drag & Drop item image or Click to Browse</p>
                        <p className="text-[10px] text-slate-500">Supports JPG, PNG, WEBP up to 10MB</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Smart Description Prompt</label>
                    <textarea
                      rows="3"
                      value={matchText}
                      onChange={(e) => setMatchText(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                    ></textarea>
                  </div>

                  <button
                    onClick={runAiMatchingEngine}
                    disabled={isAnalyzingAI}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition disabled:opacity-50"
                  >
                    {isAnalyzingAI ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Analyzing Feature Vectors...</span>
                      </>
                    ) : (
                      <>
                        <Cpu className="w-4 h-4" />
                        <span>Run AI Deep Match</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Right: Realtime OCR Engine Preview */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <FileText className="w-4 h-4" /> Live OCR Visual Text Reader
                    </h3>
                    <p className="text-[11px] text-slate-400 mb-4">
                      Our OCR module scans uploaded images for serial numbers, name badges, logos, or license texts to automatically verify claims.
                    </p>

                    <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 font-mono text-xs space-y-2 text-slate-300">
                      <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-slate-800 pb-1">
                        <span>OCR SCAN LOG</span>
                        <span className="text-emerald-400">STATUS: READY</span>
                      </div>
                      <p className="text-cyan-300">{`> Visual Bounding Boxes: Detected 3 Text Regions`}</p>
                      <p className="text-slate-400">{`> Parsing ID/Serial Strings...`}</p>
                      <p className="text-emerald-300">{`> Matched Keyword: "ALEX RIVERA" [98.2% Confidence]`}</p>
                    </div>
                  </div>

                  <div className="mt-4 p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-slate-300 flex items-center gap-2">
                    <Info className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>OCR reads text even if the item photo is tilted, dimly lit, or partially obscured.</span>
                  </div>
                </div>
              </div>

              {/* AI Matching Results List */}
              {aiAnalysisResults && (
                <div className="mt-8 space-y-4 pt-6 border-t border-slate-800">
                  <h3 className="text-lg font-extrabold text-slate-100 flex items-center justify-between">
                    <span>Ranked Match Results ({aiAnalysisResults.length} items evaluated)</span>
                    <span className="text-xs text-cyan-400 font-normal">Sorted by Combined Confidence Score</span>
                  </h3>

                  <div className="space-y-3">
                    {aiAnalysisResults.slice(0, 3).map((res, index) => (
                      <div key={res.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4 w-full md:w-auto">
                          <span className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-cyan-400 border border-slate-700">
                            #{index + 1}
                          </span>
                          <img src={res.image} alt={res.title} className="w-14 h-14 rounded-xl object-cover" />
                          <div>
                            <h4 className="font-bold text-sm text-slate-200">{res.title}</h4>
                            <p className="text-xs text-slate-400">{res.location} • {res.category}</p>
                          </div>
                        </div>

                        {/* Confidence Score Bar Breakdown */}
                        <div className="w-full md:w-64 space-y-1">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-400">Match Confidence</span>
                            <span className="text-cyan-400">{res.totalConfidence}% Match</span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden flex">
                            <div style={{ width: `${res.visualScore}%` }} className="bg-cyan-500 h-full"></div>
                            <div style={{ width: `${res.semanticScore}%` }} className="bg-blue-500 h-full"></div>
                            <div style={{ width: `${res.geoScore}%` }} className="bg-indigo-500 h-full"></div>
                          </div>
                          <div className="flex justify-between text-[10px] text-slate-500">
                            <span>Visual: {res.visualScore}%</span>
                            <span>NLP: {res.semanticScore}%</span>
                            <span>Geo: {res.geoScore}%</span>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setVerifyingItem(res);
                            setClaimStatus(null);
                          }}
                          className="w-full md:w-auto px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs whitespace-nowrap transition"
                        >
                          Verify Claim
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: LOCATION INTELLIGENCE & PREDICTIVE MAP                             */}
        {/* ========================================================================= */}
        {}
        {activeTab === 'map' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Interactive Map Visual Box */}
              <div className="lg:col-span-2 bg-slate-900 rounded-3xl border border-slate-800 p-5 flex flex-col justify-between relative overflow-hidden min-h-[480px]">
                <div className="flex justify-between items-center mb-4 z-10">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-rose-500" /> Geospatial Item Radar
                    </h2>
                    <p className="text-xs text-slate-400">Pins show lost (red) & found (green) items. Heatmap circles mark risk zones.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex items-center gap-1 text-[11px] text-slate-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span> Lost (3)
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Found (3)
                    </span>
                  </div>
                </div>

                {/* Simulated Map Graphic Grid */}
                <div className="relative w-full h-80 rounded-2xl bg-slate-950 border border-slate-800/80 overflow-hidden flex items-center justify-center">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:32px_32px] opacity-40"></div>
                  
                  {/* Hotspot Radial Pulse Zones */}
                  <div className="absolute top-[35%] left-[40%] w-36 h-36 bg-amber-500/10 rounded-full blur-xl border border-amber-500/20 animate-pulse"></div>
                  <div className="absolute bottom-[20%] left-[25%] w-28 h-28 bg-rose-500/10 rounded-full blur-xl border border-rose-500/20"></div>

                  {/* Render Pins */}
                  {items.map(item => (
                    <div
                      key={item.id}
                      style={{ top: `${item.coordinates.y}%`, left: `${item.coordinates.x}%` }}
                      className="absolute group cursor-pointer -translate-x-1/2 -translate-y-1/2 z-20"
                      onClick={() => setSelectedItem(item)}
                    >
                      <div className={`relative flex items-center justify-center w-8 h-8 rounded-full shadow-lg ${
                        item.type === 'lost' ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-slate-950'
                      }`}>
                        <MapPin className="w-4 h-4" />
                      </div>

                      {/* Hover Card */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-44 p-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none z-30 text-[11px]">
                        <p className="font-bold text-slate-100 truncate">{item.title}</p>
                        <p className="text-slate-400 text-[10px]">{item.location}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-3">
                  <span>Proximity Filter Radius: <strong>5 km</strong></span>
                  <button className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold">
                    <Navigation className="w-3.5 h-3.5" /> Center on My Location
                  </button>
                </div>
              </div>

              {/* Predictive Loss Hotspots List */}
              <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-4">
                <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" /> High-Risk Loss Hotspots
                </h3>
                <p className="text-xs text-slate-400">
                  AI predictive engine analyzes spatial loss frequency to advise facilities security team.
                </p>

                <div className="space-y-3">
                  {HOTSPOTS_DATA.map(hs => (
                    <div key={hs.id} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-xs text-slate-200">{hs.name}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                          hs.riskLevel === 'High' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}>
                          {hs.riskLevel} Risk
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 flex justify-between">
                        <span>Reported Losses: <strong className="text-slate-200">{hs.lostCount}</strong></span>
                        <span>Common: <strong className="text-cyan-400">{hs.primaryCategory}</strong></span>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-900/80 text-[10px] text-cyan-300 font-mono flex items-center gap-1">
                        <Shield className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span>Rec: {hs.rec}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: VALUABLES QR HUB                                                   */}
        {/* ========================================================================= */}
        {}
        {activeTab === 'qr' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* QR Tag Generator Form */}
              <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-4">
                <div>
                  <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
                    <QrCode className="w-6 h-6 text-cyan-400" /> Generate Safe Valuables QR Tag
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Stick this QR label on your laptop, passport, or keys. Anyone who finds it scans the code to alert you without ever revealing your personal phone number.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Item Title / Name</label>
                    <input
                      type="text"
                      value={qrItemName}
                      onChange={(e) => setQrItemName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Masked Contact Handle</label>
                    <input
                      type="text"
                      value={qrContact}
                      onChange={(e) => setQrContact(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Custom Reward Message</label>
                    <input
                      type="text"
                      value={qrRewardMsg}
                      onChange={(e) => setQrRewardMsg(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                    />
                  </div>
                </div>

                <button
                  onClick={() => alert('Printable QR Code PDF generated & downloaded!')}
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-4 h-4" /> Download Printable QR Sticker PDF
                </button>
              </div>

              {/* Live QR Tag Preview Card */}
              <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 flex flex-col items-center justify-center text-center space-y-4">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Live Printable Sticker Preview</span>
                
                {/* Simulated Printable Tag Graphic */}
                <div className="w-64 p-5 bg-white text-slate-950 rounded-2xl shadow-2xl space-y-3 border-4 border-slate-900">
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="font-extrabold text-xs text-slate-900 uppercase">IF FOUND SCAN QR</span>
                    <Shield className="w-4 h-4 text-cyan-600" />
                  </div>

                  {/* Simulated SVG QR Matrix */}
                  <div className="w-36 h-36 mx-auto bg-slate-950 p-2 rounded-xl flex items-center justify-center">
                    <div className="w-full h-full bg-white rounded flex flex-col justify-between p-1">
                      <div className="flex justify-between">
                        <div className="w-8 h-8 bg-black"></div>
                        <div className="w-8 h-8 bg-black"></div>
                      </div>
                      <div className="text-[8px] font-mono font-bold text-black text-center">SMART-TRACE AI</div>
                      <div className="flex justify-between">
                        <div className="w-8 h-8 bg-black"></div>
                        <div className="w-4 h-4 bg-black"></div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="font-bold text-xs text-slate-900 truncate">{qrItemName}</p>
                    <p className="text-[10px] text-slate-600 font-semibold">{qrRewardMsg}</p>
                  </div>
                </div>

                {/* Scan Simulator Button */}
                <button
                  onClick={() => setIsQrScannerOpen(true)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Smartphone className="w-4 h-4 text-cyan-400" /> Test Finder's QR Scan Experience
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: MESSAGES & CLAIM VERIFICATION CENTER                               */}
        {/* ========================================================================= */}
        {}
        {activeTab === 'chat' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[580px]">
              
              {/* Active Conversations List */}
              <div className="bg-slate-900 rounded-3xl border border-slate-800 p-4 space-y-3 flex flex-col">
                <h3 className="text-sm font-bold text-slate-200 px-2 flex items-center justify-between">
                  <span>Anonymous Chat Threads</span>
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                </h3>

                <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                  <div className="p-3 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 cursor-pointer">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-xs text-slate-100">{activeChatThread.partner}</span>
                      <span className="text-[10px] text-cyan-400">Active</span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate mt-1">
                      {activeChatThread.messages[activeChatThread.messages.length - 1]?.text}
                    </p>
                  </div>
                </div>
              </div>

              {/* Live Chat Box */}
              <div className="lg:col-span-2 bg-slate-900 rounded-3xl border border-slate-800 p-5 flex flex-col justify-between">
                
                {/* Chat Header */}
                <div className="pb-3 border-b border-slate-800 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-sm text-slate-100">{activeChatThread.partner}</h3>
                    <p className="text-[10px] text-slate-400 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" /> Phone number masked for privacy protection
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      const found = items.find(i => i.id === activeChatThread.itemId);
                      if (found) setVerifyingItem(found);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition"
                  >
                    Open Ownership Verification
                  </button>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-2">
                  {activeChatThread.messages.map((m, idx) => (
                    <div key={idx} className={`flex flex-col ${m.isMe ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[75%] p-3 rounded-2xl text-xs ${
                        m.isMe ? 'bg-cyan-500 text-slate-950 font-medium rounded-br-none' : 'bg-slate-800 text-slate-100 rounded-bl-none'
                      }`}>
                        {m.text}
                      </div>
                      <span className="text-[9px] text-slate-500 mt-1">{m.time}</span>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a secure message..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: ADMIN ANALYTICS DASHBOARD                                           */}
        {/* ========================================================================= */}
        {}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            
            {/* Stat Cards Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Loss Reports", val: "1,420", change: "+12% this month", icon: FileText, color: "text-blue-400" },
                { label: "Successful Recoveries", val: "1,241", change: "87.4% Success Rate", icon: CheckCircle2, color: "text-emerald-400" },
                { label: "Avg Recovery Time", val: "4.2 Hours", change: "-35% vs manual", icon: Zap, color: "text-amber-400" },
                { label: "Fake Claims Blocked", val: "198", change: "99.1% Accuracy", icon: ShieldCheck, color: "text-rose-400" }
              ].map((st, idx) => {
                const Icon = st.icon;
                return (
                  <div key={idx} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-slate-400">{st.label}</span>
                      <Icon className={`w-5 h-5 ${st.color}`} />
                    </div>
                    <p className="text-2xl font-black text-slate-100">{st.val}</p>
                    <p className="text-[10px] text-cyan-400 font-medium">{st.change}</p>
                  </div>
                );
              })}
            </div>

            {/* Claims Queue Management Table */}
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-4">
              <h3 className="text-base font-extrabold text-slate-100 flex items-center justify-between">
                <span>Pending Claims Queue for Verification</span>
                <span className="text-xs text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-full border border-cyan-500/30">
                  {pendingClaims.length} Active Requests
                </span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="p-3">Claim ID</th>
                      <th className="p-3">Item Title</th>
                      <th className="p-3">Claimant Name</th>
                      <th className="p-3">AI Match Confidence</th>
                      <th className="p-3">Submitted</th>
                      <th className="p-3 text-right">Admin Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {pendingClaims.map(c => (
                      <tr key={c.id} className="hover:bg-slate-950/50 transition">
                        <td className="p-3 font-mono text-cyan-400">{c.id}</td>
                        <td className="p-3 font-bold text-slate-200">{c.itemTitle}</td>
                        <td className="p-3 text-slate-300">{c.claimant}</td>
                        <td className="p-3 text-emerald-400 font-extrabold">{c.matchConfidence}</td>
                        <td className="p-3 text-slate-500">{c.time}</td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => setPendingClaims(pendingClaims.filter(x => x.id !== c.id))}
                            className="px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => setPendingClaims(pendingClaims.filter(x => x.id !== c.id))}
                            className="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-400 font-bold hover:bg-rose-500/40 transition"
                          >
                            Reject
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 7: HONESTY REWARDS & COMMUNITY LEADERBOARD                           */}
        {/* ========================================================================= */}
        {}
        {activeTab === 'leaderboard' && (
          <div className="space-y-6">
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
                    <Award className="w-6 h-6 text-amber-400" /> Community Honesty & Reputation Leaderboard
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Earn Karma Points, Honesty Badges, and reward vouchers whenever you return lost valuables to verified owners.
                  </p>
                </div>

                {/* User Profile Karma Badge */}
                <div className="px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-500/10 to-cyan-500/10 border border-amber-500/30 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-black flex items-center justify-center font-black">
                    850
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">Your Honesty Karma</span>
                    <span className="text-xs font-bold text-amber-300">Level 4 Community Guardian</span>
                  </div>
                </div>
              </div>

              {/* Top Community Returners Table */}
              <div className="space-y-3">
                {[
                  { rank: 1, name: "Sam K.", itemsReturned: 28, karma: 2800, badge: "Legendary Finder" },
                  { rank: 2, name: "Officer David", itemsReturned: 22, karma: 2200, badge: "Campus Shield" },
                  { rank: 3, name: "Elena R.", itemsReturned: 15, karma: 1500, badge: "Honesty Champ" },
                  { rank: 4, name: "Alex R. (You)", itemsReturned: 8, karma: 850, badge: "Guardian" }
                ].map(u => (
                  <div key={u.rank} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${
                        u.rank === 1 ? 'bg-amber-500 text-black' : 'bg-slate-800 text-slate-300'
                      }`}>
                        #{u.rank}
                      </span>
                      <div>
                        <h4 className="font-bold text-sm text-slate-200">{u.name}</h4>
                        <span className="text-[10px] text-cyan-400">{u.badge}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-xs">
                      <div className="text-right">
                        <span className="block text-slate-400 text-[10px]">Items Returned</span>
                        <strong className="text-slate-100">{u.itemsReturned}</strong>
                      </div>
                      <div className="text-right">
                        <span className="block text-slate-400 text-[10px]">Karma Points</span>
                        <strong className="text-amber-400">{u.karma} pts</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ========================================================================= */}
      {/* MODAL 1: CREATE / REPORT ITEM WIZARD                                      */}
      {/* ========================================================================= */}
      {}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-3xl p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <h3 className="text-lg font-black text-slate-100 flex items-center gap-2">
                <Plus className="w-5 h-5 text-cyan-400" /> {t.reportItem}
              </h3>
              <button onClick={() => setIsReportModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateListing} className="space-y-4 text-xs">
              
              {/* Type Switcher */}
              <div className="flex gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setReportType('lost')}
                  className={`flex-1 py-2 rounded-lg font-bold uppercase transition ${reportType === 'lost' ? 'bg-rose-500 text-white' : 'text-slate-400'}`}
                >
                  I Lost An Item
                </button>
                <button
                  type="button"
                  onClick={() => setReportType('found')}
                  className={`flex-1 py-2 rounded-lg font-bold uppercase transition ${reportType === 'found' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'}`}
                >
                  I Found An Item
                </button>
              </div>

              {/* Title & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Item Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Leather Wallet or Airpods Case"
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Category</label>
                  <select
                    value={reportCategory}
                    onChange={(e) => setReportCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-cyan-500"
                  >
                    {['Wallets & Cards', 'Electronics', 'Audio & Gadgets', 'Personal Items'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Image & Auto OCR Upload */}
              <div>
                <label className="block font-bold text-slate-300 mb-1">Upload Photo & Run Auto OCR</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleOcrScan}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-400 text-xs"
                />
                {isScanningOCR && (
                  <p className="text-cyan-400 font-mono text-[10px] mt-1 animate-pulse">Running OCR character recognition on image...</p>
                )}
                {simulatedOcrResult && (
                  <p className="text-emerald-400 font-mono text-[10px] mt-1">✓ OCR Extracted: {simulatedOcrResult}</p>
                )}
              </div>

              {/* Location & Reward */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Location Details</label>
                  <input
                    type="text"
                    placeholder="e.g. Library 2nd Floor or Bus #42"
                    value={reportLoc}
                    onChange={(e) => setReportLoc(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Reward / Karma Offer</label>
                  <input
                    type="text"
                    value={reportReward}
                    onChange={(e) => setReportReward(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block font-bold text-slate-300 mb-1">Detailed Description</label>
                <textarea
                  rows="3"
                  value={reportDesc}
                  onChange={(e) => setReportDesc(e.target.value)}
                  placeholder="Provide distinct visual features (scratches, color, serial numbers)..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-cyan-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-extrabold text-xs shadow-lg shadow-cyan-500/20 transition"
              >
                Index Item in AI Matcher
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: ITEM CLAIM VERIFICATION                                           */}
      {/* ========================================================================= */}
      {}
      {verifyingItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl p-6 space-y-5">
            
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <h3 className="text-lg font-black text-slate-100 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" /> {t.verifyTitle}
              </h3>
              <button onClick={() => setVerifyingItem(null)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {claimStatus === 'verified' ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="text-base font-bold text-slate-100">Claim Verification Submitted!</h4>
                <p className="text-xs text-slate-400">
                  Your verification answers have been indexed and routed to the administrator & finder for final release approval.
                </p>
                <button
                  onClick={() => setVerifyingItem(null)}
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 text-black font-bold text-xs"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                  <img src={verifyingItem.image} alt="Target" className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <p className="font-bold text-slate-200">{verifyingItem.title}</p>
                    <p className="text-[10px] text-slate-400">{verifyingItem.location}</p>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400">
                  To prevent fake ownership claims, answer these verification prompts regarding secret details not publicly shown in the photo.
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Secret / Unique Distinguishing Mark?</label>
                    <input
                      type="text"
                      placeholder="e.g. Scratched logo on bottom right or brass key inside"
                      value={claimAnswers.mark}
                      onChange={(e) => setClaimAnswers({ ...claimAnswers, mark: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Internal Contents or Serial # snippet?</label>
                    <input
                      type="text"
                      placeholder="e.g. Card ending in 8921 or serial starting with C02"
                      value={claimAnswers.contents}
                      onChange={(e) => setClaimAnswers({ ...claimAnswers, contents: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                    />
                  </div>
                </div>

                <button
                  onClick={submitClaimVerification}
                  disabled={claimStatus === 'submitting'}
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs shadow-lg transition"
                >
                  {claimStatus === 'submitting' ? 'Submitting to Security Portal...' : 'Submit Ownership Proof'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: ITEM INSPECTOR                                                   */}
      {/* ========================================================================= */}
      {}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-extrabold text-slate-100 text-base">{selectedItem.title}</h3>
              <button onClick={() => setSelectedItem(null)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="h-56 w-full rounded-2xl overflow-hidden bg-slate-950">
              <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <p><strong className="text-slate-400">Description:</strong> {selectedItem.description}</p>
              <p><strong className="text-slate-400">Location:</strong> {selectedItem.location}</p>
              <p><strong className="text-slate-400">OCR Extracted:</strong> <span className="font-mono text-cyan-400">{selectedItem.ocrData}</span></p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  setVerifyingItem(selectedItem);
                  setSelectedItem(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-cyan-500 text-black font-bold text-xs"
              >
                Claim This Item
              </button>
              <button
                onClick={() => {
                  setActiveTab('chat');
                  setSelectedItem(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-200 font-bold text-xs"
              >
                Chat Anonymously
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: QR SCANNER SIMULATOR                                              */}
      {/* ========================================================================= */}
      {}
      {isQrScannerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 space-y-4 text-center">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-extrabold text-slate-100 text-sm">QR Code Camera Simulator</h3>
              <button onClick={() => setIsQrScannerOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative h-48 bg-slate-950 rounded-2xl border-2 border-dashed border-cyan-500/50 flex flex-col items-center justify-center space-y-2">
              <Smartphone className="w-8 h-8 text-cyan-400 animate-pulse" />
              <p className="text-xs text-slate-300 font-semibold">Simulating Camera Scan Feed...</p>
            </div>

            <button
              onClick={() => {
                setScannedQrResult(true);
              }}
              className="w-full py-2.5 rounded-xl bg-cyan-500 text-black font-bold text-xs"
            >
              Simulate Scan Detection
            </button>

            {scannedQrResult && (
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-left text-xs space-y-2">
                <p className="font-bold text-emerald-400">✓ QR Tag Recognized!</p>
                <p className="text-slate-200">Owner Handle: {qrContact}</p>
                <p className="text-slate-300">{qrRewardMsg}</p>
                <button
                  onClick={() => {
                    setIsQrScannerOpen(false);
                    setActiveTab('chat');
                  }}
                  className="w-full py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold text-[11px] mt-1"
                >
                  Send Alert to Owner
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {}
      <footer className="mt-16 border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-slate-300">SmartTrace AI Lost & Found Portal</span>
          </div>
          <p>© 2026 Smart AI Lost & Found Systems. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}