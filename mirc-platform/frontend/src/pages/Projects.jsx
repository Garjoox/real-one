import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../lib/axios'
import { 
  Search, Calendar, MapPin, DollarSign, Building2, Briefcase, Filter, 
  X, ArrowRight, BookOpen, Layers, CheckCircle2, ChevronRight 
} from 'lucide-react'
import SomaliaMap from '../components/SomaliaMap'

const SECTORS = [
  { value: '', label: 'All Sectors' },
  { value: 'governance', label: 'Governance & Peace' },
  { value: 'security', label: 'Security & Justice' },
  { value: 'economy', label: 'Economics & Trade' },
  { value: 'education', label: 'Education & Capacity' },
  { value: 'climate', label: 'Climate & Resilience' },
  { value: 'development', label: 'Urban Development' }
]

const REGION_OPTIONS = [
  { value: '', label: 'All Regions' },
  { value: 'mudug', label: 'Mudug (HQ)' },
  { value: 'galgaduud', label: 'Galgaduud' },
  { value: 'banadir', label: 'Banadir (Mogadishu)' },
  { value: 'nugaal', label: 'Nugaal' },
  { value: 'bari', label: 'Bari' }
]

const STATUSES = [
  { value: '', label: 'All Statuses' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'completed', label: 'Completed' },
  { value: 'upcoming', label: 'Upcoming' }
]

const MOCK_PROJECTS = [
  {
    id: 1,
    title: 'Horn of Africa Climate Adaptation Study',
    research_area: { id: 'climate', name: 'Climate & Resilience' },
    status: 'ongoing',
    location: 'mudug',
    start_date: '2024-01-15',
    budget: 350000,
    duration: '24 Months',
    impact: 'Designing climate alert strategies and supplying drought-resilient seed models to local farming cooperatives.',
    description: 'Deploying micro-weather sensors and conducting extensive household surveys to optimize water allocations and dryland resource planning in Central Somalia.',
    slug: 'hoa-climate-adaptation'
  },
  {
    id: 2,
    title: 'Galkacyo Urbanization & Displacement Survey',
    research_area: { id: 'development', name: 'Urban Development' },
    status: 'completed',
    location: 'mudug',
    start_date: '2025-02-10',
    budget: 180000,
    duration: '12 Months',
    impact: 'Informed municipal planning regarding secondary school builds and public water taps allocation for 850+ families.',
    description: 'A comprehensive qualitative census identifying housing infrastructure needs and vocational training access for IDPs in Galkacyo South camps.',
    slug: 'galkacyo-displacement'
  },
  {
    id: 3,
    title: 'District Decentralization & Revenue Audit Model',
    research_area: { id: 'economy', name: 'Economics & Trade' },
    status: 'completed',
    location: 'nugaal',
    start_date: '2024-06-01',
    budget: 220000,
    duration: '18 Months',
    impact: 'Increased local municipal revenue transparency by 30% through automated receipt systems recommendations.',
    description: 'Formulating legal templates and tax auditing systems to assist ministries in establishing consistent state-level revenue collection frameworks.',
    slug: 'district-decentralization-revenue'
  },
  {
    id: 4,
    title: 'Traditional Dispute Resolution (Xeer) Mediation Integration',
    research_area: { id: 'governance', name: 'Governance & Peace' },
    status: 'ongoing',
    location: 'galgaduud',
    start_date: '2025-05-15',
    budget: 150000,
    duration: '18 Months',
    impact: 'Created formal policy briefs and mediation checklists for district justice councils.',
    description: 'Investigating integration points between local community elders traditional Xeer customs and formal state court registries to speed conflict resolution.',
    slug: 'traditional-dispute-resolution'
  }
]

export default function Projects() {
  const [search, setSearch] = useState('')
  const [sector, setSector] = useState('')
  const [region, setRegion] = useState('')
  const [status, setStatus] = useState('')

  // Fetch Projects
  const { data: projectsData, isLoading } = useQuery({
    queryKey: ['projects', search, sector, region, status],
    queryFn: async () => {
      try {
        const params = {}
        if (search) params.search = search
        if (status) params.status = status
        if (sector) params.research_area = sector
        if (region) params.location = region
        const response = await api.get('/projects/', { params })
        return response.data.results
      } catch (err) {
        // Filter mock data locally
        return MOCK_PROJECTS.filter((proj) => {
          const matchSearch = search ? proj.title.toLowerCase().includes(search.toLowerCase()) || proj.description.toLowerCase().includes(search.toLowerCase()) : true
          const matchSector = sector ? proj.research_area.id === sector : true
          const matchRegion = region ? proj.location === region : true
          const matchStatus = status ? proj.status === status : true
          return matchSearch && matchSector && matchRegion && matchStatus
        })
      }
    },
    initialData: MOCK_PROJECTS
  })

  const getStatusStyle = (s) => {
    const styles = {
      upcoming: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      ongoing: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
      completed: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
    }
    return styles[s] || 'bg-slate-500/10 text-slate-500 border-slate-500/20'
  }

  // Handle map region select
  const handleMapRegionSelect = (regionId) => {
    setRegion(regionId || '')
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen py-16">
      <div className="container-custom space-y-16">
        
        {/* 1. Projects Hero */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full border border-primary/20"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-secondary-300">Operations Portal</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-905 dark:text-white tracking-tight">
            Research In Action
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            MIRC converts conceptual designs into active field surveys. Browse ongoing socioeconomic studies and climate resilience initiatives.
          </p>
        </div>

        {/* 2. Map & Featured Project Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive map */}
          <div className="lg:col-span-5 h-[450px]">
            <SomaliaMap 
              onRegionSelect={handleMapRegionSelect} 
              selectedRegion={region} 
            />
          </div>

          {/* Featured Case Study layout */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 rounded-3xl p-8 flex flex-col justify-between hover:shadow-xl transition-all shadow-sm">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary">Featured Case Study</span>
                <span className="text-[9px] uppercase px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded font-bold">Completed</span>
              </div>

              <h2 className="text-xl md:text-2xl font-heading font-extrabold text-slate-905 dark:text-white leading-tight">
                Galkacyo Urbanization & Displacement Surveys
              </h2>
              
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light">
                Conducted a census mapping displacement patterns and housing infrastructure shortages across Galkacyo South camps. The raw datasets were used by regional ministries to target secondary school construction, clean water points, and vocational bootcamps.
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-500 pt-2 border-t border-slate-50 dark:border-slate-850">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-0.5">Budget Allocation</p>
                  <p className="text-emerald-500 font-extrabold">$180,000 (UN-assisted)</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-0.5">Outcomes & Impact</p>
                  <p className="text-slate-800 dark:text-slate-200">850+ households mapped</p>
                </div>
              </div>
            </div>

            <Link 
              to="/projects/galkacyo-displacement"
              className="w-full btn-primary py-3 text-xs font-bold mt-6 flex items-center justify-center gap-1.5"
            >
              <span>Read Case Study Details</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* 3. Split Search & Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Filters column */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-6 rounded-3xl shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2 mb-2">
                <Filter size={13} /> Filter Operations
              </h3>

              {/* Keyword Search */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Keywords</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={13} />
                  <input
                    type="text"
                    placeholder="Search project titles..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                  />
                </div>
              </div>

              {/* Sector select */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Research Sector</label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none cursor-pointer"
                >
                  {SECTORS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              {/* Region select */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Somalia Region</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none cursor-pointer"
                >
                  {REGION_OPTIONS.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>

              {/* Status select */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none cursor-pointer"
                >
                  {STATUSES.map((st) => (
                    <option key={st.value} value={st.value}>{st.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={() => { setSearch(''); setSector(''); setRegion(''); setStatus('') }}
              className="w-full btn-outline py-2.5 text-xs flex items-center justify-center gap-1.5 mt-6 border border-slate-200 dark:border-slate-800"
            >
              <X size={13} /> Reset Filters
            </button>
          </div>

          {/* Right Projects list grid */}
          <div className="lg:col-span-8 space-y-4">
            {isLoading ? (
              <div className="text-center py-12">Loading...</div>
            ) : projectsData && projectsData.length > 0 ? (
              projectsData.map((project) => (
                <div 
                  key={project.id}
                  className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 rounded-2xl p-6 shadow-sm hover:border-secondary/25 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-2">
                      <span className="text-secondary">{project.research_area.name}</span>
                      <span className="flex items-center gap-1 font-mono"><MapPin size={10} />{project.location.toUpperCase()}</span>
                    </div>

                    <h3 className="font-heading font-bold text-sm text-slate-905 dark:text-white leading-tight mb-2">
                      {project.title}
                    </h3>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light mb-3">
                      {project.description}
                    </p>
                    <p className="text-slate-550 dark:text-slate-350 text-[11px] font-semibold italic bg-slate-50 dark:bg-slate-955 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                      <strong>Impact Summary:</strong> {project.impact}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-50 dark:border-slate-850 text-[10px] font-bold text-slate-450 mt-4 flex justify-between items-center">
                    <div className="flex gap-4">
                      <span>Start: {project.start_date}</span>
                      <span>Duration: {project.duration}</span>
                      {project.budget && <span className="text-emerald-500">Budget: ${project.budget.toLocaleString()}</span>}
                    </div>
                    <Link to={`/projects/${project.slug}`} className="text-secondary hover:text-secondary-650 flex items-center gap-0.5">
                      Case File <ChevronRight size={13} />
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-205 dark:border-slate-850 p-8">
                <Briefcase size={36} className="text-slate-350 dark:text-slate-700 mx-auto mb-3" />
                <p className="text-xs text-slate-500">No project case files match the filters.</p>
              </div>
            )}
          </div>

        </div>

        {/* 4. Research Methodology diagram */}
        <div className="bg-gradient-to-br from-primary to-primary-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/10 shadow-2xl">
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:35px_35px]" />
          <div className="relative z-10 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-white/10 px-3 py-1 rounded-full border border-white/10">Standard Workflow</span>
              <h2 className="text-2xl md:text-3xl font-heading font-extrabold leading-tight">Our Research Methodology</h2>
              <p className="text-white/80 text-xs md:text-sm leading-relaxed font-light">
                How MIRC processes qualitative and quantitative indicators into formal policy files.
              </p>
            </div>

            {/* Visual Process Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-center">
              {[
                { step: '1', title: 'Consultation', desc: 'Aligning indicators with ministry agendas.' },
                { step: '2', title: 'Survey Design', desc: 'Validating randomized survey templates.' },
                { step: '3', title: 'Field Operations', desc: 'Bilingual surveyors gathering field logs.' },
                { step: '4', title: 'Peer Review', desc: 'Review by board and international panel.' },
                { step: '5', title: 'Integration', desc: 'Publishing raw datasets & briefings.' }
              ].map((step, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 space-y-2 flex flex-col justify-between">
                  <div className="w-8 h-8 rounded-full bg-secondary text-white font-extrabold text-xs flex items-center justify-center mx-auto mb-2 shadow-md">
                    {step.step}
                  </div>
                  <h4 className="font-heading font-bold text-xs">{step.title}</h4>
                  <p className="text-[10px] text-white/70 font-light leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
