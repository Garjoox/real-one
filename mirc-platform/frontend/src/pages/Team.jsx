import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../lib/axios'
import { Mail, Phone, Linkedin, Twitter, User, X, Briefcase, Award, GraduationCap, ChevronRight } from 'lucide-react'

const MOCK_TEAM = [
  {
    id: 1,
    name: 'Prof. Ahmed Mohamud',
    position: 'Executive Director & Founder',
    qualification: 'PhD in Development Economics & Governance',
    biography: 'Prof. Ahmed Mohamud has over 18 years of academic research and consulting experience across East Africa. Prior to establishing MIRC, he served as a policy advisor for federal planning ministries and lectured on public finance. His research concentrates on municipal revenue automation and decentralized fiscal structures.',
    email: 'ahmed.mohamud@mirc.org',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    photo: '',
    research_area: { id: 'economy', name: 'Economics & Trade' }
  },
  {
    id: 2,
    name: 'Dr. Amina Yusuf',
    position: 'Director of Environmental Research',
    qualification: 'PhD in Climate Resilience & Arid Studies',
    biography: 'Dr. Amina Yusuf leads MIRC climate resilience divisions. She specializes in water resource management, early warning networks, and agricultural modifications. She coordinates data sharing initiatives with state ministries.',
    email: 'amina.yusuf@mirc.org',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    photo: '',
    research_area: { id: 'climate', name: 'Climate & Resilience' }
  },
  {
    id: 3,
    name: 'Dr. Yusuf Salad',
    position: 'Senior Governance Fellow',
    qualification: 'PhD in Political Science & Federalism',
    biography: 'Dr. Yusuf Salad has spent a decade auditing local decentralization systems, conflict resolution customs, and civic representation mechanisms in central Somalia. He regularly facilitates local governance workshops.',
    email: 'yusuf.salad@mirc.org',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    photo: '',
    research_area: { id: 'governance', name: 'Governance & Peace' }
  },
  {
    id: 4,
    name: 'Dr. Farah Warsame',
    position: 'Education & Capacity Coordinator',
    qualification: 'PhD in Education Policy & Social Growth',
    biography: 'Farah oversees MIRC training initiatives and curriculum evaluations. His work explores modernizing vocational schools outputs to reduce youth unemployment frequencies.',
    email: 'farah.warsame@mirc.org',
    linkedin: 'https://linkedin.com',
    photo: '',
    research_area: { id: 'education', name: 'Education & Capacity' }
  }
]

const ADVISORS = [
  { name: 'Prof. Gunnar Gelin', institution: 'Stockholm Resilience Centre', role: 'Climate Adaptation Reviewer' },
  { name: 'Dr. Mariam Al-Hadi', institution: 'Arab League Development Office', role: 'Trade Networks Advisor' },
  { name: 'Prof. John K. Henderson', institution: 'LSE Policy Institute', role: 'Fiscal Federalism Peer Reviewer' }
]

export default function Team() {
  const [selectedMember, setSelectedMember] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All') // All, Leadership, Research Fellows, Advisors

  // Fetch Team
  const { data: teamMembers, isLoading } = useQuery({
    queryKey: ['team'],
    queryFn: async () => {
      try {
        const response = await api.get('/team/')
        return response.data.results
      } catch (err) {
        return MOCK_TEAM
      }
    },
    initialData: MOCK_TEAM
  })

  // Categorize
  const getCategory = (position) => {
    const pos = position.toLowerCase()
    if (pos.includes('director') || pos.includes('head') || pos.includes('executive') || pos.includes('president')) {
      return 'Leadership'
    }
    return 'Research Fellows'
  }

  const filteredMembers = teamMembers 
    ? teamMembers.filter(m => {
        if (activeCategory === 'All') return true
        return getCategory(m.position) === activeCategory
      })
    : []

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen py-16">
      <div className="container-custom space-y-20">
        
        {/* 1. Team Hero */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full border border-primary/20"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-secondary-300">Our Experts</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-905 dark:text-white tracking-tight">
            Our Research Team
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Meet the policy analysts, climate adaptation engineers, and public administration auditors shaping MIRC research.
          </p>
        </div>

        {/* 2. Executive Spotlight: Prof. Ahmed Mohamud */}
        {teamMembers && teamMembers[0] && (
          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 rounded-3xl p-8 flex flex-col lg:flex-row gap-8 items-stretch shadow-sm max-w-5xl mx-auto">
            {/* Left Photo/Profile block */}
            <div className="lg:w-1/3 flex flex-col items-center justify-between text-center bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-850">
              <div className="space-y-4">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-md">
                  <User size={36} className="text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-base text-slate-905 dark:text-white leading-tight">Prof. Ahmed Mohamud</h3>
                  <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">Executive Director & Founder</span>
                </div>
              </div>

              <div className="flex gap-2.5 mt-6 justify-center">
                <a href="mailto:ahmed.mohamud@mirc.org" className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-secondary hover:text-secondary rounded-xl text-slate-550 transition-all">
                  <Mail size={13} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-secondary hover:text-secondary rounded-xl text-slate-550 transition-all">
                  <Linkedin size={13} />
                </a>
              </div>
            </div>

            {/* Right Biography block */}
            <div className="lg:w-2/3 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <Award size={13} className="text-secondary" /> Leadership Spotlight & Background
                </h4>
                <p className="text-[11px] text-slate-450 font-bold flex items-center gap-1"><GraduationCap size={13} /> {teamMembers[0].qualification}</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light">
                  {teamMembers[0].biography}
                </p>
              </div>
              
              <div className="border-t border-slate-50 dark:border-slate-850 pt-4 text-[10px] font-bold text-slate-450 mt-4">
                <span>Thematic Domain: {teamMembers[0].research_area.name}</span>
              </div>
            </div>
          </div>
        )}

        {/* 3. Research Staff Grid with local Category Filters */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-center border-b border-slate-205 dark:border-slate-850 pb-4 gap-4">
            <h3 className="font-heading font-extrabold text-base text-slate-905 dark:text-white">
              Research Scholars & Division Staff
            </h3>
            
            {/* Category selection */}
            <div className="flex gap-1 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200/50 dark:border-slate-800">
              {['All', 'Leadership', 'Research Fellows'].map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                      isActive 
                        ? 'bg-white dark:bg-slate-800 text-primary dark:text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-205 dark:border-slate-850 hover:shadow-xl hover:border-secondary/20 transition-all cursor-pointer text-center flex flex-col justify-between group h-64"
              >
                <div>
                  <div className="w-16 h-16 bg-slate-50 dark:bg-slate-955 border border-slate-100 dark:border-slate-850 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:border-secondary transition-colors duration-300">
                    <User size={24} className="text-slate-400" />
                  </div>
                  <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-tight">
                    {member.name}
                  </h4>
                  <p className="text-[10px] text-secondary font-bold mt-1 mb-2">{member.position}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider line-clamp-1">{member.qualification.split(' ')[0]} Specialist</p>
                </div>

                <div className="flex justify-center gap-2 mt-4 pt-3 border-t border-slate-50 dark:border-slate-850 text-xs">
                  {member.email && (
                    <a href={`mailto:${member.email}`} onClick={e => e.stopPropagation()} className="p-1.5 text-slate-400 hover:text-secondary rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                      <Mail size={12} />
                    </a>
                  )}
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="p-1.5 text-slate-400 hover:text-secondary rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                      <Linkedin size={12} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Advisory Board */}
        <div className="space-y-6">
          <h3 className="font-heading font-extrabold text-base text-slate-905 dark:text-white border-b border-slate-205 dark:border-slate-850 pb-3">
            Advisory Review Panel
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADVISORS.map((adv, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm flex flex-col justify-between h-36">
                <div>
                  <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850">International Panel</span>
                  <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white mt-3 leading-snug">{adv.name}</h4>
                  <p className="text-[10px] text-slate-450 font-bold mt-1">{adv.institution}</p>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-light border-t border-slate-50 dark:border-slate-850 pt-2 mt-2">
                  Role: {adv.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Recruitment CTA */}
        <div className="bg-gradient-to-br from-primary to-primary-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/10 shadow-2xl">
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:35px_35px]" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-white/10 px-3 py-1 rounded-full border border-white/10">Opportunities</span>
              <h2 className="text-2xl md:text-3xl font-heading font-extrabold leading-tight">Join Our Policy Hub</h2>
              <p className="text-white/80 text-xs md:text-sm leading-relaxed font-light max-w-xl">
                We regularly post openings for Research Fellows, bilingual survey operators, and editorial coordinators. Review our open positions and internships programs.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-end">
              <Link to="/careers" className="px-6 py-3.5 bg-secondary text-white hover:bg-secondary-600 rounded-xl text-xs font-bold transition-all shadow-md shadow-secondary/30 flex items-center gap-1.5">
                <span>View Job Openings</span>
                <ChevronRight size={13} />
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Biography overlay Modal */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col md:flex-row gap-6 relative"
            >
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors bg-slate-50 dark:bg-slate-955 border border-slate-150 dark:border-slate-850"
              >
                <X size={16} />
              </button>

              <div className="md:w-1/3 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-955 border border-slate-100 dark:border-slate-800 rounded-full flex items-center justify-center mb-3">
                  <User size={32} className="text-slate-400" />
                </div>
                <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-tight">
                  {selectedMember.name}
                </h4>
                <p className="text-[10px] text-secondary font-bold mt-1 mb-2">{selectedMember.position}</p>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{selectedMember.qualification.split(' ')[0]}</p>
              </div>

              <div className="md:w-2/3 space-y-3">
                <h5 className="font-heading font-bold text-[10px] uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                  <Briefcase size={12} className="text-secondary" /> Biography & Research Focus
                </h5>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light max-h-[160px] overflow-y-auto pr-1 font-sans">
                  {selectedMember.biography || 'Biography text not provided.'}
                </p>

                {selectedMember.research_area && (
                  <div className="pt-3 border-t border-slate-50 dark:border-slate-850">
                    <h5 className="font-heading font-bold text-[10px] uppercase text-slate-400 tracking-wider flex items-center gap-1.5 mb-2">
                      <Award size={12} className="text-secondary" /> Thematic Domain
                    </h5>
                    <Link
                      to={`/publications?area=${selectedMember.research_area.id}`}
                      onClick={() => setSelectedMember(null)}
                      className="inline-block px-3 py-1 bg-slate-50 dark:bg-slate-950 border border-slate-205 hover:border-secondary hover:text-secondary text-[9px] font-bold rounded-lg text-slate-550 transition-colors"
                    >
                      {selectedMember.research_area.name}
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
