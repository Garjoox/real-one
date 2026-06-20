import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, BookOpen, Users, TrendingUp, Building2, Shield, DollarSign, 
  GraduationCap, CloudRain, Briefcase, FileText, Calendar, Award, Mail, MessageSquare 
} from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useQuery } from '@tanstack/react-query'
import api from '../lib/axios'

// Fallback Mock Data for immediate offline rendering
const MOCK_STATS = {
  total_publications: 54,
  total_projects: 22,
  total_researchers: 18,
  total_downloads: 1420
}

const MOCK_RESEARCH_AREAS = [
  { id: 'governance', title: 'Governance & Peace', icon: Shield, desc: 'Decentralization, federalism structures, and grassroot local mediation research.' },
  { id: 'economy', title: 'Economics & Trade', icon: DollarSign, desc: 'Empirical market tracking, infrastructure policies, and regional trade studies.' },
  { id: 'education', title: 'Education & Capacity', icon: GraduationCap, desc: 'Evaluating curriculum standards, youth employment pipelines, and teaching quality.' },
  { id: 'climate', title: 'Climate & Resilience', icon: CloudRain, desc: 'Environmental forecasting, adaptive dryland agriculture, and water safety.' },
  { id: 'security', title: 'Security & Justice', icon: Shield, desc: 'Security sector audits, customary law integration, and judicial reforms.' },
  { id: 'development', title: 'Development Planning', icon: Briefcase, desc: 'Urbanization patterns, IDP settlement planning, and municipal planning.' }
]

const MOCK_FEATURED_PUBLICATIONS = [
  {
    id: 1,
    title: 'Somalia Climate Adaptations Assessment 2026: Dryland Management Guidelines',
    type: 'Research Report',
    abstract: 'An in-depth empirical evaluation of water management policies and desertification countermeasures in Mudug and Galgaduud states, highlighting community-led dryland adaptations.',
    date: '2026-05-12',
    downloads: 320,
    area: 'Climate & Resilience',
    slug: 'somalia-climate-adaptations-assessment-2026'
  },
  {
    id: 2,
    title: 'Fiscal Decentralization & Municipal Revenues in Central Somalia',
    type: 'Policy Brief',
    abstract: 'A briefing outlining methods to optimize district-level revenue collection and improve transparent financial auditing.',
    date: '2026-04-18',
    downloads: 180,
    area: 'Economics & Trade',
    slug: 'fiscal-decentralization-municipal-revenues'
  },
  {
    id: 3,
    title: 'Integrating Customary Law (Xeer) With State Judicial Structures',
    type: 'Working Paper',
    abstract: 'A critical review of institutional mechanisms to merge local dispute resolution traditions with regional legal networks.',
    date: '2026-03-05',
    downloads: 240,
    area: 'Security & Justice',
    slug: 'integrating-customary-law-with-state-judicial-structures'
  }
]

const MOCK_FEATURED_PROJECTS = [
  {
    id: 1,
    title: 'Horn of Africa Climate Adaptation Study',
    location: 'Central Somalia',
    status: 'Ongoing',
    duration: '2024 - 2026',
    desc: 'Deploying weather sensors and surveying agricultural cooperatives to design regional drought mitigation plans.',
    slug: 'hoa-climate-adaptation'
  },
  {
    id: 2,
    title: 'Galkacyo Urbanization & Displacement Surveys',
    location: 'Galkacyo District',
    status: 'Completed',
    duration: '2025',
    desc: 'Conducted survey of 850 displaced households to advise municipal councils on IDP resettlement initiatives.',
    slug: 'galkacyo-displacement'
  }
]

const MOCK_LATEST_NEWS = [
  {
    id: 1,
    title: 'MIRC Concludes Galkacyo Decentralization Workshop',
    category: 'Events',
    date: '2026-06-10',
    content: 'MIRC researchers hosted regional ministry directors and civil leaders to discuss district fiscal autonomy models and collaborative administrative strategies.'
  },
  {
    id: 2,
    title: 'New Grant Funding Secured for Local Water Research',
    category: 'Announcements',
    date: '2026-05-28',
    content: 'MIRC has received structural funding support from UNDP to scale dryland community water management survey models across 5 central districts.'
  }
]

export default function Home() {
  const { t } = useLanguage()

  // Fetch Stats
  const { data: stats } = useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: async () => {
      try {
        const response = await api.get('/dashboard/stats/')
        return response.data
      } catch (err) {
        return MOCK_STATS
      }
    },
    initialData: MOCK_STATS
  })

  // Fetch Projects
  const { data: projects } = useQuery({
    queryKey: ['projects', 'featured'],
    queryFn: async () => {
      try {
        const response = await api.get('/projects/', { params: { is_featured: true } })
        return response.data.results
      } catch (err) {
        return MOCK_FEATURED_PROJECTS
      }
    },
    initialData: MOCK_FEATURED_PROJECTS
  })

  // Fetch Publications
  const { data: publications } = useQuery({
    queryKey: ['publications', 'featured'],
    queryFn: async () => {
      try {
        const response = await api.get('/publications/', { params: { is_featured: true } })
        return response.data.results
      } catch (err) {
        return MOCK_FEATURED_PUBLICATIONS
      }
    },
    initialData: MOCK_FEATURED_PUBLICATIONS
  })

  // Fetch News
  const { data: news } = useQuery({
    queryKey: ['news', 'featured'],
    queryFn: async () => {
      try {
        const response = await api.get('/news/')
        return response.data.results.slice(0, 2)
      } catch (err) {
        return MOCK_LATEST_NEWS
      }
    },
    initialData: MOCK_LATEST_NEWS
  })

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-primary via-[#1F1E5E] to-secondary py-20 lg:py-28 overflow-hidden text-white border-b border-white/5 shadow-inner">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2.5s' }} />
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:35px_35px]" />
        </div>

        <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left panel */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10"
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-ping" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-200">Leading Somali Research Node</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-tight tracking-tight">
              Evidence-Based Research <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
                for Better Decisions
              </span>
            </h1>

            <p className="text-sm md:text-base text-slate-200/90 leading-relaxed max-w-xl font-light">
              Empowering policymakers, researchers, and communities with empirical studies, climate resilience models, and rigorous socioeconomic statistics across the Horn of Africa.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/projects" className="btn-accent py-3.5 px-7 text-xs font-bold group">
                <span>Explore Projects</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/publications" className="btn-outline border-white/20 text-white hover:bg-white hover:text-slate-900 py-3.5 px-7 text-xs font-bold">
                <span>View Publications</span>
              </Link>
            </div>

          </div>

          {/* Right panel: Modern visual mockup representing research graphics */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-[420px] aspect-square bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-6 flex flex-col justify-between shadow-2xl relative"
            >
              {/* Graphic Title */}
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-accent">Active Research Mapping</span>
                <span className="text-[9px] uppercase px-2 py-0.5 bg-accent/20 text-accent rounded font-bold">Live Data</span>
              </div>

              {/* Central Graphic Simulation */}
              <div className="flex-grow flex items-center justify-center py-6 relative">
                {/* SVG Visual Network chart */}
                <svg viewBox="0 0 200 200" className="w-full max-w-[180px] h-auto">
                  {/* Concentric rings */}
                  <circle cx="100" cy="100" r="80" className="stroke-white/10 fill-none" strokeWidth="1" />
                  <circle cx="100" cy="100" r="50" className="stroke-white/10 fill-none" strokeWidth="1" />
                  
                  {/* Connection lines */}
                  <line x1="100" y1="40" x2="60" y2="120" className="stroke-accent/40" strokeWidth="1.5" />
                  <line x1="100" y1="40" x2="140" y2="120" className="stroke-secondary/40" strokeWidth="1.5" />
                  <line x1="60" y1="120" x2="140" y2="120" className="stroke-white/20" strokeWidth="1" />
                  
                  {/* Nodes */}
                  <circle cx="100" cy="40" r="10" className="fill-secondary stroke-white" strokeWidth="2" />
                  <circle cx="60" cy="120" r="8" className="fill-accent stroke-white" strokeWidth="1.5" />
                  <circle cx="140" cy="120" r="8" className="fill-accent stroke-white" strokeWidth="1.5" />
                  
                  <text x="100" y="24" textAnchor="middle" className="fill-white font-bold text-[8px] font-heading">HQ</text>
                  <text x="50" y="138" textAnchor="middle" className="fill-slate-350 text-[7px]">Field Unit A</text>
                  <text x="150" y="138" textAnchor="middle" className="fill-slate-350 text-[7px]">Field Unit B</text>
                </svg>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                <div>
                  <span className="block text-[8px] uppercase tracking-widest text-slate-400 font-bold">Accuracy</span>
                  <span className="text-sm font-extrabold text-accent">99.8%</span>
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-widest text-slate-400 font-bold">Nodes</span>
                  <span className="text-sm font-extrabold text-accent">14 Districts</span>
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-widest text-slate-400 font-bold">Latency</span>
                  <span className="text-sm font-extrabold text-accent">Realtime</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. RESEARCH AREAS SECTION */}
      <section className="py-20 bg-white dark:bg-slate-900/20">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">Thematic Sectors</span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
              Our Primary Research Themes
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm leading-relaxed">
              MIRC is dedicated to translating academic scholarship into concrete solutions across six key strategic vectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_RESEARCH_AREAS.map((area, idx) => {
              const Icon = area.icon
              return (
                <div 
                  key={area.id}
                  className="bg-slate-50 dark:bg-slate-900/60 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 hover:border-secondary/25 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 bg-primary/5 dark:bg-primary/20 rounded-xl flex items-center justify-center border border-primary/10">
                      <Icon className="text-primary dark:text-secondary" size={20} />
                    </div>
                    <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">{area.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">{area.desc}</p>
                  </div>
                  <Link 
                    to={`/research-areas?area=${area.id}`}
                    className="text-[11px] font-bold text-secondary hover:text-secondary-600 inline-flex items-center gap-1 mt-4 group"
                  >
                    <span>Learn More</span>
                    <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PUBLICATIONS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">Policy Library</span>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
                Featured Reports & Briefs
              </h2>
            </div>
            <Link to="/publications" className="btn-outline py-2 px-5 text-xs font-bold border-slate-250 hover:border-secondary hover:text-secondary">
              Browse Entire Library
            </Link>
          </div>

          {/* Magazine-style layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left large Report Card */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-905 border border-slate-205 dark:border-slate-850 rounded-3xl p-8 hover:shadow-2xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-4">
                  <span className="px-2 py-0.5 bg-secondary/10 text-secondary rounded">{publications[0]?.type || 'Major Report'}</span>
                  <span>{new Date(publications[0]?.date || '2026-05-12').getFullYear()}</span>
                </div>

                <h3 className="text-xl md:text-2xl font-heading font-extrabold text-slate-905 dark:text-white leading-snug mb-4">
                  {publications[0]?.title}
                </h3>
                
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-6 font-light">
                  {publications[0]?.abstract}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-50 dark:border-slate-800/80 flex justify-between items-center text-[10px] font-bold text-slate-450 mt-4">
                <span>Thematic Focus: {publications[0]?.area}</span>
                <Link to={`/publications/${publications[0]?.slug}`} className="text-secondary hover:text-secondary-600 flex items-center gap-1">
                  Read Report <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Right smaller secondary cards list */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {publications.slice(1, 3).map((pub) => (
                <div key={pub.id} className="bg-white dark:bg-slate-905 border border-slate-205 dark:border-slate-850 rounded-2xl p-6 hover:shadow-xl transition-all flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex justify-between items-center text-[8px] uppercase font-bold tracking-widest text-slate-400 mb-2">
                      <span className="px-1.5 py-0.5 bg-primary/5 dark:bg-primary/20 text-primary dark:text-secondary rounded">{pub.type}</span>
                      <span>{new Date(pub.date).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
                    </div>

                    <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-snug mb-2 line-clamp-2">
                      {pub.title}
                    </h4>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed line-clamp-2 font-light">
                      {pub.abstract}
                    </p>
                  </div>

                  <Link to={`/publications/${pub.slug}`} className="text-[10px] font-bold text-secondary hover:text-secondary-650 flex items-center gap-1 mt-4">
                    Access Brief <ArrowRight size={11} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. IMPACT STATISTICS */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary-900 text-white relative border-y border-white/5 shadow-lg">
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: BookOpen, count: stats?.total_publications || 54, label: 'Published Reports' },
              { icon: Building2, count: stats?.total_projects || 22, label: 'Active Initiatives' },
              { icon: Users, count: stats?.total_researchers || 18, label: 'Research Fellows' },
              { icon: TrendingUp, count: stats?.total_downloads || 1420, label: 'Policy Downloads' }
            ].map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div key={idx} className="space-y-2 select-none">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-2 border border-white/10">
                    <Icon className="text-accent" size={18} />
                  </div>
                  <span className="block text-3xl font-heading font-extrabold tracking-tight">{stat.count}</span>
                  <span className="block text-[9px] text-slate-350 uppercase tracking-widest font-bold">{stat.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS */}
      <section className="py-20 bg-white dark:bg-slate-900/20">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">Operations</span>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
                Active Projects & Case Studies
              </h2>
            </div>
            <Link to="/projects" className="btn-outline py-2 px-5 text-xs font-bold border-slate-250 hover:border-secondary hover:text-secondary">
              Browse Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((proj) => (
              <div key={proj.id} className="bg-slate-50 dark:bg-slate-900/40 p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-56">
                <div>
                  <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-2">
                    <span className="text-secondary">{proj.location}</span>
                    <span>{proj.duration}</span>
                  </div>

                  <h3 className="font-heading font-bold text-sm text-slate-905 dark:text-white leading-tight mb-2">
                    {proj.title}
                  </h3>
                  
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light line-clamp-3">
                    {proj.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/20 flex justify-between items-center text-[10px] font-bold text-slate-450 mt-4">
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded uppercase">{proj.status}</span>
                  <Link to={`/projects/${proj.slug}`} className="text-secondary hover:text-secondary-600 flex items-center gap-0.5">
                    View Case Study <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LATEST NEWS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">Dispatch Room</span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
              Latest Insights & Event Dispatches
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm">
              Keep pace with our field research announcements, regional conferences, and editor opinions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {news.map((item) => (
              <div key={item.id} className="bg-white dark:bg-slate-905 border border-slate-205 dark:border-slate-850 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-slate-450 mb-3">
                    <span className="text-secondary">{item.category}</span>
                    <span>{new Date(item.date).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-2 font-light">
                    {item.content}
                  </p>
                </div>
                <Link to="/news" className="text-[10px] font-bold text-secondary hover:text-secondary-650 flex items-center gap-1 mt-4">
                  Read Story <ArrowRight size={11} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PARTNERS & COLLABORATORS */}
      <section className="py-12 bg-white dark:bg-slate-900/10 border-t border-slate-200/50 dark:border-slate-800/80">
        <div className="container-custom">
          <span className="block text-center text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-8">
            Trusted by ministries, universities, and international agencies
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-40 dark:opacity-60">
            {['UNDP', 'World Bank', 'Federal Ministry', 'Galmudug State', 'Mogadishu Uni'].map((name, i) => (
              <span key={i} className="font-heading font-extrabold text-sm md:text-base tracking-widest text-slate-500 hover:text-slate-950 transition-colors select-none">
                {name.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER SUBSCRIPTION */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/80">
        <div className="container-custom max-w-4xl">
          <div className="bg-gradient-to-br from-primary to-primary-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/5 shadow-2xl">
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
              <span className="text-[9px] uppercase tracking-widest font-extrabold text-accent bg-white/10 px-3 py-1 rounded-full border border-white/10">Newsletter subscription</span>
              <h2 className="text-2xl md:text-3xl font-heading font-extrabold leading-tight">Subscribe to Research Dispatch</h2>
              <p className="text-white/80 text-xs md:text-sm leading-relaxed font-light">
                Receive quarterly reports summaries, policy alerts, and capacity bootcamps timelines direct to your inbox. No spam.
              </p>
              
              <form onSubmit={e => { e.preventDefault(); alert('Subscribed!') }} className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="email"
                  required
                  placeholder="Enter institutional email..."
                  className="flex-grow px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                />
                <button type="submit" className="px-6 py-3.5 bg-accent hover:bg-accent-400 text-slate-900 rounded-xl text-xs font-extrabold transition-all duration-300">
                  Join Dispatch
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
