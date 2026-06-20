import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot, Sparkles, AlertCircle, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { Link } from 'react-router-dom'
import api from '../lib/axios'

export default function AIAssistant() {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: t('aiAssistantWelcome'),
      citations: []
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const suggestions = [
    'Tell me about governance in Mudug',
    'What research exists on climate resilience?',
    'Show reports on education policy',
    'Latest economics research'
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const handleSend = async (textToSend) => {
    const text = textToSend || input
    if (!text.trim()) return

    if (!textToSend) setInput('')
    
    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text
    }
    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await api.post('/ai-assistant/chat/', { message: text })
      const botMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.data.message,
        citations: response.data.citations || []
      }
      setMessages((prev) => [...prev, botMessage])
    } catch (err) {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error connecting to my research database. Please try again shortly.',
        error: true
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  // Helper to parse simple markdown bold and custom relative links in the chatbot
  const renderMessageContent = (content) => {
    // Process headers (###)
    let parts = content.split('\n');
    return parts.map((line, idx) => {
      if (line.startsWith('### ')) {
        return <h5 key={idx} className="font-heading font-bold text-slate-900 dark:text-white mt-3 mb-1 text-sm">{line.replace('### ', '')}</h5>
      }
      
      // Parse markdown-style links [Text](URL)
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      let lineElements = [];
      let lastIndex = 0;
      let match;
      
      while ((match = linkRegex.exec(line)) !== null) {
        // Add text before link
        if (match.index > lastIndex) {
          lineElements.push(line.substring(lastIndex, match.index));
        }
        
        const linkText = match[1];
        const linkUrl = match[2];
        
        // Check if link is relative
        if (linkUrl.startsWith('/')) {
          lineElements.push(
            <Link 
              key={match.index} 
              to={linkUrl} 
              onClick={() => setIsOpen(false)}
              className="text-secondary hover:text-secondary-600 font-semibold underline inline-flex items-center gap-0.5"
            >
              {linkText}
              <ArrowUpRight size={10} />
            </Link>
          );
        } else {
          lineElements.push(
            <a 
              key={match.index} 
              href={linkUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-secondary hover:text-secondary-600 font-semibold underline inline-flex items-center gap-0.5"
            >
              {linkText}
              <ArrowUpRight size={10} />
            </a>
          );
        }
        
        lastIndex = linkRegex.lastIndex;
      }
      
      if (lastIndex < line.length) {
        lineElements.push(line.substring(lastIndex));
      }

      // Quick fallback bold renderer for text wrapped in **
      const elementString = lineElements.map((el, elIdx) => {
        if (typeof el === 'string') {
          const boldParts = el.split('**');
          return boldParts.map((bp, bpIdx) => {
            if (bpIdx % 2 === 1) {
              return <strong key={bpIdx} className="font-bold text-slate-950 dark:text-white">{bp}</strong>
            }
            return bp;
          });
        }
        return el;
      });

      return (
        <p key={idx} className="mb-1.5 leading-relaxed text-xs">
          {elementString}
        </p>
      );
    });
  }

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-br from-primary to-secondary text-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-primary/40 transition-all duration-300 hover:scale-105 active:scale-95 group"
        aria-label="Toggle AI assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -45, opacity: 0 }}
              className="relative"
            >
              <MessageSquare size={24} />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full border-2 border-primary animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Chat Pane */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed bottom-24 right-6 z-40 w-96 max-w-[calc(100vw-2rem)] h-[550px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-5 text-white flex items-center justify-between shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <Bot size={22} className="text-white" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm leading-none flex items-center gap-1.5">
                    {t('aiAssistantTitle')}
                    <Sparkles size={12} className="text-accent animate-pulse" />
                  </h4>
                  <span className="text-[10px] text-white/70 font-medium">Research Policy Engine v1.0</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Message History */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg) => {
                const isBot = msg.role === 'assistant'
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${
                        isBot
                          ? msg.error
                            ? 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300 border border-red-100 dark:border-red-950/50'
                            : 'bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800/50'
                          : 'bg-primary text-white font-medium'
                      }`}
                    >
                      {isBot && (
                        <div className="flex items-center space-x-1.5 mb-2 border-b border-slate-200/50 dark:border-slate-700/50 pb-1">
                          <Bot size={13} className="text-secondary" />
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">MIRC AI Assistant</span>
                        </div>
                      )}
                      <div>
                        {renderMessageContent(msg.content)}
                      </div>

                      {/* Display Citations if available */}
                      {isBot && msg.citations && msg.citations.length > 0 && (
                        <div className="mt-3 pt-2 border-t border-slate-200/50 dark:border-slate-700/50 space-y-1">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                            <Sparkles size={8} className="text-secondary" />
                            Citations & Papers
                          </p>
                          {msg.citations.map((cite, cIdx) => (
                            <Link
                              key={cIdx}
                              to={`/${cite.type === 'publication' ? 'publications' : 'projects'}/${cite.slug}`}
                              onClick={() => setIsOpen(false)}
                              className="block text-[10px] text-primary dark:text-secondary-300 font-semibold hover:underline"
                            >
                              [{cIdx + 1}] {cite.title} ({cite.type === 'publication' ? 'Paper' : 'Project'})
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-100 dark:border-slate-800/50 flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions (rendered when input is empty & last message is welcome) */}
            {messages.length === 1 && (
              <div className="px-5 py-2 border-t border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50 overflow-x-auto flex gap-2 no-scrollbar">
                {suggestions.map((sug, sIdx) => (
                  <button
                    key={sIdx}
                    onClick={() => handleSend(sug)}
                    className="flex-shrink-0 text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-full hover:border-secondary transition-colors text-slate-600 dark:text-slate-400"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="p-4 border-t border-slate-100 dark:border-slate-800 flex gap-2 bg-slate-50 dark:bg-slate-900/80"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('aiAssistantPlaceholder')}
                className="flex-1 px-4 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="p-2.5 bg-primary text-white rounded-xl hover:bg-primary-600 transition-colors shadow-md disabled:opacity-50"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
