import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import api from '../lib/axios'
import { Search, Calendar, Tag, User, ArrowRight, BookOpen, Clock, MapPin, Send } from 'lucide-react'

const MOCK_NEWS = [
  {
    id: 1,
    title: 'MIRC Concludes Galkacyo Decentralization & Local Governance Workshop',
    category: 'Events',
    created_at: '2026-06-10T12:00:00Z',
    author: { first_name: 'MIRC', last_name: 'Editorial' },
    content: 'MIRC researchers hosted regional ministry directors, municipal authorities, and civic leaders in Galkacyo to debate local fiscal autonomy structures, automated district-level accounting registers, and resource sharing models. The workshop resulted in a draft checklist to align state and federal revenues.',
    featured_image: '',
    view_count: 145
  },
  {
    id: 2,
    title: 'UN-Assisted Grant Allocation Secured to Scale Climate dryland Water research',
    category: 'Announcements',
    created_at: '2026-05-28T09:30:00Z',
    author: { first_name: 'Dr. Amina', last_name: 'Yusuf' },
    content: 'MIRC has received structural funding support from UNDP and the Horn of Africa Initiative. This funding will scale our micro-weather survey nodes and fund dryland agricultural cooperative bootcamps across 5 central districts over the next 18 months.',
    featured_image: '',
    view_count: 98
  },
  {
    id: 3,
    title: 'OPINION: Decentralized Taxation is Key to Durable Somali Federalism',
    category: 'Opinion',
    created_at: '2026-05-02T10:15:00Z',
    author: { first_name: 'Prof. Ahmed', last_name: 'Mohamud' },
    content: 'For federal state structures to mature, district administrations must maintain predictable, audited local funding sources. Relying purely on foreign grant aid delays institutional growth and reduces grassroot democratic accountability. MIRC economic survey models show local traders support automated tax compliance if revenues fund local security councils directly.',
    featured_image: '',
    view_count: 210
  }
]

const MOCK_EVENTS = [
  { title: ' Horn of Africa Climate Adaptation Dialogue', date: 'June 25, 2026', time: '10:00 AM (EAT)', type: 'Webinar', loc: 'Zoom Portal' },
  { title: 'Central Somalia Peacebuilding & Decentralization Symposium', date: 'July 14, 2026', time: '09:00 AM', type: 'Conference', loc: 'MIRC HQ, Galkacyo' }
]

export default function News() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  // Fetch News
  const { data: newsData, isLoading } = useQuery({
    queryKey: ['news', search, category],
    queryFn: async () => {
      try {
        const params = {}
        if (search) params.search = search
        if (category) params.category = category
        const response = await api.get('/news/', { params })
        return response.data.results
      } catch (err) {
        return MOCK_NEWS.filter((item) => {
          const matchSearch = search ? item.title.toLowerCase().includes(search.toLowerCase()) || item.content.toLowerCase().includes(search.toLowerCase()) : true
          const matchCat = category ? item.category.toLowerCase() === category.toLowerCase() : true
          return matchSearch && matchCat
        })
      }
    },
    initialData: MOCK_NEWS
  })

  // Separate Hero article and rest
  const heroArticle = newsData && newsData[0] ? newsData[0] : null
  const otherArticles = newsData ? newsData.slice(1) : []

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen py-16">
      <div className="container-custom space-y-16">
        
        {/* 1. News Hero Banner */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full border border-primary/20"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-secondary-300">Dispatch Portal</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-905 dark:text-white tracking-tight">
            News & Insights
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Policy updates, workshop reviews, media dispatches, and scholarly opinion commentaries from our expert panels.
          </p>
        </div>

        {/* 2. Featured Landscape Hero Article */}
        {heroArticle && (
          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 rounded-3xl p-8 hover:shadow-xl transition-all shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Image box placeholder (editorial styling) */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#1F1E5E] to-primary rounded-2xl p-6 text-white flex flex-col justify-between border border-white/5 relative overflow-hidden aspect-[4/3] max-h-[300px]">
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:25px_25px]" />
                <div className="relative z-10 space-y-2">
                  <span className="text-[9px] uppercase tracking-widest font-extrabold text-accent">MIRC Insights</span>
                  <h3 className="font-heading font-extrabold text-sm leading-snug">{heroArticle.title.split(': ')[1] || heroArticle.title}</h3>
                </div>
                <div className="border-t border-white/10 pt-3 text-[8px] font-bold text-slate-350">
                  <span>MIRC Dispatch Room</span>
                </div>
              </div>

              {/* Text content */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-105 dark:border-slate-800 pb-3">
                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-slate-50 dark:bg-slate-950 px-2.5 py-0.5 rounded border border-slate-100 dark:border-slate-850">{heroArticle.category}</span>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{new Date(heroArticle.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>

                  <h2 className="text-xl md:text-2xl font-heading font-extrabold text-slate-905 dark:text-white leading-tight">
                    {heroArticle.title}
                  </h2>
                  
                  <p className="text-slate-550 dark:text-slate-400 text-xs leading-relaxed font-light line-clamp-4">
                    {heroArticle.content}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                    <User size={13} className="text-secondary" />
                    <span>By: {heroArticle.author.first_name} {heroArticle.author.last_name}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-50 dark:border-slate-850 mt-6 flex justify-between items-center text-[10px] font-bold text-slate-450">
                  <span>{heroArticle.view_count || 120} views recorded</span>
                  <Link to="/news" className="text-secondary hover:text-secondary-650 flex items-center gap-1">
                    Read Story Details <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Columns: Other articles & Events timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: News list */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-heading font-extrabold text-base text-slate-905 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
              Latest Articles & Commentary
            </h3>
            
            {isLoading ? (
              <div>Loading...</div>
            ) : otherArticles.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {otherArticles.map((art) => (
                  <div key={art.id} className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 rounded-2xl p-6 shadow-sm hover:border-secondary/25 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-2">
                        <span className="text-secondary">{art.category}</span>
                        <span>{new Date(art.created_at).toLocaleDateString()}</span>
                      </div>
                      <h4 className="font-heading font-bold text-sm text-slate-905 dark:text-white leading-tight mb-2">
                        {art.title}
                      </h4>
                      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3 font-light mb-3">
                        {art.content}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-50 dark:border-slate-850 text-[10px] font-bold text-slate-450 flex justify-between items-center">
                      <span>By: {art.author.first_name} {art.author.last_name}</span>
                      <Link to="/news" className="text-secondary hover:text-secondary-650 flex items-center gap-0.5">
                        Read Article <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-400">No additional articles found. Use filter parameters.</div>
            )}
          </div>

          {/* Right panel: Events & Announcements Timeline */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-heading font-extrabold text-base text-slate-905 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
              Upcoming Events & Seminars
            </h3>

            <div className="space-y-4">
              {MOCK_EVENTS.map((evt, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-5 rounded-2xl shadow-sm space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-50 dark:border-slate-850 pb-2">
                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850">
                      {evt.type}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">{evt.date}</span>
                  </div>
                  <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-tight">
                    {evt.title}
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-slate-500">
                    <span className="flex items-center gap-1"><Clock size={11} />{evt.time}</span>
                    <span className="flex items-center gap-1"><MapPin size={11} />{evt.loc}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter Subscription Box */}
            <div className="bg-gradient-to-br from-primary to-primary-900 text-white p-6 rounded-2xl border border-white/5 shadow-md space-y-4 relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]" />
              <div className="relative z-10 space-y-2 text-center">
                <span className="text-[8px] uppercase tracking-widest font-extrabold text-accent">MIRC Alerts</span>
                <h4 className="font-heading font-bold text-xs">Subscribe to Policy Alerts</h4>
                <p className="text-white/75 text-[10px] leading-relaxed font-light">Receive notifications when new briefs or datasets are released.</p>
                <form onSubmit={e => { e.preventDefault(); alert('Subscribed!') }} className="flex gap-2 pt-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter email..."
                    className="flex-grow px-3 py-2 bg-white/10 border border-white/25 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-secondary text-[11px]"
                  />
                  <button type="submit" className="px-4 py-2 bg-accent hover:bg-accent-400 text-slate-900 rounded-lg text-[10px] font-bold transition-all">
                    Join
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
