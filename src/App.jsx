import React, { useState, useEffect } from 'react';
import { 
  Store, 
  MapPin, 
  Instagram, 
  Globe, 
  MessageSquare, 
  Plus, 
  Trash2, 
  Search, 
  Sparkles, 
  Copy, 
  Check, 
  ChevronRight, 
  FileSpreadsheet, 
  Database, 
  Info, 
  AlertCircle,
  Zap,
  Flame,
  TrendingUp,
  RefreshCw,
  Sliders,
  CheckCircle2,
  Phone,
  ExternalLink,
  User
} from 'lucide-react';

// Seed Mock Data
const INITIAL_SEED_LEADS = [
  {
    id: "seed-1",
    businessName: "Slice & Dice Pizza",
    category: "Cafe",
    city: "Chicago",
    country: "International",
    countryCode: "+1",
    phoneNumber: "3125550192",
    createdBy: "System Seed",
    instagramLink: "https://instagram.com/slice_dice_pizza",
    websiteLink: "",
    googleMapsLink: "https://maps.google.com/?q=Slice+And+Dice+Pizza+Chicago",
    websiteStatus: "none",
    googleRating: 3.8,
    googleMapsStatus: "unclaimed",
    instagramActivity: "inactive",
    isWhatsAppAvailable: false,
    notes: "Haven't posted on IG in 3 months. Website is missing completely. Need to set up basic web presence.",
    followUpStatus: "New",
    score: 84,
    priority: "Hot",
    recommendedService: "Custom Web Development & Core Web Vitals Optimization",
    generatedDM: "Hey Slice & Dice Pizza team! 👋 Stumbled upon your page and love what you're doing in Chicago, International. We were auditing your brand's digital presence and noticed a massive growth opportunity, specifically noticing that you don't have a website to capture local traffic. At B Socio, we specialize in Custom Web Development & Core Web Vitals Optimization focused on expanding global outreach, boosting web visibility, and establishing high-trust conversion funnels. Drop us a quick reply if you're open to a free, 2-minute custom video audit we put together for you!"
  },
  {
    id: "seed-2",
    businessName: "Masala Street",
    category: "Cafe",
    city: "Mumbai",
    country: "India",
    countryCode: "+91",
    phoneNumber: "9876543210",
    createdBy: "Raj Patel",
    instagramLink: "https://instagram.com/masalastreet_mumbai",
    websiteLink: "",
    googleMapsLink: "https://maps.google.com/?q=Masala+Street+Mumbai",
    websiteStatus: "none",
    googleRating: 4.1,
    googleMapsStatus: "none",
    instagramActivity: "inactive",
    isWhatsAppAvailable: true,
    notes: "No web presence, Google Maps search ranking is weak. WhatsApp is active for ordering.",
    followUpStatus: "Contacted",
    score: 84,
    priority: "Hot",
    recommendedService: "Custom Web Development & Core Web Vitals Optimization",
    generatedDM: "Hey Masala Street team! 👋 Stumbled upon your page and love what you're doing in Mumbai, India. We were auditing your brand's digital presence and noticed a massive growth opportunity, specifically noticing that you don't have a website to capture local traffic. At B Socio, we specialize in Custom Web Development & Core Web Vitals Optimization specifically tailored for local search patterns and the rapid WhatsApp-first purchase cycles in India. Drop us a quick reply if you're open to a free, 2-minute custom video audit we put together for you!"
  },
  {
    id: "seed-3",
    businessName: "Riad Marrakech Elegance",
    category: "Local Service",
    city: "Marrakech",
    country: "Morocco",
    countryCode: "+212",
    phoneNumber: "661234567",
    createdBy: "Youssef El",
    instagramLink: "https://instagram.com/riad_marrakech_elegance",
    websiteLink: "",
    googleMapsLink: "https://maps.google.com/?q=Riad+Marrakech+Elegance",
    websiteStatus: "poor",
    googleRating: 3.9,
    googleMapsStatus: "claimed",
    instagramActivity: "semi_active",
    isWhatsAppAvailable: false,
    notes: "Hotel has an outdated mobile website which fails responsive tests. Instagram gets irregular updates.",
    followUpStatus: "New",
    score: 64,
    priority: "Warm",
    recommendedService: "High-Converting Website Redesign & SEO",
    generatedDM: "Hey Riad Marrakech Elegance team! 👋 Stumbled upon your page and love what you're doing in Marrakech, Morocco. We were auditing your brand's digital presence and noticed a massive growth opportunity, specifically finding a few optimization issues with your current website's speed and conversion flow. At B Socio, we specialize in High-Converting Website Redesign & SEO designed to scale local tourist and customer maps visibility, plus bilingual English/French outreach. Drop us a quick reply if you're open to a free, 2-minute custom video audit we put together for you!"
  },
  {
    id: "seed-4",
    businessName: "Pulse Fitness Gym",
    category: "Gym",
    city: "Miami",
    country: "International",
    countryCode: "+1",
    phoneNumber: "3055550183",
    createdBy: "System Seed",
    instagramLink: "https://instagram.com/pulse_fitness_miami",
    websiteLink: "https://pulsefitnessmiami.com",
    googleMapsLink: "https://maps.google.com/?q=Pulse+Fitness+Miami",
    websiteStatus: "poor",
    googleRating: 4.2,
    googleMapsStatus: "claimed",
    instagramActivity: "semi_active",
    isWhatsAppAvailable: true,
    notes: "Mobile version has broken sliders. Instagram is semi-active.",
    followUpStatus: "Contacted",
    score: 48,
    priority: "Warm",
    recommendedService: "High-Converting Website Redesign & SEO",
    generatedDM: "Hey Pulse Fitness Gym team! 👋 Stumbled upon your page and love what you're doing in Miami, International. We were auditing your brand's digital presence and noticed a massive growth opportunity, specifically finding a few optimization issues with your current website's speed and conversion flow. At B Socio, we specialize in High-Converting Website Redesign & SEO focused on expanding global outreach, boosting web visibility, and establishing high-trust conversion funnels. Drop us a quick reply if you're open to a free, 2-minute custom video audit we put together for you!"
  },
  {
    id: "seed-5",
    businessName: "Elite Realty Partners",
    category: "Real Estate",
    city: "Austin",
    country: "International",
    countryCode: "+1",
    phoneNumber: "5125550144",
    createdBy: "System Seed",
    instagramLink: "https://instagram.com/eliterealty_austin",
    websiteLink: "https://eliterealtyaustin.com",
    googleMapsLink: "https://maps.google.com/?q=Elite+Realty+Partners+Austin",
    websiteStatus: "good",
    googleRating: 4.8,
    googleMapsStatus: "claimed",
    instagramActivity: "active",
    isWhatsAppAvailable: false,
    notes: "Excellent presence, modern website, highly active socials. Only lacks direct WhatsApp automated support.",
    followUpStatus: "Interested",
    score: 26,
    priority: "Cold",
    recommendedService: "Bilingual WhatsApp Automations & Quick-Response Funnels",
    generatedDM: "Hey Elite Realty Partners team! 👋 Stumbled upon your page and love what you're doing in Austin, International. We were auditing your brand's digital presence and noticed a massive growth opportunity, specifically noticing your brand is missing a direct WhatsApp widget/automation setup to capture mobile chat leads instantly. At B Socio, we specialize in Bilingual WhatsApp Automations & Quick-Response Funnels focused on expanding global outreach, boosting web visibility, and establishing high-trust conversion funnels. Drop us a quick reply if you're open to a free, 2-minute custom video audit we put together for you!"
  }
];

export default function App() {
  // Leads Database State
  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem('bsocio-leads');
    return saved ? JSON.parse(saved) : INITIAL_SEED_LEADS;
  });

  // Intake Form Inputs State
  const [formData, setFormData] = useState({
    businessName: '',
    category: 'Cafe',
    city: '',
    country: 'India',
    countryCode: '+91',
    phoneNumber: '',
    createdBy: '',
    websiteLink: '',
    googleMapsLink: '',
    websiteStatus: 'none',
    googleRating: 3.8,
    googleMapsStatus: 'unclaimed',
    instagramActivity: 'inactive',
    isWhatsAppAvailable: true,
    notes: '',
    followUpStatus: 'New'
  });

  // Active Scorecard / Focus Lead View State
  const [selectedLead, setSelectedLead] = useState(null);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterCountry, setFilterCountry] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  // Copy Clipboard Toast State
  const [copiedState, setCopiedState] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Persist leads state
  useEffect(() => {
    localStorage.setItem('bsocio-leads', JSON.stringify(leads));
  }, [leads]);

  // Set default selected lead on load if available
  useEffect(() => {
    if (leads.length > 0 && !selectedLead) {
      setSelectedLead(leads[0]);
    }
  }, [leads, selectedLead]);

  // Helper: Live calculations for lead data
  const calculateLeadMetrics = (data) => {
    let websitePoints = 0;
    let googlePoints = 0;
    let socialPoints = 0;
    let whatsappPoints = 0;

    // 1. Website Need (Max 35 pts)
    if (data.websiteStatus === 'none') websitePoints = 35;
    else if (data.websiteStatus === 'poor') websitePoints = 20;

    // 2. Google Maps & Reviews Need (Max 25 pts)
    const rating = parseFloat(data.googleRating) || 5.0;
    const ratingWeight = Math.max(0, Math.round((5.0 - rating) * 4));
    
    let mapsWeight = 0;
    if (data.googleMapsStatus === 'none') mapsWeight = 9;
    else if (data.googleMapsStatus === 'unclaimed') mapsWeight = 5;
    
    googlePoints = ratingWeight + mapsWeight;

    // 3. Social Media Presence Need (Max 20 pts)
    if (data.instagramActivity === 'inactive') socialPoints = 20;
    else if (data.instagramActivity === 'semi_active') socialPoints = 10;

    const notesLower = (data.notes || '').toLowerCase();
    const hasLowSocialKeywords = ['inactive', 'no posts', 'slow', 'missing', 'quiet', "haven't posted", "3 months"].some(kw => notesLower.includes(kw));
    if (hasLowSocialKeywords && socialPoints < 20) {
      socialPoints = Math.min(20, socialPoints + 5);
    }

    // 4. WhatsApp Connectivity (Max 20 pts)
    if (!data.isWhatsAppAvailable) whatsappPoints = 20;
    else whatsappPoints = 5;

    // Total clamped Score
    const score = Math.min(100, Math.max(0, websitePoints + googlePoints + socialPoints + whatsappPoints));

    // Priority Status
    let priority = 'Cold';
    if (score >= 70) priority = 'Hot';
    else if (score >= 40) priority = 'Warm';

    // Recommended Service logic
    let recommendedService = 'Advanced Conversion Funnel & PPC Advertising';
    const needs = [
      { name: 'website', points: websitePoints },
      { name: 'google', points: googlePoints },
      { name: 'socials', points: socialPoints },
      { name: 'whatsapp', points: whatsappPoints }
    ];
    needs.sort((a, b) => b.points - a.points);
    const primaryNeed = needs[0];

    if (primaryNeed.points > 0) {
      if (primaryNeed.name === 'website') {
        if (data.websiteStatus === 'none') {
          recommendedService = 'Custom Web Development & Core Web Vitals Optimization';
        } else {
          recommendedService = 'High-Converting Website Redesign & SEO';
        }
      } else if (primaryNeed.name === 'google') {
        recommendedService = 'Local GMB Rank Booster & Reputation Management Setup';
      } else if (primaryNeed.name === 'socials') {
        recommendedService = 'High-Engagement Instagram Strategy & Organic Lead Capture';
      } else if (primaryNeed.name === 'whatsapp') {
        recommendedService = 'Bilingual WhatsApp Automations & Quick-Response Funnels';
      }
    }

    // Dynamic DM Template based on Country & Deficit
    let countryContext = '';
    if (data.country === 'India') {
      countryContext = `specifically tailored for local search patterns and the rapid WhatsApp-first purchase cycles in India.`;
    } else if (data.country === 'Morocco') {
      countryContext = `designed to scale local tourist and customer maps visibility, plus bilingual English/French outreach.`;
    } else {
      countryContext = `focused on expanding global outreach, boosting web visibility, and establishing high-trust conversion funnels.`;
    }

    let deficitDetail = '';
    if (primaryNeed.name === 'website') {
      deficitDetail = data.websiteStatus === 'none' 
        ? `noticing that you don't have a website to capture local traffic` 
        : `finding a few optimization issues with your current website's speed and conversion flow`;
    } else if (primaryNeed.name === 'google') {
      deficitDetail = data.googleMapsStatus === 'none' 
        ? `noticing your business isn't listed on Google Maps yet` 
        : `seeing a rating of ${data.googleRating}★ on Google which has some room for reputation boosting`;
    } else if (primaryNeed.name === 'socials') {
      deficitDetail = `noticing your Instagram page is currently a bit quiet which means you're missing out on daily organic customer leads`;
    } else {
      deficitDetail = `noticing your brand is missing a direct WhatsApp widget/automation setup to capture mobile chat leads instantly`;
    }

    const generatedDM = `Hey ${data.businessName || '[Business Name]'} team! 👋 Stumbled upon your page and love what you're doing in ${data.city || '[City]'}${data.country ? `, ${data.country}` : ''}. We were auditing your brand's digital presence and noticed a massive growth opportunity, specifically ${deficitDetail}. At B Socio, we specialize in ${recommendedService} ${countryContext} Drop us a quick reply if you're open to a free, 2-minute custom video audit we put together for you!`;

    return {
      score,
      priority,
      recommendedService,
      generatedDM,
      breakdown: {
        website: websitePoints,
        rating: googlePoints,
        socials: socialPoints,
        whatsapp: whatsappPoints
      }
    };
  };

  // Live preview metrics of currently editing form
  const liveMetrics = calculateLeadMetrics(formData);

  // Form input change handlers
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => {
      const updated = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      };
      
      // Auto-update countryCode if country is changed
      if (name === 'country') {
        if (value === 'India') updated.countryCode = '+91';
        else if (value === 'Morocco') updated.countryCode = '+212';
        else if (value === 'International') updated.countryCode = '+1';
      }
      return updated;
    });
  };

  // Slider change helper
  const handleRatingChange = (val) => {
    setFormData(prev => ({
      ...prev,
      googleRating: val
    }));
  };

  // Handle follow-up status change from active lead view
  const handleStatusChange = (leadId, newStatus) => {
    const updatedLeads = leads.map(l => {
      if (l.id === leadId) {
        const updated = { ...l, followUpStatus: newStatus };
        if (selectedLead && selectedLead.id === leadId) {
          setSelectedLead(updated);
        }
        return updated;
      }
      return l;
    });
    setLeads(updatedLeads);
    showToast(`Lead status updated to ${newStatus}!`);
  };

  // Submit Handler: Log lead to database
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.businessName.trim() || !formData.city.trim()) {
      showToast('Please fill out all required fields!');
      return;
    }

    const calculated = calculateLeadMetrics(formData);
    const newLead = {
      id: `lead-${Date.now()}`,
      ...formData,
      ...calculated
    };

    setLeads(prev => [newLead, ...prev]);
    setSelectedLead(newLead);
    resetForm();
    showToast('Lead evaluated and logged successfully!');
  };

  // Reset form inputs
  const resetForm = () => {
    setFormData({
      businessName: '',
      category: 'Cafe',
      city: '',
      country: 'India',
      countryCode: '+91',
      phoneNumber: '',
      createdBy: '',
      websiteLink: '',
      googleMapsLink: '',
      websiteStatus: 'none',
      googleRating: 3.8,
      googleMapsStatus: 'unclaimed',
      instagramActivity: 'inactive',
      isWhatsAppAvailable: true,
      notes: '',
      followUpStatus: 'New'
    });
  };

  // Copy DM to clipboard action
  const handleCopyDM = (text) => {
    if (!text || text.includes('[Business Name]')) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedState(true);
      setTimeout(() => setCopiedState(false), 2000);
      showToast('DM message copied to clipboard!');
    });
  };

  // Delete lead handler
  const handleDeleteLead = (id, e) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this lead?')) {
      const updated = leads.filter(l => l.id !== id);
      setLeads(updated);
      if (selectedLead && selectedLead.id === id) {
        setSelectedLead(updated.length > 0 ? updated[0] : null);
      }
      showToast('Lead removed from history.');
    }
  };

  // Load Seed database
  const handleLoadSeedData = () => {
    // Avoid double seeding
    const uniqueSeeds = INITIAL_SEED_LEADS.filter(seed => 
      !leads.some(l => l.businessName.toLowerCase() === seed.businessName.toLowerCase())
    );

    if (uniqueSeeds.length === 0) {
      showToast('Demo records already exist in database!');
      return;
    }

    const merged = [...uniqueSeeds, ...leads];
    setLeads(merged);
    setSelectedLead(merged[0]);
    showToast(`Loaded ${uniqueSeeds.length} demo records!`);
  };

  // Clear all leads
  const handleClearAll = () => {
    if (confirm('Clear all logs? This cannot be undone.')) {
      setLeads([]);
      setSelectedLead(null);
      showToast('Database wiped.');
    }
  };

  // Export CSV handler
  const handleExportCSV = () => {
    if (leads.length === 0) {
      showToast('No leads available to export!');
      return;
    }

    let csv = 'Business Name,Category,City,Country,Phone Number,Created By,Instagram Link,Website Status,Website Link,Google Rating,Google Maps Link,WhatsApp Available,Instagram Activity,Maps Status,Follow-Up Status,Score,Priority,Pitch Service\n';
    leads.forEach(l => {
      csv += `"${l.businessName.replace(/"/g, '""')}",`;
      csv += `"${l.category}",`;
      csv += `"${l.city.replace(/"/g, '""')}",`;
      csv += `"${l.country || ''}",`;
      csv += `"${(l.countryCode || '') + ' ' + (l.phoneNumber || '')}",`;
      csv += `"${(l.createdBy || '').replace(/"/g, '""')}",`;
      csv += `"${(l.instagramLink || '').replace(/"/g, '""')}",`;
      csv += `"${l.websiteStatus}",`;
      csv += `"${(l.websiteLink || '').replace(/"/g, '""')}",`;
      csv += `${l.googleRating},`;
      csv += `"${(l.googleMapsLink || '').replace(/"/g, '""')}",`;
      csv += `"${l.isWhatsAppAvailable ? 'Yes' : 'No'}",`;
      csv += `"${l.instagramActivity || ''}",`;
      csv += `"${l.googleMapsStatus || ''}",`;
      csv += `"${l.followUpStatus || 'New'}",`;
      csv += `${l.score},`;
      csv += `"${l.priority}",`;
      csv += `"${l.recommendedService.replace(/"/g, '""')}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `bsocio_leads_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported CSV file!');
  };

  // Load a lead from history back into editing form
  const handleLoadLeadToForm = (lead) => {
    setFormData({
      businessName: lead.businessName,
      category: lead.category,
      city: lead.city,
      country: lead.country || 'India',
      countryCode: lead.countryCode || '+91',
      phoneNumber: lead.phoneNumber || '',
      createdBy: lead.createdBy || '',
      websiteLink: lead.websiteLink || '',
      googleMapsLink: lead.googleMapsLink || '',
      websiteStatus: lead.websiteStatus,
      googleRating: lead.googleRating,
      googleMapsStatus: lead.googleMapsStatus || 'unclaimed',
      instagramActivity: lead.instagramActivity || 'inactive',
      isWhatsAppAvailable: lead.isWhatsAppAvailable,
      notes: lead.notes || '',
      followUpStatus: lead.followUpStatus || 'New'
    });
    showToast('Loaded lead back to editor!');
  };

  // Notification Helper
  const showToast = (msg) => {
    setToastMessage(msg);
    // Auto clear toast
    const tm = setTimeout(() => setToastMessage(''), 3050);
    return () => {
      clearTimeout(tm);
    };
  };

  // Filtered Leads list computed properties
  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.businessName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (l.notes || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (l.createdBy || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (l.country || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || l.category === filterCategory;
    const matchesPriority = filterPriority === 'All' || l.priority === filterPriority;
    const matchesCountry = filterCountry === 'All' || l.country === filterCountry;
    const matchesStatus = filterStatus === 'All' || (l.followUpStatus || 'New') === filterStatus;
    return matchesSearch && matchesCategory && matchesPriority && matchesCountry && matchesStatus;
  });

  // Statistics computations
  const totalCount = leads.length;
  const hotCount = leads.filter(l => l.priority === 'Hot').length;
  const averageScore = totalCount > 0 ? Math.round(leads.reduce((sum, curr) => sum + curr.score, 0) / totalCount) : 0;
  const webIssuesCount = leads.filter(l => l.websiteStatus === 'none' || l.websiteStatus === 'poor').length;

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans transition-colors duration-350">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 border border-slate-800 text-white font-bold py-3 px-5 rounded-xl shadow-2xl flex items-center space-x-3 text-xs sm:text-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sleek Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-teal-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent">
                B Socio // AI Lead Scoring Engine
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium">Outreach Automation and Pitch Qualification</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
              <span>LIVE SCORING</span>
            </span>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex flex-col space-y-6">

        {/* Dashboard Top Stats Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-905 bg-slate-900/40 border border-slate-800/60 p-4 rounded-2xl flex items-center space-x-3.5 shadow-sm hover:border-slate-700/50 transition-colors">
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Total Leads</p>
              <h3 className="text-xl sm:text-2xl font-black font-display text-white">{totalCount}</h3>
            </div>
          </div>
          <div className="bg-slate-905 bg-slate-900/40 border border-slate-800/60 p-4 rounded-2xl flex items-center space-x-3.5 shadow-sm hover:border-slate-700/50 transition-colors">
            <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl">
              <Flame className="w-5 h-5 fill-rose-500/10 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Hot Priority</p>
              <h3 className="text-xl sm:text-2xl font-black font-display text-rose-450 text-rose-455 text-rose-400">{hotCount}</h3>
            </div>
          </div>
          <div className="bg-slate-905 bg-slate-900/40 border border-slate-800/60 p-4 rounded-2xl flex items-center space-x-3.5 shadow-sm hover:border-slate-700/50 transition-colors">
            <div className="p-3 bg-teal-500/10 text-teal-400 rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Avg Lead Score</p>
              <h3 className="text-xl sm:text-2xl font-black font-display text-white">{averageScore}%</h3>
            </div>
          </div>
          <div className="bg-slate-905 bg-slate-900/40 border border-slate-800/60 p-4 rounded-2xl flex items-center space-x-3.5 shadow-sm hover:border-slate-700/50 transition-colors">
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Needs Web/SEO</p>
              <h3 className="text-xl sm:text-2xl font-black font-display text-white">{webIssuesCount}</h3>
            </div>
          </div>
        </section>

        {/* 2-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: Intake Form & Storage Notice Wrapper (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <Sliders className="w-4.5 h-4.5 text-indigo-400" />
                  <h2 className="font-display font-bold text-base">Lead Intake Data</h2>
                </div>
                <button 
                  type="button" 
                  onClick={resetForm}
                  className="text-[10px] font-semibold text-slate-500 hover:text-rose-400 transition-colors"
                >
                  Reset Inputs
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Business Name & Created By */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Business Name *</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                        <Store className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        placeholder="e.g. Slice & Dice Pizza"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Lead Created By *</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required
                        name="createdBy"
                        value={formData.createdBy}
                        onChange={handleInputChange}
                        placeholder="e.g. Sales Agent Name"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Category & Country */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                    >
                      <option value="Cafe">Cafe</option>
                      <option value="Gym">Gym</option>
                      <option value="Retail">Retail</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="E-commerce">E-commerce</option>
                      <option value="Local Service">Local Service</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Country *</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                    >
                      <option value="India">India 🇮🇳</option>
                      <option value="Morocco">Morocco 🇲🇦</option>
                      <option value="International">International 🌐</option>
                    </select>
                  </div>
                </div>

                {/* City & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">City *</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="e.g. Chicago / Mumbai"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Phone / WhatsApp</label>
                    <div className="flex space-x-2">
                      <select
                        name="countryCode"
                        value={formData.countryCode}
                        onChange={handleInputChange}
                        className="bg-slate-950 border border-slate-800 rounded-xl py-2 px-1 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200 w-20"
                      >
                        <option value="+91">+91 (IN)</option>
                        <option value="+212">+212 (MA)</option>
                        <option value="+1">+1 (US)</option>
                        <option value="+44">+44 (UK)</option>
                        <option value="+33">+33 (FR)</option>
                        <option value="+971">+971 (AE)</option>
                      </select>
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        placeholder="9876543210"
                        className="flex-grow min-w-0 bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Website Status & Website Link */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Website Status *</label>
                    <select
                      name="websiteStatus"
                      value={formData.websiteStatus}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                    >
                      <option value="none">No Website</option>
                      <option value="poor">Poor/Outdated</option>
                      <option value="good">Good Website</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Website URL</label>
                    <input
                      type="url"
                      name="websiteLink"
                      value={formData.websiteLink}
                      onChange={handleInputChange}
                      disabled={formData.websiteStatus === 'none'}
                      placeholder={formData.websiteStatus === 'none' ? 'No website' : 'https://example.com'}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Instagram Link & Activity */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Instagram Link</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                        <Instagram className="w-4 h-4" />
                      </span>
                      <input
                        type="url"
                        name="instagramLink"
                        value={formData.instagramLink}
                        onChange={handleInputChange}
                        placeholder="instagram.com/profile"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Instagram Activity *</label>
                    <select
                      name="instagramActivity"
                      value={formData.instagramActivity}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                    >
                      <option value="inactive">None / Inactive</option>
                      <option value="semi_active">Semi-Active</option>
                      <option value="active">Highly Active</option>
                    </select>
                  </div>
                </div>

                {/* Google Maps Link & Status */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Google Maps Link</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <input
                        type="url"
                        name="googleMapsLink"
                        value={formData.googleMapsLink}
                        onChange={handleInputChange}
                        placeholder="https://maps.google.com/..."
                        className="w-full bg-slate-955 bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">GMB Listing Status *</label>
                    <select
                      name="googleMapsStatus"
                      value={formData.googleMapsStatus}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200"
                    >
                      <option value="none">No Listing</option>
                      <option value="unclaimed">Unclaimed / Basic</option>
                      <option value="claimed">Claimed & Optimized</option>
                    </select>
                  </div>
                </div>

                {/* Google Rating & WhatsApp Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Google Rating</label>
                      <span className="text-[10px] font-bold text-indigo-400">{formData.googleRating} ★</span>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="5.0"
                      step="0.1"
                      name="googleRating"
                      value={formData.googleRating}
                      onChange={(e) => handleRatingChange(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 mt-2"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-slate-950/50 p-2.5 rounded-xl border border-slate-850 self-end h-[34px]">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-semibold text-slate-350 leading-tight">WhatsApp?</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="isWhatsAppAvailable"
                        checked={formData.isWhatsAppAvailable}
                        onChange={handleInputChange}
                        className="sr-only peer"
                      />
                      <div className="w-8 h-4.5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-emerald-500"></div>
                    </label>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Audits & Notes</label>
                    {/* Small trigger detector */}
                    {['inactive', 'no posts', 'slow', 'missing', 'quiet'].some(kw => formData.notes.toLowerCase().includes(kw)) && (
                      <span className="text-[9px] font-bold text-teal-400 flex items-center animate-pulse">
                        <Sparkles className="w-3 h-3 mr-1" /> Low Social Presence Detected
                      </span>
                    )}
                  </div>
                  <textarea
                    name="notes"
                    rows="2"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="e.g. Website loads slowly. No posts on Instagram feed for 3 months."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-colors font-medium text-slate-200 placeholder-slate-600"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-500 hover:to-teal-400 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-glow-indigo flex items-center justify-center space-x-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Evaluate & Log Lead</span>
                </button>
              </form>
            </section>

            {/* Storage notice banner */}
            <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex items-start space-x-3 shadow-md hover:border-slate-750/50 transition-colors">
              <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl mt-0.5">
                <Database className="w-4 h-4" />
              </div>
              <div className="space-y-1 flex-grow">
                <h4 className="text-xs font-bold text-slate-200">💾 Local Data Storage Confirmation</h4>
                <p className="text-[10px] text-slate-400 leading-normal">
                  Your B Socio evaluation logs are saved strictly in your browser's <strong>Local Storage</strong>. Clearing your browser cache or site data will delete these logs. 
                  Please use the <strong>Export</strong> button to backup your leads database as a CSV file regularly.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Selected Scorecard & Leads History (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">

            {/* Focal Scorecard Card */}
            <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-5">
                <Sparkles className="w-4.5 h-4.5 text-indigo-400" />
                <h2 className="font-display font-bold text-base">
                  Active Lead Report: <span className="text-slate-400">{selectedLead ? selectedLead.businessName : 'Pending Form Input'}</span>
                </h2>
              </div>

              {selectedLead ? (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Gauge & Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    
                    {/* Score SVG circle (4 cols) */}
                    <div className="sm:col-span-4 flex flex-col items-center text-center">
                      <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="64" cy="64" r="54" strokeWidth="8" stroke="#1e293b" fill="transparent"></circle>
                          <circle 
                            cx="64" 
                            cy="64" 
                            r="54" 
                            strokeWidth="9" 
                            stroke={
                              selectedLead.priority === 'Hot' ? '#ef4444' : 
                              selectedLead.priority === 'Warm' ? '#f59e0b' : '#3b82f6'
                            } 
                            fill="transparent"
                            strokeDasharray="339"
                            strokeDashoffset={((100 - selectedLead.score) / 100) * 339}
                            strokeLinecap="round"
                            className="gauge-circle"
                          ></circle>
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-3xl font-extrabold font-display text-white">{selectedLead.score}</span>
                          <span className="text-[8px] text-slate-500 uppercase tracking-widest font-semibold">Points</span>
                        </div>
                      </div>

                      <div className="mt-3">
                        <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                          selectedLead.priority === 'Hot' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 
                          selectedLead.priority === 'Warm' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                          'bg-sky-500/10 text-sky-400 border-sky-500/20'
                        }`}>
                          <Flame className="w-3.5 h-3.5 fill-current" />
                          <span>{selectedLead.priority} Priority</span>
                        </span>
                      </div>
                    </div>

                    {/* Breakdown & Recommendations (8 cols) */}
                    <div className="sm:col-span-8 flex flex-col space-y-4">
                      
                      {/* Metric Values Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-950/60 p-3 rounded-xl border border-slate-850 text-[10px] sm:text-xs text-slate-400">
                        <div>
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-0.5">Country & City</span>
                          <span className="font-bold text-slate-200 capitalize">{selectedLead.city}, {selectedLead.country || 'India'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-0.5">Phone Number</span>
                          <span className="font-bold text-slate-200">{selectedLead.phoneNumber ? `${selectedLead.countryCode} ${selectedLead.phoneNumber}` : 'None'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-0.5">Created By</span>
                          <span className="font-bold text-slate-200 truncate block animate-pulse" title={selectedLead.createdBy}>{selectedLead.createdBy || 'Unknown'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-0.5">Website Status</span>
                          <span className="font-bold text-slate-200 capitalize">
                            {selectedLead.websiteStatus === 'none' ? 'No Website' : selectedLead.websiteStatus === 'poor' ? 'Poor/Outdated' : 'Good Website'}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-0.5">Google Rating</span>
                          <span className="font-bold text-slate-200">{selectedLead.googleRating} / 5.0 ★</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-0.5">Maps GMB Status</span>
                          <span className="font-bold text-slate-200 capitalize">
                            {selectedLead.googleMapsStatus === 'none' ? 'No Listing' : selectedLead.googleMapsStatus === 'unclaimed' ? 'Unclaimed' : 'Claimed & Opt'}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-0.5">Instagram Activity</span>
                          <span className="font-bold text-slate-200 capitalize">
                            {selectedLead.instagramActivity === 'inactive' ? 'None / Inactive' : selectedLead.instagramActivity === 'semi_active' ? 'Semi-Active' : 'Highly Active'}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-0.5">WhatsApp Setup</span>
                          <span className="font-bold text-slate-200">{selectedLead.isWhatsAppAvailable ? 'Active Support' : 'Not Connected'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block uppercase tracking-wider text-[8px] mb-0.5">Follow-Up Status</span>
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                            selectedLead.followUpStatus === 'New' ? 'bg-slate-800 text-slate-355 text-slate-300' :
                            selectedLead.followUpStatus === 'Contacted' ? 'bg-indigo-500/20 text-indigo-400' :
                            selectedLead.followUpStatus === 'Interested' ? 'bg-emerald-500/20 text-emerald-400' :
                            selectedLead.followUpStatus === 'Not Interested' ? 'bg-rose-500/20 text-rose-400' :
                            'bg-purple-500/20 text-purple-400'
                          }`}>
                            {selectedLead.followUpStatus || 'New'}
                          </span>
                        </div>
                      </div>

                      {/* Recommend service */}
                      <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/20">
                        <span className="text-indigo-400 font-extrabold uppercase tracking-widest text-[8px] block mb-0.5">B SOCIO PITCH RECOMMENDATION</span>
                        <h4 className="font-display font-extrabold text-sm text-slate-100">{selectedLead.recommendedService}</h4>
                      </div>
                    </div>
                  </div>

                  {/* Asset & Dynamic Contact Links */}
                  <div className="border-t border-slate-800/80 pt-4 flex flex-wrap gap-2.5">
                    {selectedLead.websiteLink ? (
                      <a href={selectedLead.websiteLink} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950 border border-slate-800 hover:border-indigo-500 rounded-lg text-slate-350 hover:text-indigo-400 transition-all text-[11px] font-semibold">
                        <Globe className="w-3.5 h-3.5" />
                        <span>Website</span>
                        <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                      </a>
                    ) : (
                      <span className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950/30 border border-slate-900 rounded-lg text-slate-650 text-[11px] font-semibold cursor-not-allowed">
                        <Globe className="w-3.5 h-3.5" />
                        <span>No Website Link</span>
                      </span>
                    )}

                    {selectedLead.instagramLink ? (
                      <a href={selectedLead.instagramLink} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950 border border-slate-800 hover:border-pink-500 rounded-lg text-slate-350 hover:text-pink-400 transition-all text-[11px] font-semibold">
                        <Instagram className="w-3.5 h-3.5" />
                        <span>Instagram</span>
                        <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                      </a>
                    ) : (
                      <span className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950/30 border border-slate-900 rounded-lg text-slate-655 text-slate-650 text-[11px] font-semibold cursor-not-allowed">
                        <Instagram className="w-3.5 h-3.5" />
                        <span>No Instagram</span>
                      </span>
                    )}

                    {selectedLead.googleMapsLink ? (
                      <a href={selectedLead.googleMapsLink} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950 border border-slate-800 hover:border-teal-500 rounded-lg text-slate-350 hover:text-teal-400 transition-all text-[11px] font-semibold">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Google Maps</span>
                        <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                      </a>
                    ) : (
                      <span className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950/30 border border-slate-900 rounded-lg text-slate-655 text-slate-650 text-[11px] font-semibold cursor-not-allowed">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>No Maps Link</span>
                      </span>
                    )}

                    {selectedLead.phoneNumber ? (
                      <div className="flex space-x-2">
                        <a href={`tel:${selectedLead.countryCode}${selectedLead.phoneNumber}`} className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950 border border-slate-800 hover:border-blue-500 rounded-lg text-slate-355 text-slate-300 hover:text-blue-400 transition-all text-[11px] font-semibold">
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call Lead</span>
                        </a>
                        {selectedLead.isWhatsAppAvailable && (
                          <a href={`https://wa.me/${(selectedLead.countryCode || '').replace('+', '')}${selectedLead.phoneNumber.replace(/\s+/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950 border border-slate-800 hover:border-emerald-500 rounded-lg text-slate-355 text-slate-300 hover:text-emerald-400 transition-all text-[11px] font-semibold">
                            <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                            <span>WhatsApp Chat</span>
                            <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                          </a>
                        )}
                      </div>
                    ) : (
                      <span className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950/30 border border-slate-900 rounded-lg text-slate-655 text-slate-650 text-[11px] font-semibold cursor-not-allowed">
                        <Phone className="w-3.5 h-3.5" />
                        <span>No Phone</span>
                      </span>
                    )}
                  </div>

                  {/* Generated DM Box */}
                  <div className="border-t border-slate-800/80 pt-4 flex flex-col space-y-2">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs gap-2">
                      <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] flex items-center space-x-1">
                        <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                        <span>AI Personalized Pitch Outreach DM</span>
                      </span>
                      
                      {/* Follow-Up Status Dropdown Editor */}
                      <div className="flex items-center space-x-1.5 bg-slate-950/50 px-2 py-1 rounded-lg border border-slate-850">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Status:</span>
                        <select
                          value={selectedLead.followUpStatus || 'New'}
                          onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                          className={`bg-slate-900 border rounded py-0.5 px-1.5 text-[10px] font-semibold focus:outline-none transition-colors ${
                            selectedLead.followUpStatus === 'New' ? 'border-slate-700 text-slate-300' :
                            selectedLead.followUpStatus === 'Contacted' ? 'border-indigo-500/40 text-indigo-400 bg-indigo-500/5' :
                            selectedLead.followUpStatus === 'Interested' ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/5' :
                            selectedLead.followUpStatus === 'Not Interested' ? 'border-rose-500/40 text-rose-400 bg-rose-500/5' :
                            'border-purple-500/40 text-purple-400 bg-purple-500/5'
                          }`}
                        >
                          <option value="New" className="bg-slate-900 text-slate-300">New</option>
                          <option value="Contacted" className="bg-slate-900 text-indigo-400">Contacted</option>
                          <option value="Interested" className="bg-slate-900 text-emerald-400">Interested</option>
                          <option value="Not Interested" className="bg-slate-900 text-rose-400">Not Interested</option>
                          <option value="Converted" className="bg-slate-900 text-purple-400">Converted</option>
                        </select>
                      </div>
                    </div>

                    <div className="relative bg-slate-950 border border-slate-850 p-3.5 rounded-xl text-slate-300 text-xs leading-relaxed font-medium">
                      <p className="pr-10 whitespace-pre-wrap">{selectedLead.generatedDM}</p>
                      
                      <button 
                        type="button" 
                        onClick={() => handleCopyDM(selectedLead.generatedDM)}
                        className={`absolute top-2.5 right-2.5 p-2 rounded-lg border transition-all ${
                          copiedState 
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                        }`}
                        title="Copy outreach text"
                      >
                        {copiedState ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-center pt-1 gap-2">
                      <span className="text-[10px] text-slate-500 font-medium leading-tight">Outreach DM is automatically customized based on deficits and country environment.</span>
                      <button 
                        type="button"
                        onClick={() => handleLoadLeadToForm(selectedLead)}
                        className="px-2.5 py-1 text-[9px] bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold rounded-lg border border-slate-700/50 transition-colors uppercase shrink-0"
                      >
                        Edit Inputs
                      </button>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="h-12 w-12 bg-slate-950 rounded-full flex items-center justify-center border border-slate-850 text-slate-600 mb-3 animate-pulse">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-xs text-slate-450">No Evaluation Loaded</h4>
                  <p className="text-[10px] text-slate-650 max-w-xs mt-1">Submit the lead intake form or select a logged record from history database below to review scorecard analytics.</p>
                </div>
              )}
            </section>

            {/* History Table Log */}
            <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col space-y-4">
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-3 gap-3">
                <div className="flex items-center space-x-2">
                  <h2 className="font-display font-bold text-base">Leads History Log</h2>
                  <span className="bg-slate-950 text-slate-400 border border-slate-800 px-2 py-0.5 rounded-full text-[10px] font-bold">
                    {filteredLeads.length} leads
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button 
                    type="button" 
                    onClick={handleLoadSeedData}
                    className="p-1 px-2 text-[10px] bg-slate-950 hover:bg-slate-800 text-slate-350 hover:text-white rounded-lg border border-slate-805 border-slate-800 transition-colors flex items-center space-x-1"
                  >
                    <Database className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Load Demo</span>
                  </button>
                  <button 
                    type="button" 
                    onClick={handleExportCSV}
                    className="p-1 px-2 text-[10px] bg-slate-950 hover:bg-slate-850 text-slate-350 hover:text-emerald-400 rounded-lg border border-slate-805 border-slate-800 transition-colors flex items-center space-x-1"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-450" />
                    <span>Export</span>
                  </button>
                  <button 
                    type="button" 
                    onClick={handleClearAll}
                    className="p-1 px-2 text-[10px] bg-rose-950/20 hover:bg-rose-900/30 text-rose-400 rounded-lg border border-rose-900/30 transition-colors flex items-center space-x-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All</span>
                  </button>
                </div>
              </div>
                 {/* Filters toolbar */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 bg-slate-950/50 p-3 rounded-xl border border-slate-850 text-[10px] sm:text-xs">
                {/* Search */}
                <div className="col-span-2 md:col-span-1 relative">
                  <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-650 pointer-events-none">
                    <Search className="w-3.5 h-3.5 text-slate-500" />
                  </span>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search name, city, creator..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg py-1.5 pl-8 pr-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                {/* Country Filter */}
                <div className="flex items-center space-x-2">
                  <span className="text-slate-550 text-slate-500 font-semibold uppercase tracking-wider text-[9px]">Country:</span>
                  <select
                    value={filterCountry}
                    onChange={(e) => setFilterCountry(e.target.value)}
                    className="flex-grow bg-slate-900 border border-slate-800 rounded-lg py-1.5 px-2 text-xs text-slate-300 focus:outline-none font-medium"
                  >
                    <option value="All">All Countries</option>
                    <option value="India">India</option>
                    <option value="Morocco">Morocco</option>
                    <option value="International">International</option>
                  </select>
                </div>

                {/* Follow Up Status Filter */}
                <div className="flex items-center space-x-2">
                  <span className="text-slate-550 text-slate-500 font-semibold uppercase tracking-wider text-[9px]">Status:</span>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="flex-grow bg-slate-900 border border-slate-800 rounded-lg py-1.5 px-2 text-xs text-slate-300 focus:outline-none font-medium"
                  >
                    <option value="All">All Statuses</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Interested">Interested</option>
                    <option value="Not Interested">Not Interested</option>
                    <option value="Converted">Converted</option>
                  </select>
                </div>

                {/* Priority */}
                <div className="flex items-center space-x-2">
                  <span className="text-slate-500 font-semibold uppercase tracking-wider text-[9px]">Priority:</span>
                  <select
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    className="flex-grow bg-slate-900 border border-slate-800 rounded-lg py-1.5 px-2 text-xs text-slate-300 focus:outline-none font-medium"
                  >
                    <option value="All">All Priority</option>
                    <option value="Hot">Hot</option>
                    <option value="Warm">Warm</option>
                    <option value="Cold">Cold</option>
                  </select>
                </div>

                {/* Category */}
                <div className="flex items-center space-x-2">
                  <span className="text-slate-500 font-semibold uppercase tracking-wider text-[9px]">Category:</span>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="flex-grow bg-slate-900 border border-slate-800 rounded-lg py-1.5 px-2 text-xs text-slate-300 focus:outline-none font-medium"
                  >
                    <option value="All">All Category</option>
                    <option value="Cafe">Cafe</option>
                    <option value="Gym">Gym</option>
                    <option value="Retail">Retail</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="Local Service">Local Service</option>
                  </select>
                </div>
              </div>

              {/* Grid / List output */}
              <div className="max-h-80 overflow-y-auto border border-slate-850 rounded-xl">
                {filteredLeads.length > 0 ? (
                  <div className="divide-y divide-slate-850">
                    {filteredLeads.map((lead) => (
                      <div 
                        key={lead.id}
                        onClick={() => setSelectedLead(lead)}
                        className={`p-3.5 flex items-center justify-between hover:bg-slate-850/40 cursor-pointer transition-colors ${
                          selectedLead && selectedLead.id === lead.id ? 'bg-slate-850/60' : ''
                        }`}
                      >
                        <div className="space-y-1 pr-4 truncate">
                          <h4 className="font-bold text-xs sm:text-sm text-slate-100 truncate">{lead.businessName}</h4>
                          <div className="flex items-center space-x-2 text-[9px] text-slate-500 font-semibold tracking-wider uppercase">
                            <span>{lead.category}</span>
                            <span>•</span>
                            <span>{lead.city}, {lead.country || 'India'}</span>
                            <span>•</span>
                            <span>By: {lead.createdBy || 'System'}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 flex-shrink-0">
                          {/* Score and priority */}
                          <div className="text-right">
                            <span className="font-extrabold text-xs text-slate-200 block">{lead.score}/100</span>
                            <div className="flex items-center justify-end space-x-1.5">
                              <span className={`inline-block px-1 py-0.2 rounded text-[7px] font-bold uppercase tracking-wider border ${
                                lead.followUpStatus === 'New' ? 'bg-slate-900 text-slate-400 border-slate-800' :
                                lead.followUpStatus === 'Contacted' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                                lead.followUpStatus === 'Interested' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                lead.followUpStatus === 'Not Interested' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                                'bg-purple-500/10 text-purple-400 border-purple-500/20'
                              }`}>
                                {lead.followUpStatus || 'New'}
                              </span>
                              <span className={`text-[8px] font-bold uppercase tracking-widest ${
                                lead.priority === 'Hot' ? 'text-rose-400' : 
                                lead.priority === 'Warm' ? 'text-amber-400' : 'text-sky-400'
                              }`}>
                                {lead.priority}
                              </span>
                            </div>
                          </div>

                          <ChevronRight className="w-4 h-4 text-slate-650 text-slate-500" />
                          
                          <button 
                            type="button" 
                            onClick={(e) => handleDeleteLead(lead.id, e)}
                            className="p-1.5 hover:bg-rose-950/20 text-slate-500 hover:text-rose-400 rounded-lg transition-colors"
                            title="Delete Lead"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 px-4 text-center">
                    <AlertCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                    <h4 className="font-bold text-xs text-slate-400">No matching leads found</h4>
                    <p className="text-[9px] text-slate-500 mt-0.5">Try widening your search terms or filters.</p>
                  </div>
                )}
              </div>

            </section>

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-805 border-slate-800 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-display font-extrabold text-slate-350">B SOCIO</span>
            <span>© 2026. Automated outreach platform.</span>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-400 transition-colors">Support Portal</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
