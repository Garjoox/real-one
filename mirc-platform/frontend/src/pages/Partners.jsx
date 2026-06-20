import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, Globe, GraduationCap, Users, ShieldAlert, Award, FileText, Send } from 'lucide-react'

const PARTNERS = {
  strategic: [
    { name: 'United Nations Development Programme (UNDP)', role: 'Sustainable Development & Governance Research Funding', type: 'intl' },
    { name: 'World Bank Horn of Africa Initiative', role: 'Economic Infrastructure and Trade Networks Studies', type: 'intl' },
    { name: 'Somali Chamber of Commerce & Industry', role: 'Local Trade Integration & Private Sector Surveys', type: 'local' }
  ],
  government: [
    { name: 'Federal Ministry of Planning, Investment and Economic Development', role: 'National Census Verification & Climate Models Policy Integration', type: 'fed' },
    { name: 'Puntland Ministry of Environment & Climate Change', role: 'Arid Lands Water Management & Reforestation Data Sharing', type: 'state' },
    { name: 'Galmudug Ministry of Interior & Reconciliation', role: 'Local Decentralization & District-Level Peacebuilding Assessments', type: 'state' }
  ],
  academic: [
    { name: 'Mogadishu University - Center for Policy Analysis', role: 'Joint Seminars & Local Academic Exchange Programs', type: 'academic' },
    { name: 'East Africa University - Galkacyo Campus', role: 'Local Field Survey Enrolment & Intern Placements', type: 'academic' },
    { name: 'Stockholm International Peace Research Institute (SIPRI)', role: 'Climate Security Risk Assessments Collaborative Publications', type: 'academic' }
  ],
  ngos: [
    { name: 'Somali Red Crescent Society', role: 'Displacement Camps Data Collection Coordination', type: 'ngo' },
    { name: 'Care International - Somalia', role: 'Female Vocational Training Evaluations', type: 'ngo' }
  ]
}

export default function Partners() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    inquiryType: 'research_partnership',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', organization: '', inquiryType: 'research_partnership', message: '' })
    }, 4000)
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen py-16">
      <div className="container-custom">
        {/* Hero Banner Section */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full border border-primary/20"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-secondary-300">Global Alliances</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
            Our Partners & Collaborators
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Collaborating with local ministries, academic nodes, and international development agencies to build robust policy frameworks for the Horn of Africa.
          </p>
        </div>

        {/* Categories Section */}
        <div className="space-y-16">
          {/* Strategic Partners */}
          <div className="space-y-6">
            <h2 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center gap-2">
              <Award className="text-secondary" size={20} />
              Strategic Partners & Funding Nodes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PARTNERS.strategic.map((p, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm flex flex-col justify-between h-40">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850">
                      {p.type === 'intl' ? 'International' : 'Local Enterprise'}
                    </span>
                    <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white mt-3 leading-snug">
                      {p.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-850 pt-2 mt-2">
                    {p.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Government Partners */}
          <div className="space-y-6">
            <h2 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center gap-2">
              <Building2 className="text-secondary" size={20} />
              Government & Institutional Stakeholders
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PARTNERS.government.map((p, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm flex flex-col justify-between h-40">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850">
                      {p.type === 'fed' ? 'Federal Ministry' : 'Regional Administration'}
                    </span>
                    <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white mt-3 leading-snug">
                      {p.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-850 pt-2 mt-2">
                    {p.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Partners */}
          <div className="space-y-6">
            <h2 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center gap-2">
              <GraduationCap className="text-secondary" size={20} />
              Academic Alliances & Research Networks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PARTNERS.academic.map((p, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm flex flex-col justify-between h-40">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850">
                      Research Alliance
                    </span>
                    <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white mt-3 leading-snug">
                      {p.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-850 pt-2 mt-2">
                    {p.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits & Registration Intake Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-24">
          
          {/* Left panel: Benefits */}
          <div className="lg:col-span-5 bg-gradient-to-br from-primary to-primary-900 text-white rounded-3xl p-8 flex flex-col justify-between border border-white/5 relative overflow-hidden shadow-xl">
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div className="relative z-10 space-y-6">
              <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-white/10 px-3 py-1 rounded-full border border-white/10">Value Proposition</span>
              <h2 className="text-2xl font-heading font-extrabold leading-tight">Why Partner With MIRC?</h2>
              
              <div className="space-y-4 text-xs font-light text-white/80 leading-relaxed">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0"><Globe size={14} className="text-secondary" /></div>
                  <p><strong>Granular Field Access:</strong> Our local networks gather direct field observations and surveys across remote urban centers and rural territories.</p>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0"><FileText size={14} className="text-secondary" /></div>
                  <p><strong>Regulatory Compliance:</strong> We maintain strict guidelines aligned with international human ethics review and UNDP security clearance levels.</p>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0"><Users size={14} className="text-secondary" /></div>
                  <p><strong>Bilingual Research Staff:</strong> Our investigators deliver outputs translated across English, Somali, and Arabic formats.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Intake Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-205 dark:border-slate-850 shadow-sm flex flex-col justify-between">
            <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 mb-6">
              Become a Research Partner
            </h3>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3"
                >
                  <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/30 rounded-full flex items-center justify-center border border-emerald-200">
                    <span className="text-emerald-500 font-bold">✓</span>
                  </div>
                  <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Partner request logged</h4>
                  <p className="text-xs text-slate-500 max-w-sm">
                    Thank you. The Director of Partnerships will review your organization's proposal and schedule a virtual alignment meeting within 5 business days.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Contact Name *</label>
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Organization *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. World Bank, Ministry"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Collaboration Type *</label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none cursor-pointer"
                      >
                        <option value="research_partnership">Joint Research Initiative</option>
                        <option value="funding_grant">Funding Program / Grant</option>
                        <option value="data_sharing">Institutional Data-Sharing Accord</option>
                        <option value="capacity_training">Institutional Capacity Training</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Summary of Collaborative Proposal *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Outline target region, methodology, timeline, or resource allocation needs..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                    />
                  </div>

                  <button type="submit" className="w-full btn-primary py-2.5 text-xs font-bold mt-4 flex items-center justify-center gap-1.5">
                    <Send size={13} />
                    <span>Send Proposal</span>
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  )
}
