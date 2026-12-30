import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ShieldCheck,
  QrCode,
  Building2,
  ArrowRight,
  Menu,
  X,
  Search,
  FileSearch,
  Link2,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Upload,
  Lock,
  ArrowLeftRight,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Logo } from '../components/ui/Logo';
import { Modal } from '../components/ui/Modal';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { INSTITUTION_TYPES } from '../lib/constants';

export function LandingPage() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [stats, setStats] = useState({
    totalItemsReported: 0,
    itemsRecovered: 0,
    registeredInstitutions: 0,
    activeUsers: 0,
  });
  const [instModalOpen, setInstModalOpen] = useState(false);
  const [instForm, setInstForm] = useState({
    name: '',
    type: 'university',
    address: '',
    city: '',
    contactEmail: '',
    contactNumber: '',
    description: '',
  });
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api
      .get('/public/stats')
      .then((res) => setStats(res.data))
      .catch(() => {});
  }, []);

  const dashboardHome =
    user?.role === 'admin' ? '/admin' : user?.role === 'staff' ? '/staff' : '/dashboard';

  const handleInstSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/public/institutions/register', instForm);
      toast.success('Institution registration request submitted!');
      setInstModalOpen(false);
      setInstForm({
        name: '',
        type: 'university',
        address: '',
        city: '',
        contactEmail: '',
        contactNumber: '',
        description: '',
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/public/contact', contactForm);
      toast.success('Message sent! Our team will reach out shortly.');
      setContactForm({ name: '', email: '', organization: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send message.');
    } finally {
      setSubmitting(false);
    }
  };

  const steps = [
    {
      num: '01',
      title: 'REPORT',
      desc: 'Users report lost or found belongings with photographs, categories, dates, and locations.',
      icon: Upload,
    },
    {
      num: '02',
      title: 'MATCH',
      desc: 'Google Gemini AI analyses reports and attributes to recommend potential matches.',
      icon: Sparkles,
    },
    {
      num: '03',
      title: 'VERIFY',
      desc: 'Owners submit confidential claims answered with private identifying questions.',
      icon: ShieldCheck,
    },
    {
      num: '04',
      title: 'RECOVER',
      desc: 'Authorised staff complete secure handovers using a one-time QR collection code.',
      icon: QrCode,
    },
  ];

  const features = [
    {
      title: 'AI-Powered Image Matching',
      desc: 'Gemini vision and attribute analysis compares photos and visual cues across reports.',
      icon: Sparkles,
    },
    {
      title: 'Intelligent Description Matching',
      desc: 'Semantic text matching detects overlapping brand, colour, location, and context details.',
      icon: FileSearch,
    },
    {
      title: 'Secure Ownership Verification',
      desc: 'Private verification questions and supporting evidence stay hidden from public listings.',
      icon: Lock,
    },
    {
      title: 'Digital Chain of Custody',
      desc: 'Append-only, hash-chained audit history tracks every handoff from discovery to return.',
      icon: Link2,
    },
    {
      title: 'Institution-to-Institution Transfer',
      desc: 'Coordinate verified transfers across campuses, transit hubs, and corporate offices.',
      icon: ArrowLeftRight,
    },
    {
      title: 'QR-Based Secure Handover',
      desc: 'One-time expiring collection tokens prevent reuse and expose zero private user data.',
      icon: QrCode,
    },
    {
      title: 'Fraud Detection Indicators',
      desc: 'Rule-based risk signals flag unusual claim velocity for human staff review.',
      icon: AlertTriangle,
    },
    {
      title: 'Real-Time Notifications',
      desc: 'Instant Socket.io alerts for AI matches, claim decisions, custody updates, and QR codes.',
      icon: Bell,
    },
  ];

  return (
    <div className="full-dark-canvas relative min-h-screen w-full text-white overflow-x-clip">
      {/* Subtle Full-Bleed Geometric Grid Overlay */}
      <div className="cyber-grid pointer-events-none fixed inset-0 opacity-40" />

      {/* Full-Width Transparent Navigation Bar (No Box) */}
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0B0B0D]/80 backdrop-blur-md">
        <div className="flex h-16 sm:h-20 w-full items-center justify-between px-6 sm:px-10 lg:px-14">
          <Link to="/">
            <Logo light />
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.16em] text-white">
            <a href="#home" className="relative py-1 transition hover:text-[#A6A6A6] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all hover:after:w-full">Home</a>
            <a href="#how-it-works" className="relative py-1 transition hover:text-[#A6A6A6] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all hover:after:w-full">How It Works</a>
            <a href="#features" className="relative py-1 transition hover:text-[#A6A6A6] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all hover:after:w-full">Features</a>
            <a href="#institutions" className="relative py-1 transition hover:text-[#A6A6A6] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all hover:after:w-full">Institutions</a>
            <a href="#about" className="relative py-1 transition hover:text-[#A6A6A6] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all hover:after:w-full">About</a>
            <a href="#contact" className="relative py-1 transition hover:text-[#A6A6A6] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all hover:after:w-full">Contact</a>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <Link to={dashboardHome} className="btn-white text-xs uppercase tracking-[0.14em] py-2.5 px-5">
                Dashboard <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:text-[#A6A6A6]"
                >
                  Login
                </Link>
                <Link to="/register" className="btn-white text-xs uppercase tracking-[0.14em] py-2.5 px-5">
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="p-2 text-white lg:hidden"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Full-Width Mobile Nav */}
        {menuOpen && (
          <div className="border-t border-white/20 bg-[#1A1010]/95 px-6 py-5 space-y-3 lg:hidden">
            {['Home', 'How It Works', 'Features', 'Institutions', 'About', 'Contact'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:text-[#A6A6A6]"
              >
                {l}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-3 border-t border-white/20">
              {user ? (
                <Link to={dashboardHome} className="btn-white w-full">Open Dashboard</Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="inline-flex w-full items-center justify-center border border-white/40 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white"
                  >
                    Login
                  </Link>
                  <Link to="/register" className="btn-white w-full">Get Started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Seamless Full-Bleed Hero Section */}
      <section id="home" className="relative w-full border-b border-white/20 px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-white/90">
              <ShieldCheck className="h-4 w-4 text-white" />
              AI-Powered Chain-of-Custody Network
            </p>

            <h1 className="mt-5 font-display text-5xl font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl leading-[1.02]">
              Lost Something?
              <br />
              <span className="text-[#A6A6A6]">Let&apos;s Bring It Back.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/90 leading-relaxed">
              An intelligent lost-and-found security network connecting belongings with their rightful owners through AI-powered matching, confidential verification, and tamper-evident digital tracking.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to={user ? '/dashboard/report-lost' : '/register'}
                className="btn-white text-xs uppercase tracking-[0.14em]"
              >
                Report Lost Item <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={user ? '/dashboard/report-found' : '/register'}
                className="btn-navy text-xs uppercase tracking-[0.14em]"
              >
                Report Found Item
              </Link>
              <Link
                to={user ? '/dashboard/browse' : '/browse'}
                className="btn-secondary text-xs uppercase tracking-[0.14em]"
              >
                <Search className="h-3.5 w-3.5" /> Explore Platform
              </Link>
            </div>
          </motion.div>

          {/* Integrated Live Custody Telemetry (No Floating Card Box) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 lg:border-l lg:border-white/25 lg:pl-10"
          >
            <div className="flex items-center justify-between border-b border-white/25 pb-3 mb-2">
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                Live Custody Telemetry
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                Audit Verified
              </span>
            </div>

            <div className="divide-y divide-white/20">
              {[
                { label: 'Item Discovered & Tagged', sub: 'Central Library 2nd Floor · 17:10', icon: Upload },
                { label: 'AI Match Recommended', sub: '92% attribute & description match', icon: Sparkles },
                { label: 'Ownership Verified', sub: 'Private security Q&A approved', icon: ShieldCheck },
                { label: 'QR Handover Complete', sub: 'One-time token invalidated on pickup', icon: CheckCircle2 },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.label}
                    className="flex items-center gap-4 py-4 transition hover:pl-2"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-white" strokeWidth={1.75} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-white">{step.label}</p>
                      <p className="text-xs text-[#D9D9D9] truncate">{step.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Seamless Full-Width Statistics Strip */}
      <section className="relative w-full border-b border-white/20">
        <div className="grid w-full grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/20">
          {[
            { label: 'Total Items Reported', value: stats.totalItemsReported },
            { label: 'Items Recovered', value: stats.itemsRecovered },
            { label: 'Registered Institutions', value: stats.registeredInstitutions },
            { label: 'Active Users', value: stats.activeUsers },
          ].map((s) => (
            <div key={s.label} className="px-6 py-10 sm:px-10 text-center">
              <p className="font-display text-4xl sm:text-5xl font-bold text-white">
                {s.value}
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9D9D9]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Seamless How It Works */}
      <section id="how-it-works" className="relative w-full border-b border-white/20 px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/20 pb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
              How It Works
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Four Steps to Verified Recovery
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#D9D9D9]">
            From initial discovery report to one-time QR handover, every action is cryptographically timestamped.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/20">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0 transition hover:bg-black/10">
                <div className="flex items-center justify-between">
                  <Icon className="h-6 w-6 text-white" strokeWidth={1.75} />
                  <span className="font-display text-3xl font-bold text-white/40">{step.num}</span>
                </div>
                <h3 className="mt-5 font-display text-base font-bold uppercase tracking-[0.16em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#D9D9D9] leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Seamless Features Grid */}
      <section id="features" className="relative w-full border-b border-white/20 px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
        <div className="mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
            Security & Capabilities
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Engineered for Trust, Speed & Control
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/20">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="border-b border-white/15 py-7 sm:px-5 lg:border-r lg:[&:nth-child(4n)]:border-r-0 transition hover:bg-black/15"
              >
                <Icon className="h-5 w-5 text-white" strokeWidth={1.75} />
                <h3 className="mt-4 font-display text-base font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-xs text-[#D9D9D9] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Seamless Institutions Band */}
      <section id="institutions" className="relative w-full border-b border-white/20 px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
              <Building2 className="h-4 w-4" /> For Institutions & Organisations
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white">
              Modernise Lost Property Operations Across Every Campus & Hub
            </h2>
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#D9D9D9] leading-relaxed">
              Universities, colleges, corporate offices, hospitals, and transport hubs use ReClaim 360 to manage intake inventory, review confidential ownership claims, log tamper-evident custody transfers, and coordinate inter-institution handovers.
            </p>
            <button
              onClick={() => setInstModalOpen(true)}
              className="btn-white mt-7 text-xs uppercase tracking-[0.14em]"
            >
              Register Your Institution <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="lg:col-span-5 divide-y divide-white/20 border-t border-white/20">
            {['Universities & Colleges', 'Corporate Offices', 'Transport Hubs', 'Public Venues'].map((t) => (
              <div key={t} className="flex items-center justify-between py-4 text-sm font-semibold text-white">
                <span>{t}</span>
                <CheckCircle2 className="h-4 w-4 text-white/80" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seamless About & Contact Band */}
      <section id="about" className="relative w-full border-b border-white/20 px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
              About ReClaim 360
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Accountability From Discovery to Handover
            </h2>
            <p className="mt-4 text-sm text-[#D9D9D9] leading-relaxed">
              ReClaim 360 replaces fragmented paper logbooks and unverified messaging threads with a unified, auditable digital network. Every custody event carries a server-generated timestamp, unique event ID, and SHA-256 hash link.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-white">
              <p className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-white" /> AI recommends matches — humans verify ownership
              </p>
              <p className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-white" /> Append-only digital chain of custody
              </p>
              <p className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-white" /> Multi-institution role-based access control
              </p>
            </div>
          </div>

          <div id="contact" className="lg:col-span-7 lg:border-l lg:border-white/20 lg:pl-12">
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Contact Us</h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="label-text">Your Name</label>
                  <input
                    required
                    className="input-field"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Ananya Sharma"
                  />
                </div>
                <div>
                  <label className="label-text">Email</label>
                  <input
                    required
                    type="email"
                    className="input-field"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="you@institution.edu"
                  />
                </div>
              </div>
              <div>
                <label className="label-text">Institution / Organisation (Optional)</label>
                <input
                  className="input-field"
                  value={contactForm.organization}
                  onChange={(e) => setContactForm({ ...contactForm, organization: e.target.value })}
                  placeholder="National Institute of Technology"
                />
              </div>
              <div>
                <label className="label-text">Message</label>
                <textarea
                  required
                  rows={3}
                  className="input-field"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Tell us how your campus or organisation plans to use ReClaim 360..."
                />
              </div>
              <button disabled={submitting} type="submit" className="btn-white text-xs uppercase tracking-[0.14em] px-7">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Final Full-Bleed CTA */}
      <section className="relative w-full border-b border-white/15 px-6 sm:px-10 lg:px-14 py-20 text-center">
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
          Every Lost Item Deserves a Second Chance.
        </h2>
        <p className="mt-4 text-base text-[#D9D9D9]">
          Join the ReClaim 360 network and recover belongings faster with complete transparency.
        </p>
        <div className="mt-8">
          <Link to="/register" className="btn-white px-9 py-4 text-xs uppercase tracking-[0.16em]">
            Start Your Recovery Journey <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Full-Width Footer */}
      <footer className="relative w-full px-6 sm:px-10 lg:px-14 py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Logo light size="sm" />
          <div className="flex flex-wrap justify-center gap-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9D9D9]">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#how-it-works" className="hover:text-white transition">How It Works</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
            <span className="cursor-default text-white/50">Privacy Policy</span>
            <span className="cursor-default text-white/50">Terms</span>
          </div>
          <p className="text-xs text-white/55">© {new Date().getFullYear()} ReClaim 360</p>
        </div>
      </footer>

      {/* Institution Registration Modal */}
      <Modal
        open={instModalOpen}
        onClose={() => setInstModalOpen(false)}
        title="Register Your Institution"
        subtitle="Applications are reviewed by the ReClaim 360 central administration team."
      >
        <form onSubmit={handleInstSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Institution Name</label>
              <input
                required
                className="input-field"
                value={instForm.name}
                onChange={(e) => setInstForm({ ...instForm, name: e.target.value })}
              />
            </div>
            <div>
              <label className="label-text">Institution Type</label>
              <select
                className="input-field"
                value={instForm.type}
                onChange={(e) => setInstForm({ ...instForm, type: e.target.value })}
              >
                {INSTITUTION_TYPES.map((t) => (
                  <option key={t.value} value={t.value} className="bg-[#0B0B0D] text-white">{t.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Contact Email</label>
              <input
                required
                type="email"
                className="input-field"
                value={instForm.contactEmail}
                onChange={(e) => setInstForm({ ...instForm, contactEmail: e.target.value })}
              />
            </div>
            <div>
              <label className="label-text">Contact Number</label>
              <input
                required
                className="input-field"
                value={instForm.contactNumber}
                onChange={(e) => setInstForm({ ...instForm, contactNumber: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Address</label>
              <input
                required
                className="input-field"
                value={instForm.address}
                onChange={(e) => setInstForm({ ...instForm, address: e.target.value })}
              />
            </div>
            <div>
              <label className="label-text">City</label>
              <input
                className="input-field"
                value={instForm.city}
                onChange={(e) => setInstForm({ ...instForm, city: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="label-text">Description</label>
            <textarea
              rows={2}
              className="input-field"
              value={instForm.description}
              onChange={(e) => setInstForm({ ...instForm, description: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setInstModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button disabled={submitting} type="submit" className="btn-white">
              Submit Application
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
