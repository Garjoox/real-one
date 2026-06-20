import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, MapPin, Calendar, Clock, Award, UserCheck, Send, CheckCircle2, ChevronRight } from 'lucide-react'

const OPEN_POSITIONS = [
  {
    title: 'Senior Climate Resilience Researcher',
    department: 'Climate & Agriculture',
    location: 'Galkacyo HQ (with field deployment)',
    type: 'Full-time',
    exp: '5+ Years / PhD or Master\'s in Environmental Science',
    desc: 'Lead a team analyzing arid water governance models and forecasting desertification impacts in Central Somalia. Manage cooperative studies with Puntland ministries.'
  },
  {
    title: 'Research Analyst - Federalism & Mediation',
    department: 'Governance & Peacebuilding',
    location: 'Galkacyo HQ',
    type: 'Full-time',
    exp: '3+ Years / Master\'s in Political Science or Law',
    desc: 'Evaluate decentralization models and write policy briefings concerning local reconciliation processes and state-level constitutional adjustments.'
  },
  {
    title: 'Field Survey Officer (2 Openings)',
    department: 'Data & Statistics',
    location: 'Mudug & Galgaduud Regions',
    type: 'Contract (6 Months)',
    exp: '1+ Years / Bachelor\'s in Statistics or Sociology',
    desc: 'Coordinate household surveys, manage local field staff, and ensure quantitative research data integrity using digital survey applications.'
  }
]

const INTERNSHIPS = [
  {
    title: 'Policy Communications Intern',
    duration: '3 Months (Paid)',
    requirements: 'Final year undergraduate in Media, Writing, or Public Relations',
    details: 'Assist in translating complex research reports into press releases, digital graphics, and summaries for local news portals.'
  },
  {
    title: 'Data Science & Statistical Intern',
    duration: '3 Months (Paid)',
    requirements: 'Background in Mathematics, Statistics, or Computer Science (R/Python knowledge)',
    details: 'Clean household datasets, prepare charts using Recharts/Tableau, and coordinate data backups in MIRC digital archives.'
  }
]

const PROCESS = [
  { step: '01', title: 'Credential Screening', desc: 'Our academic directors review CVs, citation records, and sample research publications.' },
  { step: '02', title: 'Technical Evaluation', desc: 'Candidates write a sample policy brief or resolve a mock survey dataset.' },
  { step: '03', title: 'Panel Interview', desc: 'Online or Galkacyo panel meeting covering methodology and domain expertise.' },
  { step: '04', title: 'Research Fellowship Offer', desc: 'Admissions committee issues contract and defines thematic research boundaries.' }
]

export default function Careers() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
    cvUrl: '',
    coverLetter: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', position: '', cvUrl: '', coverLetter: '' })
    }, 4000)
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen py-16">
      <div className="container-custom">
        {/* Careers Hero */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full border border-primary/20"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-secondary-300">Join MIRC</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
            Careers & Research Fellowships
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Build the future of empirical policy analysis in the Horn of Africa. We look for rigorous thinkers, meticulous statisticians, and field operations managers.
          </p>
        </div>

        {/* Culture & Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: Award, title: 'Academic Independence', desc: 'Conduct research free from external or political bias, guided purely by scientific methodology and facts.' },
            { icon: UserCheck, title: 'Scholarly Mentorship', desc: 'Collaborate with senior international advisors, publish peer-reviewed papers, and present at national workshops.' },
            { icon: CheckCircle2, title: 'Regional Impact', desc: 'See your findings directly integrated into municipal plans and national environment resilience schemes.' }
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm text-center">
                <div className="w-10 h-10 bg-primary/5 dark:bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-4 border border-primary/10 dark:border-primary/30">
                  <Icon className="text-primary dark:text-secondary" size={20} />
                </div>
                <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-light">{item.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Open Job Grid */}
        <div className="space-y-6 mb-20">
          <h2 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white border-b border-slate-205 dark:border-slate-850 pb-3 flex items-center gap-2">
            <Briefcase className="text-secondary" size={20} />
            Active Job Openings
          </h2>
          <div className="space-y-4">
            {OPEN_POSITIONS.map((pos, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm hover:shadow-md hover:border-secondary/25 transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-3">
                  <div>
                    <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white leading-tight">{pos.title}</h3>
                    <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">{pos.department}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[10px] font-bold text-slate-450 uppercase">
                    <span className="flex items-center gap-1 bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850"><MapPin size={11} />{pos.location}</span>
                    <span className="flex items-center gap-1 bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850"><Clock size={11} />{pos.type}</span>
                  </div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light mb-4">{pos.desc}</p>
                <div className="text-[10px] font-bold text-slate-450 border-t border-slate-50 dark:border-slate-850 pt-3 flex justify-between items-center">
                  <span>Requirement: {pos.exp}</span>
                  <a href="#apply" className="text-secondary hover:text-secondary-600 flex items-center gap-0.5">Apply Now <ChevronRight size={12} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Internship Program */}
        <div className="space-y-6 mb-20">
          <h2 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white border-b border-slate-205 dark:border-slate-850 pb-3 flex items-center gap-2">
            <Clock className="text-secondary" size={20} />
            Graduate Internship Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INTERNSHIPS.map((intern, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm flex flex-col justify-between h-48">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-tight">{intern.title}</h3>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">{intern.duration}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-light mb-3">{intern.details}</p>
                </div>
                <div className="border-t border-slate-50 dark:border-slate-850 pt-2 text-[10px] text-slate-450 font-bold">
                  Target: {intern.requirements}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recruitment Timeline */}
        <div className="space-y-6 mb-20">
          <h2 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white border-b border-slate-205 dark:border-slate-850 pb-3 flex items-center gap-2">
            <Calendar className="text-secondary" size={20} />
            Our Hiring Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm flex gap-4">
                <span className="text-2xl font-heading font-extrabold text-secondary/30">{p.step}</span>
                <div className="space-y-1">
                  <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-snug">{p.title}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-light">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <div id="apply" className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-205 dark:border-slate-850 shadow-sm">
          <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 mb-6">
            Submit Your Application
          </h3>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center p-8 space-y-3"
              >
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/30 rounded-full flex items-center justify-center border border-emerald-200 mx-auto">
                  <span className="text-emerald-500 font-bold">✓</span>
                </div>
                <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Application Recorded</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Your CV and references have been recorded. MIRC human resource office will cross-verify files and email you the technical assignment guidelines within 10 days if credentials align.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Full Name *</label>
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
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Target Position *</label>
                    <select
                      required
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none cursor-pointer"
                    >
                      <option value="">Select Opening</option>
                      {OPEN_POSITIONS.map((p, i) => (
                        <option key={i} value={p.title}>{p.title}</option>
                      ))}
                      {INTERNSHIPS.map((p, i) => (
                        <option key={i} value={p.title}>{p.title} (Internship)</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">CV Link (e.g. Google Drive, Dropbox) *</label>
                    <input
                      type="url"
                      required
                      placeholder="https://drive.google.com/your-cv.pdf"
                      value={formData.cvUrl}
                      onChange={(e) => setFormData({ ...formData, cvUrl: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-450 mb-1.5">Key Achievements / Qualifications Summary *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="List peer-reviewed publications, PhD dissertation details, statistical packages (SPSS, R, Stata) you master, or research project leadership..."
                    value={formData.coverLetter}
                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                  />
                </div>

                <button type="submit" className="w-full btn-primary py-2.5 text-xs font-bold mt-4 flex items-center justify-center gap-1.5">
                  <Send size={13} />
                  <span>Submit Application</span>
                </button>
              </form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
