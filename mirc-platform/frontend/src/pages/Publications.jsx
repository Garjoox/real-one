import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../lib/axios'
import { 
  Search, Filter, Download, BookOpen, Calendar, User, FileText, 
  ArrowRight, Quote, X, Copy, Check, TrendingUp, Layers, Info 
} from 'lucide-react'

const FORMATS = [
  { value: '', label: 'All Formats' },
  { value: 'report', label: 'Research Reports' },
  { value: 'policy_brief', label: 'Policy Briefs' },
  { value: 'working_paper', label: 'Working Papers' },
  { value: 'dataset', label: 'Socioeconomic Datasets' },
  { value: 'infographic', label: 'Policy Infographics' }
]

const MOCK_PUBLICATIONS = [
  {
    id: 1,
    title: 'Somalia Climate Adaptations Assessment 2026: Dryland Management Guidelines',
    publication_type: 'report',
    abstract: 'An in-depth empirical evaluation of water management policies and desertification countermeasures in Mudug and Galgaduud states, highlighting community-led dryland adaptations.',
    publication_date: '2026-05-12',
    download_count: 320,
    research_area: { id: 'climate', name: 'Climate & Resilience' },
    authors: [{ first_name: 'Amina', last_name: 'Yusuf' }, { first_name: 'Hassan', last_name: 'Dahir' }],
    slug: 'somalia-climate-adaptations-assessment-2026',
    citation_institution: 'Mudug Insight Research Center Policy Press',
    page_count: 58
  },
  {
    id: 2,
    title: 'Fiscal Decentralization & Municipal Revenues in Central Somalia',
    publication_type: 'policy_brief',
    abstract: 'A briefing outlining tax framework modernization, automated receipts methods, and local revenue management systems across five central districts.',
    publication_date: '2026-04-18',
    download_count: 180,
    research_area: { id: 'economy', name: 'Economics & Trade' },
    authors: [{ first_name: 'Halima', last_name: 'Barre' }],
    slug: 'fiscal-decentralization-municipal-revenues',
    citation_institution: 'MIRC Policy Press',
    page_count: 12
  },
  {
    id: 3,
    title: 'Integrating Customary Law (Xeer) With State Judicial Structures',
    publication_type: 'working_paper',
    abstract: 'Exploring conflict mediation pathways, customary arbitration rules, and formal registries to integrate elders traditional decisions with district courts.',
    publication_date: '2026-03-05',
    download_count: 240,
    research_area: { id: 'governance', name: 'Governance & Peace' },
    authors: [{ first_name: 'Ali', last_name: 'Gedi' }, { first_name: 'Ahmed', last_name: 'Mohamud' }],
    slug: 'integrating-customary-law-with-state-judicial-structures',
    citation_institution: 'MIRC Governance Series',
    page_count: 42
  },
  {
    id: 4,
    title: 'Mudug Household Census & Water Security Survey Raw Dataset',
    publication_type: 'dataset',
    abstract: 'An anonymized survey CSV repository tracking water tank allocations, household sizes, farming yields, and migration frequencies of 1,200 rural families.',
    publication_date: '2025-11-20',
    download_count: 95,
    research_area: { id: 'climate', name: 'Climate & Resilience' },
    authors: [{ first_name: 'MIRC', last_name: 'Data Team' }],
    slug: 'mudug-household-census-water-security',
    citation_institution: 'MIRC Open Data Project',
    page_count: 0
  }
]

const MOCK_TRENDING = [
  { id: 1, title: 'Somalia Climate Adaptations Assessment 2026', downloads: 320, type: 'Report' },
  { id: 3, title: 'Customary Law (Xeer) Integration Study', downloads: 240, type: 'Working Paper' },
  { id: 2, title: 'Fiscal Decentralization & Revenues Brief', downloads: 180, type: 'Policy Brief' }
]

export default function Publications() {
  const [search, setSearch] = useState('')
  const [format, setFormat] = useState('')
  const [year, setYear] = useState('')
  const [activeCitationPub, setActiveCitationPub] = useState(null)
  const [copiedFormat, setCopiedFormat] = useState(null)

  // Fetch Publications
  const { data: publicationsData, isLoading } = useQuery({
    queryKey: ['publications', search, format, year],
    queryFn: async () => {
      try {
        const params = {}
        if (search) params.search = search
        if (format) params.publication_type = format
        if (year) params.publication_date = year
        const response = await api.get('/publications/', { params })
        return response.data.results
      } catch (err) {
        // Filter mock data locally
        return MOCK_PUBLICATIONS.filter((pub) => {
          const matchSearch = search ? pub.title.toLowerCase().includes(search.toLowerCase()) || pub.abstract.toLowerCase().includes(search.toLowerCase()) : true
          const matchFormat = format ? pub.publication_type === format : true
          const matchYear = year ? pub.publication_date.startsWith(year) : true
          return matchSearch && matchFormat && matchYear
        })
      }
    },
    initialData: MOCK_PUBLICATIONS
  })

  const getCitations = (pub) => {
    const yStr = new Date(pub.publication_date).getFullYear()
    const firstAuthor = pub.authors && pub.authors[0] ? `${pub.authors[0].last_name}, ${pub.authors[0].first_name.charAt(0)}.` : 'Mudug Insight Research Center'
    const titleStr = pub.title
    const instStr = pub.citation_institution || 'Mudug Insight Research Center Policy Press'
    
    return {
      apa: `${firstAuthor} (${yStr}). ${titleStr}. ${instStr}.`,
      mla: `${firstAuthor} "${titleStr}." ${instStr}, ${yStr}.`,
      chicago: `${firstAuthor} "${titleStr}." ${instStr}, ${yStr}.`,
      bibtex: `@techreport{mirc${pub.id},\n  author = {${pub.authors && pub.authors[0] ? pub.authors[0].last_name : 'MIRC'}},\n  title = {${titleStr}},\n  institution = {${instStr}},\n  year = {${yStr}}\n}`
    }
  }

  const handleCopyCitation = (text, fmt) => {
    navigator.clipboard.writeText(text)
    setCopiedFormat(fmt)
    setTimeout(() => setCopiedFormat(null), 2000)
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen py-16">
      <div className="container-custom space-y-16">
        
        {/* 1. Publications Hero */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full border border-primary/20"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-secondary-300">Digital Archive</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-905 dark:text-white tracking-tight">
            Research Library
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Access free policy briefs, research papers, peer-reviewed reports, and raw datasets concerning local development.
          </p>
        </div>

        {/* 2. Featured Major Report Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 rounded-3xl p-8 hover:shadow-xl transition-all shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Cover Mockup */}
            <div className="lg:col-span-4 bg-gradient-to-br from-primary via-[#1F1E5E] to-secondary rounded-2xl p-6 text-white flex flex-col justify-between border border-white/5 relative overflow-hidden aspect-[3/4] max-h-[300px]">
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]" />
              <div className="relative z-10 space-y-2">
                <span className="text-[8px] uppercase tracking-widest font-extrabold text-accent">MIRC Publications</span>
                <h3 className="font-heading font-extrabold text-sm leading-snug">Somalia Climate Adaptations Assessment</h3>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[8px] font-bold text-slate-350">
                <span>58 Pages</span>
                <span>APA Verified</span>
              </div>
            </div>

            {/* Publication details */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850">Featured Report</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">May 2026</span>
                </div>

                <h2 className="text-xl md:text-2xl font-heading font-extrabold text-slate-905 dark:text-white leading-tight">
                  Somalia Climate Adaptations Assessment 2026: Dryland Management Guidelines
                </h2>
                
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light">
                  An extensive field audit evaluating groundwater extraction rates, drought vulnerability patterns, and local dryland agricultural resilience models in central Somalia. Includes direct action points for water management ministries.
                </p>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                  <User size={13} className="text-secondary" />
                  <span>Authors: Amina Yusuf, Hassan Dahir</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-6 mt-6 border-t border-slate-50 dark:border-slate-850">
                <button
                  onClick={() => setActiveCitationPub(MOCK_PUBLICATIONS[0])}
                  className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <Quote size={13} /> Cite Report
                </button>
                <a 
                  href="#"
                  onClick={e => { e.preventDefault(); alert('Downloading PDF...') }}
                  className="px-5 py-2.5 bg-primary hover:bg-primary-600 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-md shadow-primary/20"
                >
                  <Download size={13} /> Download PDF
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* 3. Main Split: Filters & Library list */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Filters & Trending */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Filter Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-6 rounded-3xl shadow-sm space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
                <Filter size={13} /> Filter Archive
              </h3>

              {/* Search Keywords */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Search Keywords</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={13} />
                  <input
                    type="text"
                    placeholder="Search titles, abstracts, tags..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                  />
                </div>
              </div>

              {/* Year Select */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Publication Year</label>
                <input
                  type="number"
                  placeholder="e.g. 2026"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                />
              </div>

              {/* Formats list select */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Document Formats</label>
                <div className="flex flex-col gap-1.5">
                  {FORMATS.map((f) => {
                    const isSelected = format === f.value
                    return (
                      <button
                        key={f.value}
                        onClick={() => setFormat(f.value)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                          isSelected
                            ? 'bg-primary border-primary text-white font-bold'
                            : 'bg-slate-50 dark:bg-slate-955 border-slate-200 dark:border-slate-800 text-slate-605 dark:text-slate-400 hover:border-slate-350 dark:hover:border-slate-750'
                        }`}
                      >
                        {f.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <button
                onClick={() => { setSearch(''); setFormat(''); setYear('') }}
                className="w-full btn-outline py-2.5 text-xs flex items-center justify-center gap-1.5 mt-2 border border-slate-200 dark:border-slate-800"
              >
                <X size={13} /> Reset Filters
              </button>
            </div>

            {/* Trending Sidebar */}
            <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-6 rounded-3xl shadow-sm space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
                <TrendingUp size={13} className="text-secondary" /> Most Downloaded
              </h3>
              <div className="space-y-3">
                {MOCK_TRENDING.map((trend, idx) => (
                  <div key={trend.id} className="text-xs font-semibold leading-tight flex gap-2">
                    <span className="text-secondary font-bold font-mono">#{idx+1}</span>
                    <div className="space-y-0.5">
                      <h4 className="text-slate-900 dark:text-white line-clamp-1">{trend.title}</h4>
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{trend.downloads} Downloads / {trend.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right panel: Library list */}
          <div className="lg:col-span-8 space-y-4">
            {isLoading ? (
              <div className="text-center py-12">Loading...</div>
            ) : publicationsData && publicationsData.length > 0 ? (
              publicationsData.map((pub) => (
                <div 
                  key={pub.id}
                  className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 rounded-2xl p-6 shadow-sm hover:border-secondary/25 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-2">
                      <span className="text-secondary">{pub.research_area.name}</span>
                      <span className="px-2 py-0.5 bg-primary/5 dark:bg-primary/20 text-primary dark:text-secondary rounded">{pub.publication_type.replace('_', ' ')}</span>
                    </div>

                    <h3 className="font-heading font-bold text-sm text-slate-905 dark:text-white leading-tight mb-2">
                      {pub.title}
                    </h3>
                    
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light mb-3">
                      {pub.abstract}
                    </p>
                    
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                      <User size={12} className="text-secondary" />
                      <span>By: {pub.authors.map(a => `${a.first_name} ${a.last_name}`).join(', ')}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-50 dark:border-slate-850 text-[10px] font-bold text-slate-450 mt-4 flex justify-between items-center">
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1"><Calendar size={11} />{new Date(pub.publication_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}</span>
                      <span className="flex items-center gap-1"><Download size={11} />{pub.download_count} downloads</span>
                      {pub.page_count > 0 && <span className="flex items-center gap-1"><FileText size={11} />{pub.page_count} Pages</span>}
                    </div>

                    <div className="flex gap-3">
                      <button 
                        onClick={() => setActiveCitationPub(pub)}
                        className="text-slate-550 dark:text-slate-400 hover:text-secondary flex items-center gap-0.5"
                      >
                        <Quote size={11} /> Cite
                      </button>
                      <Link 
                        to={`/publications/${pub.slug}`}
                        className="text-secondary hover:text-secondary-650 flex items-center gap-0.5"
                      >
                        Read Online <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-205 dark:border-slate-850 p-8">
                <BookOpen size={36} className="text-slate-350 dark:text-slate-700 mx-auto mb-3" />
                <p className="text-xs text-slate-500">No publications match the filter criteria.</p>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Citation Assistant Modal */}
      <AnimatePresence>
        {activeCitationPub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-100 dark:border-slate-800"
            >
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <h4 className="font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Quote size={18} className="text-secondary" />
                  Citation Helper
                </h4>
                <button
                  onClick={() => setActiveCitationPub(null)}
                  className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors bg-slate-50 dark:bg-slate-950"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="text-xs font-heading font-extrabold text-slate-900 dark:text-white line-clamp-2 mb-4 leading-snug">
                {activeCitationPub.title}
              </p>

              <div className="space-y-4">
                {Object.entries(getCitations(activeCitationPub)).map(([fmt, text]) => (
                  <div key={fmt} className="space-y-1">
                    <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-slate-400">
                      <span>{fmt === 'bibtex' ? 'BibTeX' : fmt.toUpperCase()}</span>
                      <button
                        onClick={() => handleCopyCitation(text, fmt)}
                        className="flex items-center gap-1 text-secondary hover:text-secondary-600 transition-colors font-bold"
                      >
                        {copiedFormat === fmt ? (
                          <><Check size={11} /> Copied</>
                        ) : (
                          <><Copy size={11} /> Copy</>
                        )}
                      </button>
                    </div>
                    <pre className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-[10px] whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-350 font-sans border border-slate-100 dark:border-slate-850 overflow-x-auto">
                      {text}
                    </pre>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
