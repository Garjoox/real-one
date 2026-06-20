import { motion } from 'framer-motion'
import { BookOpen, Shield, DollarSign, GraduationCap, CloudRain, Briefcase, ChevronRight, BarChart3, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const THEMATIC_AREAS = [
  {
    id: 'governance',
    title: 'Governance & Peacebuilding',
    icon: Shield,
    metrics: { projects: 6, publications: 14, scholars: 4 },
    summary: 'Analyzing federalization, state-building mechanisms, and grassroots reconciliation processes to strengthen public institutions and local administration in Somalia.',
    topics: ['Federalism & Decentralization', 'Conflict Resolution', 'Civil Society Capacity', 'Electoral Systems'],
    lead: 'Dr. Yusuf Salad, Senior Policy Fellow'
  },
  {
    id: 'economy',
    title: 'Economics, Trade & Finance',
    icon: DollarSign,
    metrics: { projects: 5, publications: 12, scholars: 3 },
    summary: 'Conducting empirical studies on trade networks, microfinance opportunities, public financial management, and economic infrastructure to foster sustainable growth.',
    topics: ['Remittances & Banking', 'Public Debt & Revenues', 'Infrastructure Development', 'Market Regulation'],
    lead: 'Prof. Halima Barre, Chief Economist'
  },
  {
    id: 'education',
    title: 'Education & Human Capacity',
    icon: GraduationCap,
    metrics: { projects: 4, publications: 9, scholars: 2 },
    summary: 'Evaluating school curriculum designs, vocational training programs, and capacity-building policies to prepare the Somali youth for a modern global labor market.',
    topics: ['Curriculum Standardization', 'Youth Employment Systems', 'Higher Education Quality', 'Technical Vocations'],
    lead: 'Dr. Farah Warsame, Education Specialist'
  },
  {
    id: 'climate',
    title: 'Climate Resilience & Agriculture',
    icon: CloudRain,
    metrics: { projects: 8, publications: 15, scholars: 5 },
    summary: 'Developing adaptive strategies, early warning models, and sustainable water resources management frameworks to counter drought, erosion, and climate disruption.',
    topics: ['Arid land Farming', 'Water Resource Planning', 'Early Warning Systems', 'Renewable Clean Energy'],
    lead: 'Eng. Amina Yusuf, Environmental Director'
  },
  {
    id: 'security',
    title: 'Security, Justice & Law',
    icon: Shield,
    metrics: { projects: 4, publications: 8, scholars: 3 },
    summary: 'Investigating legal reforms, institutional security arrangements, and human rights frameworks to establish stable, rules-based security networks.',
    topics: ['Security Sector Reform', 'Customary Law (Xeer)', 'Judiciary Autonomy', 'Community Policing'],
    lead: 'Ali Gedi, Senior Legal Researcher'
  },
  {
    id: 'development',
    title: 'Development & Urban Planning',
    icon: Briefcase,
    metrics: { projects: 5, publications: 10, scholars: 3 },
    summary: 'Guiding regional development plans, displacement solutions, and municipal service strategies to accommodate expanding urban populations and displaced persons.',
    topics: ['IDP Resettlement Plans', 'Municipal Infrastructure', 'Demographic Trends', 'Smart City Frameworks'],
    lead: 'Nimo Hassan, Senior Planner'
  }
]

export default function ResearchAreas() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen py-16">
      <div className="container-custom">
        {/* Hero Banner Section */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full border border-primary/20"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-secondary-300">Our Pillars</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
            Core Research & Policy Areas
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            MIRC is organized into six specialized research domains, translating empirical datasets into actionable policies to address complex challenges in the Horn of Africa.
          </p>
        </div>

        {/* Large Cards Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {THEMATIC_AREAS.map((area, idx) => {
            const Icon = area.icon
            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-slate-900 border border-slate-250/50 dark:border-slate-800/80 rounded-3xl p-8 hover:shadow-2xl hover:border-secondary/30 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-primary/5 dark:bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/10 dark:border-primary/30">
                      <Icon className="text-primary dark:text-secondary" size={24} />
                    </div>
                    
                    {/* Metrics Badge */}
                    <div className="flex gap-3 text-[10px] font-bold text-slate-450 uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <BarChart3 size={11} className="text-secondary" />
                        {area.metrics.projects} Prj
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen size={11} className="text-secondary" />
                        {area.metrics.publications} Pub
                      </span>
                    </div>
                  </div>

                  <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white leading-snug mb-3">
                    {area.title}
                  </h3>
                  
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-6 font-light">
                    {area.summary}
                  </p>

                  <div className="space-y-2 mb-6">
                    <h4 className="text-[10px] font-bold text-slate-450 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-1">Focus Segments</h4>
                    <ul className="grid grid-cols-2 gap-1.5">
                      {area.topics.map((t, i) => (
                        <li key={i} className="text-[10px] text-slate-650 dark:text-slate-350 flex items-center gap-1">
                          <span className="w-1 h-1 bg-secondary rounded-full" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-50 dark:border-slate-800/80 flex justify-between items-center text-[10px] font-bold text-slate-450 mt-4">
                  <div className="flex items-center gap-1">
                    <Users size={12} className="text-secondary" />
                    <span>Lead: {area.lead.split(',')[0]}</span>
                  </div>
                  <Link
                    to={`/publications?area=${area.id}`}
                    className="text-secondary hover:text-secondary-600 flex items-center gap-0.5 group"
                  >
                    <span>Read Papers</span>
                    <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Dynamic Methodology Banner */}
        <div className="mt-20 bg-gradient-to-br from-primary to-primary-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/10 shadow-2xl">
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:35px_35px]" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-white/10 px-3 py-1 rounded-full border border-white/10">Evidence First</span>
              <h2 className="text-2xl md:text-3xl font-heading font-extrabold leading-tight">Rigorous Methodological Standards</h2>
              <p className="text-white/80 text-xs md:text-sm leading-relaxed font-light max-w-xl">
                Every research output is subjected to dual-blind academic peer review. We combine qualitative community surveys with quantitative statistical frameworks (SPSS/Stata modeling) to provide raw databases and verified policy briefs.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-end gap-3 flex-wrap">
              <Link to="/publications" className="px-6 py-3 bg-secondary text-white hover:bg-secondary-600 rounded-xl text-xs font-bold transition-all shadow-md shadow-secondary/30">
                Explore Publications
              </Link>
              <Link to="/projects" className="px-6 py-3 bg-white/10 border border-white/20 hover:bg-white/20 rounded-xl text-xs font-bold transition-all">
                Browse Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
