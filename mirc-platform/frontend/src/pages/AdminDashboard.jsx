import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import api from '../lib/axios'
import { Navigate } from 'react-router-dom'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts'
import { 
  LayoutDashboard, BookOpen, Briefcase, UserCheck, MessageSquare, Mail, 
  Settings, Plus, Edit2, Trash2, CheckCircle, Download, Search, X, ShieldAlert,
  Calendar, DollarSign, MapPin, Check
} from 'lucide-react'

export default function AdminDashboard() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [activeTab, setActiveTab] = useState('overview') // overview, publications, projects, news, team, messages, subscribers
  const [searchQuery, setSearchQuery] = useState('')
  
  // Modals management
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalType, setModalType] = useState('') // create, edit
  const [modalTarget, setModalTarget] = useState('') // publications, projects, news, team
  const [editingItem, setEditingItem] = useState(null)
  
  // Form States
  const [pubForm, setPubForm] = useState({ title: '', publication_type: 'research_paper', abstract: '', publication_date: '', isbn: '', doi: '', pages: '', language: 'en', is_featured: false, is_published: true })
  const [projForm, setProjForm] = useState({ title: '', status: 'upcoming', description: '', location: '', budget: '', donor: '', outcomes: '', start_date: '', is_featured: false })
  const [newsForm, setNewsForm] = useState({ title: '', category: 'research', content: '', is_featured: false })
  const [teamForm, setTeamForm] = useState({ name: '', position: '', qualification: '', biography: '', email: '', phone: '', linkedin: '', twitter: '', is_active: true })

  // Role Guard
  if (!user || !['super_admin', 'research_director', 'editor'].includes(user.role)) {
    return <Navigate to="/" replace />
  }

  // --- QUERIES ---
  const { data: stats } = useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: async () => {
      const response = await api.get('/dashboard/stats/')
      return response.data
    }
  })

  const { data: publications } = useQuery({
    queryKey: ['admin', 'publications', searchQuery],
    queryFn: async () => {
      const response = await api.get('/publications/', { params: { search: searchQuery } })
      return response.data.results
    }
  })

  const { data: projects } = useQuery({
    queryKey: ['admin', 'projects', searchQuery],
    queryFn: async () => {
      const response = await api.get('/projects/', { params: { search: searchQuery } })
      return response.data.results
    }
  })

  const { data: news } = useQuery({
    queryKey: ['admin', 'news', searchQuery],
    queryFn: async () => {
      const response = await api.get('/news/', { params: { search: searchQuery } })
      return response.data.results
    }
  })

  const { data: team } = useQuery({
    queryKey: ['admin', 'team', searchQuery],
    queryFn: async () => {
      const response = await api.get('/team/', { params: { search: searchQuery } })
      return response.data.results
    }
  })

  const { data: messages } = useQuery({
    queryKey: ['admin', 'messages'],
    queryFn: async () => {
      const response = await api.get('/contact/messages/')
      return response.data.results
    }
  })

  const { data: subscribers } = useQuery({
    queryKey: ['admin', 'subscribers'],
    queryFn: async () => {
      const response = await api.get('/contact/subscribers/')
      return response.data.results
    }
  })

  // --- MUTATIONS ---
  // Create Mutations
  const createMutation = useMutation({
    mutationFn: async ({ endpoint, data }) => {
      const response = await api.post(endpoint, data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin'] })
      setIsModalOpen(false)
      setEditingItem(null)
    }
  })

  // Update Mutations
  const updateMutation = useMutation({
    mutationFn: async ({ endpoint, id, data }) => {
      const response = await api.put(`${endpoint}${id}/`, data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin'] })
      setIsModalOpen(false)
      setEditingItem(null)
    }
  })

  // Delete Mutations
  const deleteMutation = useMutation({
    mutationFn: async ({ endpoint, id }) => {
      await api.delete(`${endpoint}${id}/`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin'] })
    }
  })

  // Toggle Message Read
  const toggleMessageRead = useMutation({
    mutationFn: async ({ id, is_read }) => {
      await api.patch(`/contact/messages/${id}/`, { is_read: !is_read })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'messages'] })
    }
  })

  // Export Subscribers as CSV
  const handleExportCSV = () => {
    if (!subscribers) return
    const headers = ['ID', 'Email', 'Active', 'Subscribed At']
    const rows = subscribers.map(sub => [
      sub.id,
      sub.email,
      sub.is_active ? 'Yes' : 'No',
      new Date(sub.subscribed_at).toLocaleDateString()
    ])
    
    let csvContent = 'data:text/csv;charset=utf-8,' 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n')
      
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', 'mirc_subscribers.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // --- FORM SUBMIT HANDLERS ---
  const handleFormSubmit = (e) => {
    e.preventDefault()
    let data = {}
    let endpoint = ''
    
    if (modalTarget === 'publications') {
      endpoint = '/publications/'
      // Auto-generate slug from title
      const slug = pubForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      data = { ...pubForm, slug }
    } else if (modalTarget === 'projects') {
      endpoint = '/projects/'
      const slug = projForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      data = { ...projForm, slug }
    } else if (modalTarget === 'news') {
      endpoint = '/news/'
      const slug = newsForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      data = { ...newsForm, slug }
    } else if (modalTarget === 'team') {
      endpoint = '/team/'
      const slug = teamForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      data = { ...teamForm, slug }
    }

    if (modalType === 'create') {
      createMutation.mutate({ endpoint, data })
    } else {
      updateMutation.mutate({ endpoint, id: editingItem.id, data })
    }
  }

  // --- MODAL TRIGGER HELPERS ---
  const openCreateModal = (target) => {
    setModalType('create')
    setModalTarget(target)
    setEditingItem(null)
    
    // Clear forms
    setPubForm({ title: '', publication_type: 'research_paper', abstract: '', publication_date: new Date().toISOString().split('T')[0], isbn: '', doi: '', pages: '', language: 'en', is_featured: false, is_published: true })
    setProjForm({ title: '', status: 'upcoming', description: '', location: '', budget: '', donor: '', outcomes: '', start_date: new Date().toISOString().split('T')[0], is_featured: false })
    setNewsForm({ title: '', category: 'research', content: '', is_featured: false })
    setTeamForm({ name: '', position: '', qualification: '', biography: '', email: '', phone: '', linkedin: '', twitter: '', is_active: true })
    
    setIsModalOpen(true)
  }

  const openEditModal = (target, item) => {
    setModalType('edit')
    setModalTarget(target)
    setEditingItem(item)
    
    if (target === 'publications') {
      setPubForm({
        title: item.title,
        publication_type: item.publication_type,
        abstract: item.abstract,
        publication_date: item.publication_date,
        isbn: item.isbn || '',
        doi: item.doi || '',
        pages: item.pages || '',
        language: item.language || 'en',
        is_featured: item.is_featured,
        is_published: item.is_published
      })
    } else if (target === 'projects') {
      setProjForm({
        title: item.title,
        status: item.status,
        description: item.description,
        location: item.location || '',
        budget: item.budget || '',
        donor: item.donor || '',
        outcomes: item.outcomes || '',
        start_date: item.start_date,
        is_featured: item.is_featured
      })
    } else if (target === 'news') {
      setNewsForm({
        title: item.title,
        category: item.category,
        content: item.content,
        is_featured: item.is_featured
      })
    } else if (target === 'team') {
      setTeamForm({
        name: item.name,
        position: item.position,
        qualification: item.qualification || '',
        biography: item.biography || '',
        email: item.email || '',
        phone: item.phone || '',
        linkedin: item.linkedin || '',
        twitter: item.twitter || '',
        is_active: item.is_active
      })
    }
    
    setIsModalOpen(true)
  }

  // MOCK GRAPH DATA
  const graphPublicationsData = [
    { name: 'Research Papers', value: stats?.total_publications ? Math.ceil(stats.total_publications * 0.4) : 8 },
    { name: 'Policy Briefs', value: stats?.total_publications ? Math.floor(stats.total_publications * 0.3) : 6 },
    { name: 'Reports', value: stats?.total_publications ? Math.floor(stats.total_publications * 0.2) : 4 },
    { name: 'Books', value: stats?.total_publications ? Math.floor(stats.total_publications * 0.1) : 2 }
  ]

  const graphDownloadsData = [
    { name: 'Jan', count: 180 },
    { name: 'Feb', count: 220 },
    { name: 'Mar', count: 340 },
    { name: 'Apr', count: 290 },
    { name: 'May', count: 480 },
    { name: 'Jun', count: 640 }
  ]

  const graphProjectsData = [
    { name: 'Completed', value: 8, color: '#2D2B7F' },
    { name: 'Ongoing', value: 10, color: '#14B5F5' },
    { name: 'Upcoming', value: 4, color: '#4CC9F0' }
  ]

  return (
    <div className="h-full w-full flex flex-col p-6 overflow-hidden">
      {/* Layout wrapper */}
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden items-stretch">
        {/* Side Tabs navigation */}
        <div className="lg:col-span-3 card bg-white dark:bg-slate-900/60 p-4 space-y-2 flex flex-col overflow-y-auto">
          <div className="flex items-center gap-3 p-3 border-b border-slate-100 dark:border-slate-800 mb-2 flex-shrink-0">
            <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
              <ShieldAlert size={18} className="text-primary dark:text-secondary" />
            </div>
            <div>
              <p className="font-heading font-extrabold text-xs text-slate-900 dark:text-white leading-none">MIRC Portal</p>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{user.role.replace('_', ' ')}</span>
            </div>
          </div>

          <div className="flex-grow overflow-y-auto pr-1 space-y-1.5">
            {[
              { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
              { id: 'publications', label: 'Manage Publications', icon: BookOpen },
              { id: 'projects', label: 'Manage Projects', icon: Briefcase },
              { id: 'news', label: 'News & Announcements', icon: Mail },
              { id: 'team', label: 'Team Members', icon: UserCheck },
              { id: 'messages', label: 'Contact Messages', icon: MessageSquare },
              { id: 'subscribers', label: 'Newsletter List', icon: Settings }
            ].map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setSearchQuery('')
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow'
                      : 'text-slate-500 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-950'
                  }`}
                >
                  <tab.icon size={15} />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Main workspace */}
        <div className="lg:col-span-9 flex flex-col overflow-hidden h-full">
          {/* Management Grid Header (visible for publications, projects, news, team tabs) */}
          {['publications', 'projects', 'news', 'team'].includes(activeTab) && (
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex-shrink-0 mb-4">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                />
              </div>
              <button
                onClick={() => openCreateModal(activeTab)}
                className="w-full sm:w-auto btn-primary py-2.5 text-xs flex items-center justify-center gap-1.5"
              >
                <Plus size={15} />
                Add New {activeTab.slice(0, -1)}
              </button>
            </div>
          )}

          {/* Scrollable Content Container */}
          <div className="flex-grow overflow-y-auto pr-1 space-y-4">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats layout */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Publications', value: stats?.total_publications || 0, icon: BookOpen },
                    { label: 'Active Projects', value: stats?.total_projects || 0, icon: Briefcase },
                    { label: 'Researchers', value: stats?.total_researchers || 0, icon: UserCheck },
                    { label: 'Total Downloads', value: stats?.total_downloads || 0, icon: Download }
                  ].map((s, idx) => (
                    <div key={idx} className="card bg-white dark:bg-slate-900/60 p-5 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">{s.label}</span>
                        <h4 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">{s.value}</h4>
                      </div>
                      <s.icon size={28} className="text-secondary opacity-40" />
                    </div>
                  ))}
                </div>

                {/* Recharts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Downloads Graph */}
                  <div className="card bg-white dark:bg-slate-900/60 p-6 space-y-4">
                    <h5 className="font-heading font-extrabold text-xs text-slate-400 uppercase tracking-widest">Monthly Policy Downloads</h5>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={graphDownloadsData}>
                          <defs>
                            <linearGradient id="colorDownloads" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#14B5F5" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#14B5F5" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#eeeeee" />
                          <XAxis dataKey="name" stroke="#888888" fontSize={10} />
                          <YAxis stroke="#888888" fontSize={10} />
                          <Tooltip />
                          <Area type="monotone" dataKey="count" stroke="#14B5F5" fillOpacity={1} fill="url(#colorDownloads)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Publications breakdown */}
                  <div className="card bg-white dark:bg-slate-900/60 p-6 space-y-4">
                    <h5 className="font-heading font-extrabold text-xs text-slate-400 uppercase tracking-widest">Publications by Format</h5>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={graphPublicationsData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#eeeeee" />
                          <XAxis dataKey="name" stroke="#888888" fontSize={10} />
                          <YAxis stroke="#888888" fontSize={10} />
                          <Tooltip />
                          <Bar dataKey="value" fill="#2D2B7F" radius={[4, 4, 0, 0]}>
                            {graphPublicationsData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2D2B7F' : '#14B5F5'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Projects status Pie chart */}
                  <div className="card bg-white dark:bg-slate-900/60 p-6 space-y-4 lg:col-span-2">
                    <h5 className="font-heading font-extrabold text-xs text-slate-400 uppercase tracking-widest text-center">Research Project Completion Status</h5>
                    <div className="h-48 flex justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie 
                            data={graphProjectsData} 
                            dataKey="value" 
                            nameKey="name" 
                            cx="50%" 
                            cy="50%" 
                            outerRadius={60} 
                            label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          >
                            {graphProjectsData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}



            {/* Publications Management Grid */}
            {activeTab === 'publications' && (
              <div className="card bg-white dark:bg-slate-900/60 p-6 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800/80 text-slate-450 uppercase font-bold tracking-widest text-[9px]">
                      <th className="pb-3">Title</th>
                      <th className="pb-3">Type</th>
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Downloads</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {publications?.map(pub => (
                      <tr key={pub.id} className="border-b border-slate-50 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                        <td className="py-3 font-semibold text-slate-900 dark:text-white truncate max-w-xs">{pub.title}</td>
                        <td className="py-3 text-secondary font-bold uppercase text-[10px]">{pub.publication_type.replace('_', ' ')}</td>
                        <td className="py-3 text-slate-500">{pub.publication_date}</td>
                        <td className="py-3 text-slate-500 font-bold">{pub.download_count}</td>
                        <td className="py-3 text-right space-x-2">
                          <button onClick={() => openEditModal('publications', pub)} className="p-1.5 text-secondary hover:bg-secondary/10 rounded-lg"><Edit2 size={13} /></button>
                          <button onClick={() => deleteMutation.mutate({ endpoint: '/publications/', id: pub.id })} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"><Trash2 size={13} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Projects Management Grid */}
            {activeTab === 'projects' && (
              <div className="card bg-white dark:bg-slate-900/60 p-6 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800/80 text-slate-450 uppercase font-bold tracking-widest text-[9px]">
                      <th className="pb-3">Title</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3">Location</th>
                      <th className="pb-3">Budget</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects?.map(proj => (
                      <tr key={proj.id} className="border-b border-slate-50 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                        <td className="py-3 font-semibold text-slate-900 dark:text-white truncate max-w-xs">{proj.title}</td>
                        <td className="py-3 font-bold uppercase text-[9px]"><span className="px-2 py-0.5 bg-secondary/10 rounded text-secondary">{proj.status}</span></td>
                        <td className="py-3 text-slate-500">{proj.location || 'Somalia'}</td>
                        <td className="py-3 text-slate-500 font-bold">${Number(proj.budget).toLocaleString()}</td>
                        <td className="py-3 text-right space-x-2">
                          <button onClick={() => openEditModal('projects', proj)} className="p-1.5 text-secondary hover:bg-secondary/10 rounded-lg"><Edit2 size={13} /></button>
                          <button onClick={() => deleteMutation.mutate({ endpoint: '/projects/', id: proj.id })} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"><Trash2 size={13} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* News Management Grid */}
            {activeTab === 'news' && (
              <div className="card bg-white dark:bg-slate-900/60 p-6 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800/80 text-slate-450 uppercase font-bold tracking-widest text-[9px]">
                      <th className="pb-3">Title</th>
                      <th className="pb-3">Category</th>
                      <th className="pb-3">Views</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {news?.map(art => (
                      <tr key={art.id} className="border-b border-slate-50 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                        <td className="py-3 font-semibold text-slate-900 dark:text-white truncate max-w-md">{art.title}</td>
                        <td className="py-3 text-secondary font-bold uppercase text-[10px]">{art.category}</td>
                        <td className="py-3 text-slate-500 font-bold">{art.view_count}</td>
                        <td className="py-3 text-right space-x-2">
                          <button onClick={() => openEditModal('news', art)} className="p-1.5 text-secondary hover:bg-secondary/10 rounded-lg"><Edit2 size={13} /></button>
                          <button onClick={() => deleteMutation.mutate({ endpoint: '/news/', id: art.id })} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"><Trash2 size={13} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Team Management Grid */}
            {activeTab === 'team' && (
              <div className="card bg-white dark:bg-slate-900/60 p-6 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800/80 text-slate-450 uppercase font-bold tracking-widest text-[9px]">
                      <th className="pb-3">Name</th>
                      <th className="pb-3">Position</th>
                      <th className="pb-3">Email</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {team?.map(mem => (
                      <tr key={mem.id} className="border-b border-slate-50 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                        <td className="py-3 font-semibold text-slate-900 dark:text-white">{mem.name}</td>
                        <td className="py-3 text-secondary font-semibold">{mem.position}</td>
                        <td className="py-3 text-slate-500">{mem.email || 'No Email'}</td>
                        <td className="py-3 text-right space-x-2">
                          <button onClick={() => openEditModal('team', mem)} className="p-1.5 text-secondary hover:bg-secondary/10 rounded-lg"><Edit2 size={13} /></button>
                          <button onClick={() => deleteMutation.mutate({ endpoint: '/team/', id: mem.id })} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"><Trash2 size={13} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Contact Messages Tab */}
            {activeTab === 'messages' && (
              <div className="card bg-white dark:bg-slate-900/60 p-6 overflow-x-auto space-y-4">
                <h5 className="font-heading font-extrabold text-xs text-slate-400 uppercase tracking-widest mb-4">Received Inquiries</h5>
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800/80 text-slate-450 uppercase font-bold tracking-widest text-[9px]">
                      <th className="pb-3">Subject</th>
                      <th className="pb-3">Name</th>
                      <th className="pb-3">Email</th>
                      <th className="pb-3">Read Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages?.map(msg => (
                      <tr key={msg.id} className="border-b border-slate-50 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                        <td className="py-3 font-semibold text-slate-900 dark:text-white max-w-xs truncate">{msg.subject}</td>
                        <td className="py-3 text-slate-600 dark:text-slate-400">{msg.name}</td>
                        <td className="py-3 text-slate-500">{msg.email}</td>
                        <td className="py-3">
                          <button
                            onClick={() => toggleMessageRead.mutate({ id: msg.id, is_read: msg.is_read })}
                            className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase border transition-colors flex items-center gap-1 ${
                              msg.is_read
                                ? 'bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-900 dark:border-slate-800'
                                : 'bg-emerald-50 border-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:border-emerald-900/40'
                            }`}
                          >
                            {msg.is_read ? 'Read' : 'Mark Read'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Newsletter Subscribers Tab */}
            {activeTab === 'subscribers' && (
              <div className="card bg-white dark:bg-slate-900/60 p-6 space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-850">
                  <h5 className="font-heading font-extrabold text-xs text-slate-400 uppercase tracking-widest">Newsletter Subscribers</h5>
                  <button
                    onClick={handleExportCSV}
                    className="btn-outline py-2 px-4 text-xs font-bold"
                  >
                    <Download size={14} />
                    Export CSV List
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800/80 text-slate-450 uppercase font-bold tracking-widest text-[9px]">
                        <th className="pb-3">ID</th>
                        <th className="pb-3">Email</th>
                        <th className="pb-3">Active Status</th>
                        <th className="pb-3">Subscribed Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers?.map(sub => (
                        <tr key={sub.id} className="border-b border-slate-50 dark:border-slate-850">
                          <td className="py-3 text-slate-400 font-bold">{sub.id}</td>
                          <td className="py-3 text-slate-900 dark:text-white font-semibold">{sub.email}</td>
                          <td className="py-3"><span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full border border-emerald-100">Active</span></td>
                          <td className="py-3 text-slate-500">{new Date(sub.subscribed_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div> {/* Closes scrollable content container */}
        </div> {/* Closes Column 2 workspace */}
      </div> {/* Closes grid layout wrapper */}

      {/* CRUD Overlay Form Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 shadow-2xl border border-slate-100 dark:border-slate-800"
            >
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-3 mb-6">
                <h4 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                  {modalType} {modalTarget.slice(0, -1)}
                </h4>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Form elements */}
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {/* --- Publications Form --- */}
                {modalTarget === 'publications' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Publication Title *</label>
                      <input
                        type="text"
                        required
                        value={pubForm.title}
                        onChange={(e) => setPubForm({ ...pubForm, title: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Publication Format *</label>
                        <select
                          value={pubForm.publication_type}
                          onChange={(e) => setPubForm({ ...pubForm, publication_type: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        >
                          <option value="research_paper">Research Paper</option>
                          <option value="report">Report</option>
                          <option value="policy_brief">Policy Brief</option>
                          <option value="book">Book</option>
                          <option value="working_paper">Working Paper</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Publish Date *</label>
                        <input
                          type="date"
                          required
                          value={pubForm.publication_date}
                          onChange={(e) => setPubForm({ ...pubForm, publication_date: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Abstract Abstract *</label>
                      <textarea
                        rows={4}
                        required
                        value={pubForm.abstract}
                        onChange={(e) => setPubForm({ ...pubForm, abstract: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">ISBN</label>
                        <input
                          type="text"
                          value={pubForm.isbn}
                          onChange={(e) => setPubForm({ ...pubForm, isbn: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">DOI Link</label>
                        <input
                          type="text"
                          value={pubForm.doi}
                          onChange={(e) => setPubForm({ ...pubForm, doi: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Pages count</label>
                        <input
                          type="number"
                          value={pubForm.pages}
                          onChange={(e) => setPubForm({ ...pubForm, pages: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                        <input
                          type="checkbox"
                          checked={pubForm.is_featured}
                          onChange={(e) => setPubForm({ ...pubForm, is_featured: e.target.checked })}
                          className="rounded border-slate-300 dark:border-slate-800"
                        />
                        Featured Paper
                      </label>
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                        <input
                          type="checkbox"
                          checked={pubForm.is_published}
                          onChange={(e) => setPubForm({ ...pubForm, is_published: e.target.checked })}
                          className="rounded border-slate-300 dark:border-slate-800"
                        />
                        Published (visible)
                      </label>
                    </div>
                  </div>
                )}

                {/* --- Projects Form --- */}
                {modalTarget === 'projects' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Project Title *</label>
                      <input
                        type="text"
                        required
                        value={projForm.title}
                        onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Status *</label>
                        <select
                          value={projForm.status}
                          onChange={(e) => setProjForm({ ...projForm, status: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        >
                          <option value="upcoming">Upcoming</option>
                          <option value="ongoing">Ongoing</option>
                          <option value="completed">Completed</option>
                          <option value="on_hold">On Hold</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Start Date *</label>
                        <input
                          type="date"
                          required
                          value={projForm.start_date}
                          onChange={(e) => setProjForm({ ...projForm, start_date: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Location *</label>
                        <input
                          type="text"
                          required
                          value={projForm.location}
                          onChange={(e) => setProjForm({ ...projForm, location: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Budget ($)</label>
                        <input
                          type="number"
                          value={projForm.budget}
                          onChange={(e) => setProjForm({ ...projForm, budget: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Donor Name</label>
                        <input
                          type="text"
                          value={projForm.donor}
                          onChange={(e) => setProjForm({ ...projForm, donor: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Project Description *</label>
                      <textarea
                        rows={3}
                        required
                        value={projForm.description}
                        onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Outcomes (one per line)</label>
                      <textarea
                        rows={2}
                        value={projForm.outcomes}
                        onChange={(e) => setProjForm({ ...projForm, outcomes: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                      />
                    </div>
                  </div>
                )}

                {/* --- News Form --- */}
                {modalTarget === 'news' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Article Title *</label>
                      <input
                        type="text"
                        required
                        value={newsForm.title}
                        onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Category *</label>
                      <select
                        value={newsForm.category}
                        onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                      >
                        <option value="research">Research Update</option>
                        <option value="events">Event / Seminar</option>
                        <option value="announcements">Announcement</option>
                        <option value="opinion">Opinion / Editorial</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Content Text *</label>
                      <textarea
                        rows={6}
                        required
                        value={newsForm.content}
                        onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                      />
                    </div>
                  </div>
                )}

                {/* --- Team Form --- */}
                {modalTarget === 'team' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={teamForm.name}
                          onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Role Position *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Senior Researcher"
                          value={teamForm.position}
                          onChange={(e) => setTeamForm({ ...teamForm, position: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Qualification (e.g. PhD)</label>
                        <input
                          type="text"
                          value={teamForm.qualification}
                          onChange={(e) => setTeamForm({ ...teamForm, qualification: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Email</label>
                        <input
                          type="email"
                          value={teamForm.email}
                          onChange={(e) => setTeamForm({ ...teamForm, email: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">LinkedIn Profile Link</label>
                        <input
                          type="url"
                          value={teamForm.linkedin}
                          onChange={(e) => setTeamForm({ ...teamForm, linkedin: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Twitter Profile Link</label>
                        <input
                          type="url"
                          value={teamForm.twitter}
                          onChange={(e) => setTeamForm({ ...teamForm, twitter: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Researcher Biography</label>
                      <textarea
                        rows={3}
                        value={teamForm.biography}
                        onChange={(e) => setTeamForm({ ...teamForm, biography: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="w-full btn-primary py-3 text-xs font-bold"
                >
                  <Check size={16} />
                  Save {modalTarget.slice(0, -1)}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
