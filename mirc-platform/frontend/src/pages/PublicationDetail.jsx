import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import api from '../lib/axios'
import { ArrowLeft, Download, Calendar, User, FileText, Share2, Quote, Eye, Copy, Check, ExternalLink, Minimize2, Maximize2 } from 'lucide-react'

export default function PublicationDetail() {
  const { slug } = useParams()
  const [copiedFormat, setCopiedFormat] = useState(null)
  const [showPdfReader, setShowPdfReader] = useState(false)

  const { data: publication, isLoading } = useQuery({
    queryKey: ['publication', slug],
    queryFn: async () => {
      const response = await api.get(`/publications/${slug}/`)
      return response.data
    },
  })

  const downloadMutation = useMutation({
    key: ['publication-download', slug],
    mutationFn: async () => {
      const response = await api.post(`/publications/${slug}/download/`)
      return response.data
    },
    onSuccess: (data) => {
      window.open(data.download_url, '_blank')
    },
  })

  if (isLoading) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  if (!publication) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center text-center p-6">
        <FileText size={40} className="text-slate-350 mb-3" />
        <h3 className="font-heading font-bold text-sm text-slate-800 dark:text-white">Publication Not Found</h3>
        <Link to="/publications" className="text-secondary hover:underline text-xs mt-2">Back to Library</Link>
      </div>
    )
  }

  const yearStr = new Date(publication.publication_date).getFullYear()
  const firstAuthor = publication.authors && publication.authors[0] 
    ? `${publication.authors[0].last_name || 'MIRC'}, ${publication.authors[0].first_name || 'Staff'}` 
    : 'Mudug Insight Research Center'
  const titleStr = publication.title
  const citationTexts = {
    apa: `${firstAuthor}. (${yearStr}). *${titleStr}*. Mudug Insight Research Center Policy Press.`,
    mla: `${firstAuthor}. "${titleStr}." *Mudug Insight Research Center*, ${yearStr}.`,
    chicago: `${firstAuthor}. "${titleStr}." Mudug Insight Research Center, ${yearStr}.`
  }

  const handleCopy = (text, format) => {
    navigator.clipboard.writeText(text)
    setCopiedFormat(format)
    setTimeout(() => setCopiedFormat(null), 2000)
  }

  return (
    <div className="h-full w-full flex flex-col p-6 overflow-hidden">
      {/* Header Row */}
      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/80 pb-4 mb-6 flex-shrink-0 gap-4">
        <div className="flex items-center gap-3">
          <Link 
            to="/publications" 
            className="p-2 border border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl transition-all text-slate-500"
          >
            <ArrowLeft size={14} />
          </Link>
          <div>
            <h1 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white truncate max-w-md">
              {publication.title}
            </h1>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1.5 mt-0.5">
              <Calendar size={10} className="text-secondary" />
              {new Date(publication.publication_date).toLocaleDateString()}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 bg-secondary/15 text-secondary text-[10px] font-bold rounded-lg uppercase tracking-wider">
            {publication.publication_type.replace('_', ' ')}
          </span>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden items-stretch">
        {/* Left Column: Cover & Text (Scrollable) */}
        <div className="lg:col-span-8 flex flex-col overflow-hidden space-y-6">
          {publication.cover_image && (
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-100 dark:border-slate-850/80 max-h-[200px] flex-shrink-0">
              <img
                src={publication.cover_image}
                alt={publication.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Abstract Text Box */}
          <div className="flex-grow card bg-white dark:bg-slate-900/40 p-6 overflow-y-auto space-y-4 border border-slate-100 dark:border-slate-800/80">
            <div>
              <h4 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider mb-2">Abstract</h4>
              <p className="text-slate-550 dark:text-slate-400 text-xs leading-relaxed whitespace-pre-wrap">
                {publication.abstract}
              </p>
            </div>

            {publication.keywords && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <h4 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider mb-2">Keywords</h4>
                <div className="flex flex-wrap gap-1.5">
                  {publication.keywords.split(',').map((keyword, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-slate-605 dark:text-slate-400 rounded-lg text-[10px] font-bold"
                    >
                      {keyword.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-4 flex flex-col justify-between overflow-hidden">
          {/* Authors Card */}
          <div className="card bg-white dark:bg-slate-900/60 p-5 border border-slate-100 dark:border-slate-800/80 flex-shrink-0 space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2">Contributors</h4>
            <div className="space-y-3 max-h-[120px] overflow-y-auto pr-1">
              {publication.authors.map((author) => (
                <div key={author.id} className="flex items-center space-x-2.5">
                  {author.profile_picture ? (
                    <img
                      src={author.profile_picture}
                      alt={author.first_name}
                      className="w-8 h-8 rounded-full object-cover border border-slate-150"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-slate-50 dark:bg-slate-850 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-800">
                      <User size={14} className="text-slate-400" />
                    </div>
                  )}
                  <div>
                    <p className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-tight">
                      {author.first_name} {author.last_name}
                    </p>
                    <p className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">{author.role.replace('_', ' ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats and actions */}
          <div className="card bg-white dark:bg-slate-900/60 p-5 border border-slate-100 dark:border-slate-800/80 flex-shrink-0 space-y-3 text-[11px] font-semibold text-slate-500">
            <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-850">
              <span className="flex items-center gap-1"><Eye size={13} /> {publication.view_count} Views</span>
              <span className="flex items-center gap-1"><Download size={13} /> {publication.download_count} Downloads</span>
            </div>
            
            {publication.pdf_file && (
              <div className="space-y-2 pt-1">
                <button
                  onClick={() => setShowPdfReader(true)}
                  className="w-full btn-primary py-2 text-xs"
                >
                  Read Document Inline
                </button>
                <button
                  onClick={() => downloadMutation.mutate()}
                  disabled={downloadMutation.isPending}
                  className="w-full btn-outline py-2 text-xs border border-slate-200 dark:border-slate-800"
                >
                  {downloadMutation.isPending ? 'Downloading...' : 'Download PDF File'}
                </button>
              </div>
            )}
          </div>

          {/* Citations Card */}
          <div className="card bg-white dark:bg-slate-900/60 p-5 border border-slate-100 dark:border-slate-800/80 flex-grow flex flex-col overflow-hidden">
            <h4 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2 mb-3 flex-shrink-0 flex items-center gap-1.5">
              <Quote size={12} className="text-secondary" />
              Citation Helper
            </h4>
            
            <div className="flex-grow overflow-y-auto space-y-3 pr-1 text-[10px]">
              {Object.entries(citationTexts).map(([fmt, txt]) => (
                <div key={fmt} className="p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850">
                  <div className="flex justify-between items-center font-bold text-slate-400 uppercase mb-1">
                    <span>{fmt.toUpperCase()}</span>
                    <button
                      onClick={() => handleCopy(txt, fmt)}
                      className="text-secondary font-bold hover:underline flex items-center gap-0.5"
                    >
                      {copiedFormat === fmt ? <Check size={10} /> : <Copy size={10} />}
                      {copiedFormat === fmt ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <p className="leading-relaxed text-slate-650 dark:text-slate-400 font-sans italic">{txt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PDF Inline Viewer overlay */}
      <AnimatePresence>
        {showPdfReader && publication.pdf_file && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800"
            >
              <div className="bg-slate-50 dark:bg-slate-950 p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <div className="flex items-center gap-2 text-slate-800 dark:text-white">
                  <FileText size={18} className="text-secondary" />
                  <h4 className="font-heading font-bold text-sm truncate max-w-lg">{publication.title}</h4>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => downloadMutation.mutate()}
                    className="p-2 bg-primary text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-primary-600 transition-colors"
                  >
                    <Download size={14} />
                    Download
                  </button>
                  <button
                    onClick={() => setShowPdfReader(false)}
                    className="p-2 text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Minimize2 size={16} />
                  </button>
                </div>
              </div>

              <div className="flex-grow w-full bg-slate-100 dark:bg-slate-950">
                <iframe
                  src={`${publication.pdf_file}#toolbar=0`}
                  title={publication.title}
                  className="w-full h-full border-none"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
