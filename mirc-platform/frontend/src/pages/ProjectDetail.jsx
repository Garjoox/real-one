import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../lib/axios'
import { ArrowLeft, Calendar, MapPin, DollarSign, Users, Building2, Briefcase, Award, CheckCircle } from 'lucide-react'

export default function ProjectDetail() {
  const { slug } = useParams()
  const [activeSlide, setActiveSlide] = useState(0)

  const { data: project, isLoading } = useQuery({
    queryKey: ['project', slug],
    queryFn: async () => {
      const response = await api.get(`/projects/${slug}/`)
      return response.data
    },
  })

  if (isLoading) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  if (!project) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center text-center p-6">
        <Building2 size={40} className="text-slate-350 mb-3" />
        <h3 className="font-heading font-bold text-sm text-slate-800 dark:text-white">Project Not Found</h3>
        <Link to="/projects" className="text-secondary hover:underline text-xs mt-2">Back to Initiatives</Link>
      </div>
    )
  }

  const getStatusColor = (status) => {
    const colors = {
      upcoming: 'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400',
      ongoing: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400',
      completed: 'bg-slate-50 text-slate-700 dark:bg-slate-850/60 dark:text-slate-305',
      on_hold: 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400',
    }
    return colors[status] || colors.upcoming
  }

  return (
    <div className="h-full w-full flex flex-col p-6 overflow-hidden">
      {/* Header Row */}
      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/80 pb-4 mb-6 flex-shrink-0 gap-4">
        <div className="flex items-center gap-3">
          <Link 
            to="/projects" 
            className="p-2 border border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl transition-all text-slate-500"
          >
            <ArrowLeft size={14} />
          </Link>
          <div>
            <h1 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white truncate max-w-md">
              {project.title}
            </h1>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1.5 mt-0.5">
              <MapPin size={10} className="text-secondary" />
              {project.location || 'Somalia'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-lg ${getStatusColor(project.status)}`}>
            {project.status.replace('_', ' ')}
          </span>
          {project.is_featured && (
            <span className="px-2.5 py-1 bg-secondary/15 text-secondary text-[10px] font-bold rounded-lg uppercase tracking-wider">Featured</span>
          )}
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden items-stretch">
        {/* Left Column: Media & Text (Scrollable) */}
        <div className="lg:col-span-8 flex flex-col overflow-hidden space-y-6">
          {/* Gallery display */}
          {project.images && project.images.length > 0 && (
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-100 dark:border-slate-850/80 max-h-[240px] flex-shrink-0">
              <img
                src={project.images[activeSlide].image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              {project.images.length > 1 && (
                <div className="absolute bottom-2.5 left-0 right-0 flex gap-1.5 justify-center">
                  {project.images.map((img, idx) => (
                    <button
                      key={img.id}
                      onClick={() => setActiveSlide(idx)}
                      className={`w-2.5 h-2.5 rounded-full border transition-all ${activeSlide === idx ? 'bg-secondary border-white scale-110' : 'bg-white/40 border-transparent'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Description details */}
          <div className="flex-grow card bg-white dark:bg-slate-900/40 p-6 overflow-y-auto space-y-4 border border-slate-100 dark:border-slate-800/80">
            <div>
              <h4 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider mb-2">Initiative Scope</h4>
              <p className="text-slate-550 dark:text-slate-400 text-xs leading-relaxed whitespace-pre-wrap">
                {project.description}
              </p>
            </div>

            {project.outcomes && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <h4 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider mb-3">Expected Policy Deliverables</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {project.outcomes.split('\n').filter(line => line.trim()).map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-2 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850">
                      <CheckCircle size={14} className="text-secondary mt-0.5 flex-shrink-0" />
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-normal">{outcome}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Widgets */}
        <div className="lg:col-span-4 space-y-4 flex flex-col justify-between overflow-hidden">
          {/* Metadata */}
          <div className="card bg-white dark:bg-slate-900/60 p-5 space-y-3 border border-slate-100 dark:border-slate-800/80 flex-shrink-0">
            <h4 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-1.5">
              <Briefcase size={14} className="text-secondary" />
              Project Metrics
            </h4>
            <div className="space-y-2.5 text-[11px]">
              <div className="flex justify-between items-center">
                <span className="text-slate-450 font-semibold">Start Date</span>
                <span className="text-slate-850 dark:text-slate-200 font-bold flex items-center gap-1">
                  <Calendar size={12} className="text-secondary" />
                  {project.start_date}
                </span>
              </div>
              {project.end_date && (
                <div className="flex justify-between items-center">
                  <span className="text-slate-450 font-semibold">Estimated End</span>
                  <span className="text-slate-850 dark:text-slate-200 font-bold flex items-center gap-1">
                    <Calendar size={12} className="text-secondary" />
                    {project.end_date}
                  </span>
                </div>
              )}
              {project.budget && (
                <div className="flex justify-between items-center">
                  <span className="text-slate-450 font-semibold">Total Budget</span>
                  <span className="text-emerald-500 font-bold flex items-center gap-1">
                    <DollarSign size={12} />
                    ${Number(project.budget).toLocaleString()}
                  </span>
                </div>
              )}
              {project.donor && (
                <div className="flex justify-between items-center pt-2 border-t border-slate-50 dark:border-slate-850">
                  <span className="text-slate-450 font-semibold">Grant Agency</span>
                  <span className="text-primary dark:text-slate-200 font-extrabold truncate max-w-[150px]">{project.donor}</span>
                </div>
              )}
            </div>
          </div>

          {/* Team Members */}
          {project.team_members && project.team_members.length > 0 && (
            <div className="card bg-white dark:bg-slate-900/60 p-5 border border-slate-100 dark:border-slate-800/80 flex-grow flex flex-col overflow-hidden">
              <h4 className="font-heading font-bold text-xs uppercase text-slate-400 tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2 mb-3 flex-shrink-0 flex items-center gap-1.5">
                <Users size={14} className="text-secondary" />
                Research Team
              </h4>
              <div className="flex-grow overflow-y-auto space-y-3 pr-1">
                {project.team_members.map((member) => (
                  <div key={member.id} className="flex items-center space-x-2.5">
                    {member.profile_picture ? (
                      <img
                        src={member.profile_picture}
                        alt={member.first_name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-100 dark:border-slate-800"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-slate-100 dark:bg-slate-850 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-800">
                        <Users size={14} className="text-slate-400" />
                      </div>
                    )}
                    <div>
                      <p className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-tight">
                        {member.first_name} {member.last_name}
                      </p>
                      <p className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">{member.role.replace('_', ' ')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Research Area Tag */}
          {project.research_area && (
            <div className="card bg-white dark:bg-slate-900/60 p-4 border border-slate-100 dark:border-slate-800/80 flex-shrink-0 text-center space-y-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Thematic Area</span>
              <Link
                to={`/publications?area=${project.research_area.id}`}
                className="text-xs px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 hover:border-secondary hover:text-secondary rounded-xl font-semibold transition-colors block text-slate-700 dark:text-slate-350 truncate"
              >
                {project.research_area.name}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
