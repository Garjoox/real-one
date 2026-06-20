import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Info, Users, Briefcase } from 'lucide-react'

// Stylized region paths mapping (mocked shapes matching Somalia geography)
const REGIONS = [
  { id: 'bari', name: 'Bari', path: 'M 400 130 L 460 160 L 450 200 L 380 170 Z', projects: 8, leadResearcher: 'Dr. Yusuf Ali', mainFocus: 'Maritime Security & Fisheries' },
  { id: 'sanaag', name: 'Sanaag', path: 'M 320 120 L 400 130 L 380 170 L 310 160 Z', projects: 4, leadResearcher: 'Prof. Hodan Farah', mainFocus: 'Environmental Conservation' },
  { id: 'sool', name: 'Sool', path: 'M 310 160 L 380 170 L 360 210 L 290 190 Z', projects: 3, leadResearcher: 'Eng. Hassan Omar', mainFocus: 'Water Resource Management' },
  { id: 'togdheer', name: 'Togdheer', path: 'M 250 140 L 310 160 L 290 190 L 230 170 Z', projects: 5, leadResearcher: 'Dr. Deqo Aden', mainFocus: 'Livestock & Nomadic Economy' },
  { id: 'woqooyi_galbeed', name: 'Woqooyi Galbeed', path: 'M 180 130 L 250 140 L 230 170 L 160 150 Z', projects: 6, leadResearcher: 'Dr. Abdi Jama', mainFocus: 'Trade & Port Economics' },
  { id: 'awdal', name: 'Awdal', path: 'M 130 140 L 180 130 L 160 150 L 110 160 Z', projects: 3, leadResearcher: 'Prof. Maryam Haji', mainFocus: 'Cross-Border Trade' },
  { id: 'nugaal', name: 'Nugaal', path: 'M 340 210 L 410 215 L 390 255 L 320 250 Z', projects: 7, leadResearcher: 'Dr. Mohamed Elmi', mainFocus: 'Public Administration' },
  { id: 'mudug', name: 'Mudug (MIRC HQ)', path: 'M 290 250 L 390 255 L 360 300 L 260 290 Z', projects: 14, leadResearcher: 'Prof. Ahmed Mohamud', mainFocus: 'Governance & Climate Resilience' },
  { id: 'galgaduud', name: 'Galgaduud', path: 'M 240 290 L 360 300 L 330 340 L 210 320 Z', projects: 6, leadResearcher: 'Hassan Dahir', mainFocus: 'Peacebuilding & Mediation' },
  { id: 'hiiraan', name: 'Hiiraan', path: 'M 190 320 L 260 320 L 240 370 L 170 360 Z', projects: 5, leadResearcher: 'Fardowsa Ahmed', mainFocus: 'Agricultural Development' },
  { id: 'shabelle_dhexe', name: 'Middle Shabelle', path: 'M 240 370 L 290 350 L 270 410 L 220 400 Z', projects: 4, leadResearcher: 'Dr. Muse Barre', mainFocus: 'Riverine Flooding Management' },
  { id: 'banadir', name: 'Banadir (Mogadishu)', path: 'M 215 402 A 8 8 0 1 1 215 418 A 8 8 0 1 1 215 402 Z', projects: 11, leadResearcher: 'Dr. Leyla Abukar', mainFocus: 'Federalism & Urban Development' },
  { id: 'shabelle_hoose', name: 'Lower Shabelle', path: 'M 170 360 L 220 400 L 190 440 L 130 390 Z', projects: 6, leadResearcher: 'Eng. Abdullahi Gure', mainFocus: 'Food Security & Farming' },
  { id: 'bay', name: 'Bay', path: 'M 120 360 L 170 360 L 130 390 L 100 380 Z', projects: 4, leadResearcher: 'Dr. Amina Warsame', mainFocus: 'Public Health Research' },
  { id: 'bakool', name: 'Bakool', path: 'M 130 310 L 190 320 L 170 360 L 110 350 Z', projects: 3, leadResearcher: 'Hussein Aden', mainFocus: 'Nutrition & Local Governance' },
  { id: 'gedo', name: 'Gedo', path: 'M 60 340 L 130 310 L 110 350 L 50 380 Z', projects: 5, leadResearcher: 'Mohamed Yasin', mainFocus: 'Humanitarian & Resilience' },
  { id: 'jubada_dhexe', name: 'Middle Juba', path: 'M 90 390 L 140 390 L 110 440 L 60 430 Z', projects: 3, leadResearcher: 'Dr. Omar Sadiq', mainFocus: 'Biodiversity & Forest Protection' },
  { id: 'jubada_hoose', name: 'Lower Juba', path: 'M 50 430 L 110 440 L 80 500 L 20 480 Z', projects: 5, leadResearcher: 'Ayan Osman', mainFocus: 'Port Economics & Infrastructure' }
]

export default function SomaliaMap({ onRegionSelect, selectedRegion }) {
  const [hoveredRegion, setHoveredRegion] = useState(null)

  return (
    <div className="relative w-full h-full max-h-[450px] bg-slate-50 dark:bg-slate-900/40 rounded-3xl p-4 border border-slate-100 dark:border-slate-800/80 shadow-2xl flex flex-col items-center justify-between overflow-hidden">
      <div className="w-full flex items-center justify-between mb-3 border-b border-slate-100 dark:border-slate-800/80 pb-3 flex-shrink-0">
        <div>
          <h4 className="font-heading font-bold text-sm text-primary dark:text-white flex items-center gap-1.5 leading-none">
            <MapPin size={16} className="text-secondary" />
            Interactive Somalia Impact Map
          </h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Click a region to filter research activity</p>
        </div>
        {selectedRegion && (
          <button 
            onClick={() => onRegionSelect(null)}
            className="text-[10px] px-2.5 py-1 bg-slate-200 dark:bg-slate-800 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300 font-semibold"
          >
            Reset Map
          </button>
        )}
      </div>

      <div className="relative flex-grow w-full max-w-[320px] max-h-[300px] flex items-center justify-center overflow-hidden">
        {/* SVG Map Container */}
        <svg 
          viewBox="0 0 500 550" 
          className="w-full h-full drop-shadow-xl select-none"
        >
          {REGIONS.map((region) => {
            const isActive = selectedRegion === region.id
            const isHovered = hoveredRegion?.id === region.id
            return (
              <path
                key={region.id}
                d={region.path}
                className={`somalia-map-region ${isActive ? 'active' : ''}`}
                onMouseEnter={() => setHoveredRegion(region)}
                onMouseLeave={() => setHoveredRegion(null)}
                onClick={() => onRegionSelect && onRegionSelect(region.id)}
              />
            )
          })}
        </svg>

        {/* Floating Tooltip/Details Card */}
        {(hoveredRegion || selectedRegion) && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md rounded-2xl p-5 shadow-2xl border border-slate-100 dark:border-slate-850/80 z-20 pointer-events-auto"
          >
            {(() => {
              const active = hoveredRegion || REGIONS.find(r => r.id === selectedRegion)
              if (!active) return null
              return (
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="font-heading font-bold text-slate-900 dark:text-white text-base">
                      {active.name} Region
                    </span>
                    <span className="px-2.5 py-0.5 bg-secondary/10 text-secondary text-xs font-semibold rounded-full flex items-center gap-1">
                      <Briefcase size={12} />
                      {active.projects} Active Projects
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-slate-400 font-medium mb-0.5">Lead Researcher</p>
                      <p className="text-slate-800 dark:text-slate-200 font-semibold flex items-center gap-1">
                        <Users size={12} className="text-primary dark:text-white" />
                        {active.leadResearcher}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400 font-medium mb-0.5">Primary Focus Area</p>
                      <p className="text-slate-800 dark:text-slate-200 font-semibold flex items-center gap-1">
                        <Info size={12} className="text-accent" />
                        {active.mainFocus}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })()}
          </motion.div>
        )}
      </div>
    </div>
  )
}
