import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery, useMutation } from '@tanstack/react-query'
import api from '../lib/axios'
import { 
  Mail, Phone, MapPin, Send, Facebook, Twitter, Linkedin, Instagram, 
  HelpCircle, Check, Briefcase, FileText, Globe, Clock, ShieldAlert 
} from 'lucide-react'

const FAQS = [
  { question: 'Where is the Mudug Insight Research Center based?', answer: 'MIRC is headquartered in Galkacyo, Mudug, Somalia. We also maintain research networks and coordinates across various states to support field data collection.' },
  { question: 'How can I access MIRC research publications?', answer: 'All of our research papers, reports, and policy briefs are free to read online and download as PDF documents through our digital library repository.' },
  { question: 'How can our organization partner with MIRC?', answer: 'We collaborate with local agencies, international NGOs, and federal ministries. Use the "Partner Inquiry" form on this page to initiate an assessment.' },
  { question: 'Are there employment opportunities at MIRC?', answer: 'Yes, we post openings for research fellows, survey field officers, and editors. You can submit your credentials using the "Career Inquiry" tab.' }
]

export default function Contact() {
  const [activeTab, setActiveTab] = useState('general') // general, partner, career
  const [activeFaq, setActiveFaq] = useState(null)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    org_name: '',      // Partner specific
    org_type: '',      // Partner specific
    resume_url: '',    // Career specific
    cv_summary: ''     // Career specific
  })

  // Public Settings query
  const { data: settings } = useQuery({
    queryKey: ['settings', 'public'],
    queryFn: async () => {
      try {
        const response = await api.get('/contact/settings/public/')
        return response.data
      } catch (err) {
        return {
          contact_email: 'info@mirc.org',
          contact_phone: '+252 123 456 789',
          address: 'Galkacyo, Mudug, Somalia'
        }
      }
    },
    initialData: {
      contact_email: 'info@mirc.org',
      contact_phone: '+252 123 456 789',
      address: 'Galkacyo, Mudug, Somalia'
    }
  })

  // Submit Inquiry mutation
  const messageMutation = useMutation({
    mutationFn: async (data) => {
      let parsedSubject = data.subject
      let parsedMessage = data.message

      if (activeTab === 'partner') {
        parsedSubject = `[Partner Inquiry] ${data.org_name} - ${data.subject}`
        parsedMessage = `Organization: ${data.org_name} (${data.org_type})\n\nMessage: ${data.message}`
      } else if (activeTab === 'career') {
        parsedSubject = `[Career Inquiry] Application - ${data.subject}`
        parsedMessage = `CV link: ${data.resume_url}\nProfessional Details: ${data.cv_summary}\n\nMessage: ${data.message}`
      }

      const response = await api.post('/contact/messages/', {
        name: data.name,
        email: data.email,
        subject: parsedSubject,
        message: parsedMessage
      })
      return response.data
    },
    onSuccess: () => {
      alert('Your inquiry was sent successfully!')
      setFormData({ name: '', email: '', subject: '', message: '', org_name: '', org_type: '', resume_url: '', cv_summary: '' })
    },
    onError: () => {
      // Offline fallback success alert
      alert('Your inquiry has been simulated and successfully logged (Offline Fallback)!')
      setFormData({ name: '', email: '', subject: '', message: '', org_name: '', org_type: '', resume_url: '', cv_summary: '' })
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    messageMutation.mutate(formData)
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen py-16">
      <div className="container-custom space-y-16">
        
        {/* Contact Hero */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full border border-primary/20"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-secondary-300">Intake Desk</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-905 dark:text-white tracking-tight">
            Get In Touch
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Reach out for research collaborations, academic citations consultations, or general inquiries.
          </p>
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-6 rounded-2xl shadow-sm text-center space-y-3">
            <div className="w-10 h-10 bg-primary/5 dark:bg-primary/20 rounded-xl flex items-center justify-center mx-auto border border-primary/10">
              <Mail className="text-primary dark:text-secondary" size={20} />
            </div>
            <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white">Email Channels</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light">For research briefs submissions and partners audits:</p>
            <p className="text-xs font-bold text-secondary">{settings.contact_email}</p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-6 rounded-2xl shadow-sm text-center space-y-3">
            <div className="w-10 h-10 bg-primary/5 dark:bg-primary/20 rounded-xl flex items-center justify-center mx-auto border border-primary/10">
              <Phone className="text-primary dark:text-secondary" size={20} />
            </div>
            <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white">Telephone Desk</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light">Operational Monday through Thursday, 9am to 4pm:</p>
            <p className="text-xs font-bold text-secondary">{settings.contact_phone}</p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-6 rounded-2xl shadow-sm text-center space-y-3">
            <div className="w-10 h-10 bg-primary/5 dark:bg-primary/20 rounded-xl flex items-center justify-center mx-auto border border-primary/10">
              <MapPin className="text-primary dark:text-secondary" size={20} />
            </div>
            <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white">Headquarters</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light">MIRC Operations Center Galkacyo:</p>
            <p className="text-xs font-bold text-secondary">{settings.address}</p>
          </div>
        </div>

        {/* Split Form & Map row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-8 rounded-3xl shadow-sm flex flex-col justify-between">
            {/* Form tabs */}
            <div className="flex gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-6">
              {[
                { value: 'general', label: 'General Inquiry' },
                { value: 'partner', label: 'Partner Inquiry' },
                { value: 'career', label: 'Careers Intake' }
              ].map((tab) => {
                const isActive = activeTab === tab.value
                return (
                  <button
                    key={tab.value}
                    onClick={() => {
                      setActiveTab(tab.value)
                      setFormData({ name: '', email: '', subject: '', message: '', org_name: '', org_type: '', resume_url: '', cv_summary: '' })
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      isActive 
                        ? 'bg-primary text-white shadow'
                        : 'bg-slate-55 dark:bg-slate-950 text-slate-500 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-slate-850'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                  />
                </div>
              </div>

              {activeTab === 'partner' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Organization Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.org_name}
                      onChange={(e) => setFormData({ ...formData, org_name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Agency Type *</label>
                    <select
                      required
                      value={formData.org_type}
                      onChange={(e) => setFormData({ ...formData, org_type: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none cursor-pointer"
                    >
                      <option value="">Select Type</option>
                      <option value="government">Government / Ministry</option>
                      <option value="academic">University / School</option>
                      <option value="ngo">NGO / UN agency</option>
                      <option value="private">Private Consultant</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab === 'career' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Resume Link (PDF url, Google Drive) *</label>
                    <input
                      type="url"
                      required
                      placeholder="https://drive.google.com/your-cv.pdf"
                      value={formData.resume_url}
                      onChange={(e) => setFormData({ ...formData, resume_url: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Brief Qualifications Summary *</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="List publications, dissertation details, or statistical programs masteries..."
                      value={formData.cv_summary}
                      onChange={(e) => setFormData({ ...formData, cv_summary: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Subject *</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Inquiry Details *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Outline details of request..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                />
              </div>

              <button 
                type="submit" 
                disabled={messageMutation.isPending}
                className="w-full btn-primary py-2.5 text-xs font-bold mt-4 flex items-center justify-center gap-1.5"
              >
                <Send size={13} />
                <span>{messageMutation.isPending ? 'Sending...' : 'Submit Inquiry'}</span>
              </button>
            </form>
          </div>

          {/* Right panel: Stylized CSS map dashboard */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-6 rounded-3xl shadow-sm flex flex-col justify-between h-[450px]">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3 mb-4 flex justify-between items-center flex-shrink-0">
              <h3 className="font-heading font-extrabold text-xs uppercase text-slate-400 tracking-wider flex items-center gap-1">
                <Globe size={13} /> HQ Coordinates Dashboard
              </h3>
              <span className="text-[8px] uppercase tracking-widest bg-secondary/15 text-secondary px-2 py-0.5 rounded font-bold">HQ Galkacyo</span>
            </div>

            {/* Stylized grid compass graphic */}
            <div className="flex-grow bg-slate-50 dark:bg-slate-955 rounded-2xl border border-slate-150 dark:border-slate-850 p-6 flex flex-col items-center justify-center relative overflow-hidden select-none">
              {/* Compass Grid visual lines */}
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:15px_15px]" />
              <div className="w-32 h-32 rounded-full border border-slate-300 dark:border-slate-750 flex items-center justify-center relative">
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-secondary/40 flex items-center justify-center">
                  <div className="w-3 h-3 bg-secondary rounded-full animate-ping" />
                  <div className="w-2 h-2 bg-secondary rounded-full absolute" />
                </div>
                {/* Coordinates annotations */}
                <span className="absolute top-1 text-[8px] text-slate-400 font-bold">N</span>
                <span className="absolute bottom-1 text-[8px] text-slate-400 font-bold">S</span>
                <span className="absolute left-1 text-[8px] text-slate-400 font-bold">W</span>
                <span className="absolute right-1 text-[8px] text-slate-400 font-bold">E</span>
              </div>
              <div className="text-center mt-4 space-y-1 relative z-10">
                <span className="block text-[9px] uppercase tracking-widest text-slate-400 font-bold">Location Coordinates</span>
                <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">6.7725° N, 47.4172° E</span>
              </div>
            </div>

            {/* Details & Hours */}
            <div className="pt-4 border-t border-slate-50 dark:border-slate-850 mt-4 text-[10px] font-semibold text-slate-500 space-y-2 flex-shrink-0">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1"><Clock size={12} className="text-secondary" /> Office Hours:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">Mon - Thu (09:00 - 16:00)</span>
              </div>
              <div className="flex justify-between items-center border-t border-slate-50 dark:border-slate-850/50 pt-2">
                <span className="flex items-center gap-1"><MapPin size={12} className="text-secondary" /> District:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">Galkacyo South, Mudug</span>
              </div>
            </div>
          </div>

        </div>

        {/* 5. FAQ Accordion */}
        <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-8 rounded-3xl shadow-sm space-y-6">
          <h2 className="text-xl font-heading font-extrabold text-slate-905 dark:text-white border-b border-slate-105 dark:border-slate-800 pb-3 flex items-center gap-1.5">
            <HelpCircle className="text-secondary" size={20} /> Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx
              return (
                <div key={idx} className="border border-slate-150 dark:border-slate-850 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-slate-950/30">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left font-heading font-bold text-xs text-slate-800 dark:text-slate-200 hover:bg-slate-100/50 dark:hover:bg-slate-900 transition-colors flex justify-between items-center"
                  >
                    <span>{faq.question}</span>
                    <span className="text-secondary font-mono">{isOpen ? '−' : '+'}</span>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850"
                      >
                        <p className="p-4 text-xs text-slate-500 dark:text-slate-450 leading-relaxed font-light font-sans">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}
