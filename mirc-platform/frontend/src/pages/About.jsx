import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Target, Eye, Heart, Award, ShieldAlert, Globe, CheckCircle2, Users, MapPin, Briefcase } from 'lucide-react'

const VALUES = [
  { icon: Award, title: 'Academic Rigor', desc: 'Employing recognized international methodologies, double-blind peer reviews, and verified sampling frameworks.' },
  { icon: Eye, title: 'Absolute Integrity', desc: 'Unbiased analysis and research, completely free from external political alignments or donor policy influence.' },
  { icon: Heart, title: 'Local Partnerships', desc: 'Working closely with central Somali communities, building local researchers capacity, and respect for tradition.' }
]

const TIMELINE = [
  { year: '2018', title: 'MIRC Foundation', desc: 'Established in Galkacyo, Mudug as an independent policy think-tank to fill critical governance data gaps in central Somalia.' },
  { year: '2020', title: 'Field Network Expansion', desc: 'Established permanent local surveyor nodes across Galmudug and Puntland districts, improving data gathering capabilities.' },
  { year: '2022', title: 'Digital Library Release', desc: 'Launched MIRC research repository, offering public ministries and academic circles free access to raw datasets and briefs.' },
  { year: '2024', title: 'Federal Policy Integration', desc: 'MIRC climate resilience proposals and rural economic frameworks integrated into regional development policies.' },
  { year: 'Today', title: 'National Policy Research Node', desc: 'Recognized as a leading research organization on climate adaptation, local peacebuilding, and stats monitoring.' }
]

const ORG_DETAILS = {
  board: { title: 'Board of Trustees', role: 'Institutional Oversight', desc: 'Composed of distinguished Somali policy scholars, legal experts, and civic leaders providing institutional guidance and compliance audit.' },
  director: { title: 'Prof. Ahmed Mohamud', role: 'Executive Director', desc: 'Responsible for strategic management, project coordination, state-level liaisons, and partnership contracts.' },
  advisory: { title: 'Advisory Review Panel', role: 'Methodological Quality Control', desc: 'International reviewer network ensuring publications align with global academic standards and guidelines.' },
  researchers: { title: 'Thematic Research Units', role: 'Primary Research Division', desc: 'Divided into Climate, Economics, Governance, Security, and Education departments. Tasked with analysis and report drafting.' },
  field: { title: 'Field Operations & Data Teams', role: 'Data Collection Nodes', desc: 'Bilingual local field officers coordinating household census surveys, localized water audits, and focus groups.' }
}

export default function About() {
  const [selectedNode, setSelectedNode] = useState(null)

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen py-16">
      <div className="container-custom space-y-24">
        
        {/* 1. About Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 bg-primary/5 dark:bg-primary/20 px-4 py-1.5 rounded-full border border-primary/10"
            >
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-secondary-300">About Mudug Insight</span>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-905 dark:text-white tracking-tight">
              Advancing Knowledge, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent font-extrabold">
                Strengthening Institutions
              </span>
            </h1>
            
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-light">
              Mudug Insight Research Center (MIRC) is an independent, non-profit policy research institute founded to foster state capacity, promote community reconciliation, and design adaptive climate strategies for Somalia through the production of high-fidelity empirical research.
            </p>

            {/* Mission Statement Box */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm space-y-2">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Target className="text-secondary" size={16} />
                Institutional Mission
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed italic font-light">
                "To conduct high-quality, independent socioeconomic and environmental research that translates complex data matrices into actionable development policies, while developing the next generation of Somali policy scholars."
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Visual Abstract Design */}
            <div className="w-full max-w-[380px] aspect-square bg-gradient-to-br from-primary to-primary-900 text-white rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative border border-white/5">
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" />
              <div className="relative z-10 space-y-4">
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-white/10 px-3 py-1 rounded-full border border-white/10">Value Matrix</span>
                <h3 className="font-heading font-extrabold text-lg leading-tight">Our Core Vision</h3>
                <p className="text-white/80 text-xs leading-relaxed font-light">
                  To serve as Somalia's preeminent research hub, recognized globally for data integrity, local insights accuracy, and policy inputs that drive socio-ecological stability.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4 flex gap-4 text-center mt-6 text-[9px] font-bold text-slate-350 uppercase">
                <span>✓ Fact-Driven</span>
                <span>✓ Peer-Reviewed</span>
                <span>✓ Neutral Portal</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Core Values Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">Foundations</span>
            <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-slate-905 dark:text-white">Our Institutional Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((val, idx) => {
              const Icon = val.icon
              return (
                <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 shadow-sm text-center">
                  <div className="w-10 h-10 bg-primary/5 dark:bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-4 border border-primary/10">
                    <Icon className="text-primary dark:text-secondary" size={20} />
                  </div>
                  <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white mb-2">{val.title}</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-light">{val.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* 3. History Timeline */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">Historical Path</span>
            <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-slate-905 dark:text-white">Our Story & Growth stages</h2>
          </div>

          <div className="flex flex-col border-l border-slate-250 dark:border-slate-800 pl-6 space-y-8 max-w-3xl mx-auto">
            {TIMELINE.map((step, idx) => (
              <div key={idx} className="relative">
                <span className="absolute left-[-31px] top-1.5 w-3 h-3 bg-secondary rounded-full border-2 border-slate-50 dark:border-slate-950" />
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">{step.year}</span>
                  <h4 className="font-heading font-bold text-xs text-slate-905 dark:text-white leading-tight">{step.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Why Our Research Matters */}
        <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850">Impact Analysis</span>
              <h2 className="text-2xl font-heading font-extrabold text-slate-905 dark:text-white leading-snug">Why MIRC Research Matters</h2>
              <p className="text-slate-550 dark:text-slate-400 text-xs md:text-sm leading-relaxed font-light">
                In complex environments, policies drafted without localized field statistics run the risk of structural failure. MIRC provides critical clarity by deploying survey teams directly to regional communities. Our data has been utilized by federal planning committees, UN developmental agencies, and municipal councils to target water infrastructure investments and optimize dispute resolution structures.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-end gap-3 flex-wrap">
              <div className="p-5 bg-slate-50 dark:bg-slate-955 rounded-2xl border border-slate-150 dark:border-slate-850 w-full text-center">
                <span className="block text-3xl font-heading font-extrabold text-secondary">22+</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Active Programs Audited</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Organizational Structure Chart */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">Governance</span>
            <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-slate-905 dark:text-white">Organizational Structure</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light">
              Select any block in the structural chart to review responsibilities and operational roles.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            {/* Diagram */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-205 dark:border-slate-850 flex items-center justify-center">
              <svg viewBox="0 0 500 320" className="w-full max-w-[420px] h-auto font-heading font-bold text-[9px] select-none">
                <path d="M 250 50 L 250 110 M 250 140 L 250 200 M 150 200 L 350 200 M 150 200 L 150 260 M 350 200 L 350 260 M 150 125 L 80 125 M 350 125 L 420 125" 
                      className="stroke-slate-300 dark:stroke-slate-800" strokeWidth="2" strokeDasharray="3 3" />
                
                <g onClick={() => setSelectedNode('board')} className="cursor-pointer">
                  <rect x="175" y="20" width="150" height="30" rx="8" className={`fill-primary stroke-primary-600 transition-all ${selectedNode === 'board' ? 'fill-secondary' : ''}`} />
                  <text x="250" y="38" textAnchor="middle" fill="white" className="text-[8px] font-semibold">Board of Trustees</text>
                </g>
                <g onClick={() => setSelectedNode('advisory')} className="cursor-pointer">
                  <rect x="25" y="110" width="110" height="30" rx="8" className={`fill-slate-700 dark:fill-slate-800 transition-all ${selectedNode === 'advisory' ? 'fill-secondary' : ''}`} />
                  <text x="80" y="128" textAnchor="middle" fill="white" className="text-[8px]">Advisory Review Board</text>
                </g>
                <g onClick={() => setSelectedNode('director')} className="cursor-pointer">
                  <rect x="175" y="110" width="150" height="30" rx="8" className={`fill-primary stroke-primary-600 transition-all ${selectedNode === 'director' ? 'fill-secondary' : ''}`} />
                  <text x="250" y="128" textAnchor="middle" fill="white" className="text-[8px] font-semibold">Executive Director</text>
                </g>
                <g onClick={() => setSelectedNode('researchers')} className="cursor-pointer">
                  <rect x="175" y="200" width="150" height="30" rx="8" className={`fill-primary stroke-primary-600 transition-all ${selectedNode === 'researchers' ? 'fill-secondary' : ''}`} />
                  <text x="250" y="218" textAnchor="middle" fill="white" className="text-[8px] font-semibold">Director of Research</text>
                </g>
                <g onClick={() => setSelectedNode('researchers')} className="cursor-pointer">
                  <rect x="75" y="260" width="140" height="30" rx="8" className={`fill-slate-700 dark:fill-slate-800 transition-all ${selectedNode === 'researchers' ? 'fill-secondary' : ''}`} />
                  <text x="145" y="278" textAnchor="middle" fill="white" className="text-[8px]">Thematic Research Units</text>
                </g>
                <g onClick={() => setSelectedNode('field')} className="cursor-pointer">
                  <rect x="285" y="260" width="140" height="30" rx="8" className={`fill-slate-700 dark:fill-slate-800 transition-all ${selectedNode === 'field' ? 'fill-secondary' : ''}`} />
                  <text x="355" y="278" textAnchor="middle" fill="white" className="text-[8px]">Field Operations Teams</text>
                </g>
              </svg>
            </div>

            {/* Sidebar explainer */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {selectedNode ? (
                  <motion.div
                    key={selectedNode}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-6 rounded-2xl shadow-sm text-xs leading-relaxed space-y-3"
                  >
                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-secondary">{ORG_DETAILS[selectedNode].role}</span>
                    <h3 className="font-heading font-extrabold text-sm text-slate-905 dark:text-white leading-tight">
                      {ORG_DETAILS[selectedNode].title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 font-light">
                      {ORG_DETAILS[selectedNode].desc}
                    </p>
                  </motion.div>
                ) : (
                  <div className="bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-850/80 p-8 rounded-2xl text-center text-xs text-slate-400 py-12">
                    <Users className="mx-auto mb-3" size={24} />
                    <p className="max-w-xs mx-auto leading-relaxed">Click on any specific block in the structure chart to review direct responsibilities.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
