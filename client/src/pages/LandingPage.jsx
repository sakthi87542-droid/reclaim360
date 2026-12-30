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
    <div className="min-h-screen bg-[#0B0B0D] text-[#FFFFFF]">
      {/* Minimal Cinematic Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#3A3A3A] bg-[#0B0B0D]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/">
            <Logo light />
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-xs font-medium uppercase tracking-[0.14em] text-[#A6A6A6]">
            <a href="#home" className="transition hover:text-white">Home</a>
            <a href="#how-it-works" className="transition hover:text-white">How It Works</a>
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#institutions" className="transition hover:text-white">Institutions</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <Link to={dashboardHome} className="btn-primary text-xs uppercase tracking-[0.12em]">
                Dashboard <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-secondary text-xs uppercase tracking-[0.12em]">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-xs uppercase tracking-[0.12em]">
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-lg border border-[#3A3A3A] p-2 text-[#D9D9D9] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-[#3A3A3A] bg-[#202124] px-4 py-5 space-y-3 lg:hidden">
            {['Home', 'How It Works', 'Features', 'Institutions', 'About', 'Contact'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#D9D9D9] hover:text-white"
              >
                {l}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-3 border-t border-[#3A3A3A]">
              {user ? (
                <Link to={dashboardHome} className="btn-primary w-full">Open Dashboard</Link>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary w-full">Login</Link>
                  <Link to="/register" className="btn-primary w-full">Get Started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden py-24 sm:py-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12), transparent 45%), radial-gradient(circle at 80% 70%, rgba(166,166,166,0.10), transparent 50%)',
          }}
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3A3A3A] bg-[#202124] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#D9D9D9]">
              <Sparkles className="h-3 w-3 text-[#A6A6A6]" />
              AI-Powered Chain-of-Custody Network
            </div>
            <h1 className="mt-8 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              Lost Something?
              <br />
              <span className="font-semibold text-[#D9D9D9]">Let&apos;s Bring It Back.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg font-light text-[#A6A6A6] leading-relaxed">
              An intelligent lost-and-found network connecting belongings with their rightful owners through AI-powered matching, secure verification, and transparent digital tracking.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to={user ? '/dashboard/report-lost' : '/register'} className="btn-primary px-7 py-3.5 text-xs uppercase tracking-[0.14em]">
                Report Lost Item
              </Link>
              <Link to={user ? '/dashboard/report-found' : '/register'} className="btn-navy px-7 py-3.5 text-xs uppercase tracking-[0.14em]">
                Report Found Item
              </Link>
              <Link to={user ? '/dashboard/browse' : '/browse'} className="btn-secondary px-7 py-3.5 text-xs uppercase tracking-[0.14em]">
                <Search className="h-3.5 w-3.5" /> Explore Platform
              </Link>
            </div>
          </motion.div>

          {/* Architectural Hero Journey Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#3A3A3A] bg-[#202124] p-7 sm:p-8 space-y-4 shadow-soft">
              <div className="flex items-center justify-between border-b border-[#3A3A3A] pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A6A6A6]">
                  Chain-of-Custody Journey
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3A3A3A] bg-[#292929] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  Audit Verified
                </span>
              </div>

              {[
                { label: 'Item Discovered & Tagged', sub: 'Central Library 2nd Floor · 17:10', icon: Upload },
                { label: 'AI Match Recommended', sub: '92% attribute & description match', icon: Sparkles },
                { label: 'Ownership Verified', sub: 'Private security Q&A approved by staff', icon: ShieldCheck },
                { label: 'QR Handover Complete', sub: 'One-time token invalidated on pickup', icon: CheckCircle2 },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.label}
                    className="flex items-center gap-4 rounded-xl border border-[#3A3A3A] bg-[#292929] p-4 transition-colors duration-300 hover:border-[#707070]"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                        i === 3
                          ? 'border-white bg-white text-[#0B0B0D]'
                          : 'border-[#3A3A3A] bg-[#0B0B0D] text-[#D9D9D9]'
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-white">{step.label}</p>
                      <p className="text-xs text-[#A6A6A6] truncate">{step.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Statistics */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Total Items Reported', value: stats.totalItemsReported },
            { label: 'Items Recovered', value: stats.itemsRecovered },
            { label: 'Registered Institutions', value: stats.registeredInstitutions },
            { label: 'Active Users', value: stats.activeUsers },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-[#3A3A3A] bg-[#202124] p-7 text-center transition-colors duration-300 hover:border-[#707070]"
            >
              <p className="text-3xl sm:text-4xl font-light tracking-tight text-white">
                {s.value}
              </p>
              <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#A6A6A6]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-[#3A3A3A] bg-[#202124] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6A6A6]">
              How It Works
            </span>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-white sm:text-4xl">
              Four Steps to <span className="font-semibold">Verified Recovery</span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-2xl border border-[#3A3A3A] bg-[#292929] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#707070]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#3A3A3A] bg-[#0B0B0D] text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <span className="text-2xl font-light tracking-widest text-[#707070]">{step.num}</span>
                  </div>
                  <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-light text-[#D9D9D9] leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6A6A6]">
            Platform Capabilities
          </span>
          <h2 className="mt-3 text-3xl font-light tracking-tight text-white sm:text-4xl">
            Engineered for <span className="font-semibold">Precision & Trust</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-[#3A3A3A] bg-[#202124] p-6 transition-all duration-300 hover:border-[#707070] hover:bg-[#292929]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3A3A3A] bg-[#0B0B0D] text-[#D9D9D9]">
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 text-sm font-semibold tracking-wide text-white">{f.title}</h3>
                <p className="mt-2 text-xs font-light text-[#A6A6A6] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Institutions Section */}
      <section id="institutions" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <div className="rounded-3xl border border-[#3A3A3A] bg-[#202124] p-8 sm:p-14 shadow-soft">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#3A3A3A] bg-[#292929] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#D9D9D9]">
                <Building2 className="h-3.5 w-3.5 text-[#A6A6A6]" /> For Institutions
              </div>
              <h2 className="mt-5 text-3xl font-light tracking-tight text-white sm:text-4xl">
                Modernise Lost Property Operations <span className="font-semibold">Across Every Campus</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base font-light text-[#D9D9D9] leading-relaxed">
                Universities, colleges, corporate offices, hospitals, and transport hubs use ReClaim 360 to manage intake inventory, review confidential ownership claims, log tamper-evident custody transfers, and coordinate inter-institution handovers.
              </p>
              <button
                onClick={() => setInstModalOpen(true)}
                className="btn-primary mt-8 px-7 py-3.5 text-xs uppercase tracking-[0.14em]"
              >
                Register Your Institution <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {['Universities & Colleges', 'Corporate Offices', 'Transport Hubs', 'Public Venues'].map((t) => (
                <div
                  key={t}
                  className="rounded-2xl border border-[#3A3A3A] bg-[#292929] p-6 transition-colors duration-300 hover:border-[#707070]"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#D9D9D9]" strokeWidth={1.5} />
                  <p className="mt-4 text-sm font-medium text-white">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About & Contact */}
      <section id="about" className="border-t border-[#3A3A3A] bg-[#202124] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6A6A6]">
              About ReClaim 360
            </span>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-white">
              Accountability From <span className="font-semibold">Discovery to Handover</span>
            </h2>
            <p className="mt-5 text-sm font-light text-[#D9D9D9] leading-relaxed">
              ReClaim 360 replaces fragmented paper logbooks and unverified messaging threads with a unified, auditable digital network. Every custody event carries a server-generated timestamp, unique event ID, and SHA-256 hash link.
            </p>
            <div className="mt-7 space-y-3 text-sm font-light text-[#D9D9D9]">
              <p className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#A6A6A6]" strokeWidth={1.6} /> AI recommends matches — humans verify ownership
              </p>
              <p className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#A6A6A6]" strokeWidth={1.6} /> Append-only digital chain of custody
              </p>
              <p className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#A6A6A6]" strokeWidth={1.6} /> Multi-institution role-based access control
              </p>
            </div>
          </div>

          <div id="contact" className="lg:col-span-7">
            <form
              onSubmit={handleContactSubmit}
              className="rounded-2xl border border-[#3A3A3A] bg-[#292929] p-7 sm:p-9 space-y-5"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Contact Us</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              <button disabled={submitting} type="submit" className="btn-primary text-xs uppercase tracking-[0.14em] px-6 py-3">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-28 text-center">
        <h2 className="text-3xl font-light tracking-tight text-white sm:text-5xl">
          Every Lost Item Deserves a <span className="font-semibold">Second Chance.</span>
        </h2>
        <p className="mt-4 text-sm sm:text-base font-light text-[#A6A6A6]">
          Join the ReClaim 360 network and recover belongings faster with complete transparency.
        </p>
        <div className="mt-10">
          <Link to="/register" className="btn-primary px-9 py-4 text-xs uppercase tracking-[0.16em]">
            Start Your Recovery Journey <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#3A3A3A] bg-[#0B0B0D] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <Logo light size="sm" />
          <div className="flex flex-wrap justify-center gap-7 text-[11px] font-medium uppercase tracking-[0.14em] text-[#A6A6A6]">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#how-it-works" className="hover:text-white transition">How It Works</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
            <span className="cursor-default text-[#707070]">Privacy Policy</span>
            <span className="cursor-default text-[#707070]">Terms</span>
          </div>
          <p className="text-xs text-[#707070]">© {new Date().getFullYear()} ReClaim 360</p>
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
                  <option key={t.value} value={t.value}>{t.label}</option>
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
            <button disabled={submitting} type="submit" className="btn-primary">
              Submit Application
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
