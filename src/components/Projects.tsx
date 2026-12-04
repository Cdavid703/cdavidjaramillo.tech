'use client'
import { useState } from 'react'
import { useLang, Tx } from '@/context/LangContext'

type ItemKey =
  | 'delistars' | 'glowen' | 'guardia' | 'jaralingua' | 'games' | 'assistant' | 'vps'
  | 'charly' | 'disputes' | 'cash' | 'kpis' | 'agents'

type Link = { label: string; url: string }

type Project = {
  key:    ItemKey
  title:  string
  stack:  string[]
  accent: string
  emoji:  string
  url?:   string
  links?: Link[]
}

// Personal products: public links allowed.
const personal: Project[] = [
  {
    key: 'delistars', title: 'DeliStars', emoji: '🍔', accent: '#EC7117',
    stack: ['React 19', 'Vite', 'Express', 'TypeORM', 'PostgreSQL', 'Firebase', 'React Native', 'Expo', 'Swift · CarPlay', 'SwiftUI · Watch', 'Docker'],
    url: 'https://www.delistars.com',
  },
  {
    key: 'glowen', title: 'Glowen', emoji: '✨', accent: '#f472b6',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Firestore', 'Firebase Auth', 'Wompi', 'Nginx'],
    url: 'https://glowenworld.com',
  },
  {
    key: 'guardia', title: 'Guardia Real de Antioquia', emoji: '🎺', accent: '#7c3aed',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind', 'Firestore', 'Firebase Storage', 'Resend'],
    url: 'https://www.guardiarealdeantioquia.com',
  },
  {
    key: 'jaralingua', title: 'Jaralingua', emoji: '🌍', accent: '#00d4ff',
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQLite', 'faster-whisper', 'ElevenLabs'],
    url: 'https://www.jaralingua.com',
  },
  {
    key: 'games', title: 'Juegos · Games', emoji: '🎲', accent: '#cffa3f',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'PostgreSQL', 'JavaScript'],
    links: [
      { label: 'Toxicómetro', url: '/toxicometro/' },
      { label: 'Zungómetro',  url: '/zungometro/' },
      { label: 'Memoria',     url: '/memoria/' },
    ],
  },
  {
    key: 'assistant', title: 'Charly', emoji: '🤖', accent: '#a78bfa',
    stack: ['Node.js', 'Claude Code', 'Google Sheets API', 'Gmail', 'Google Calendar', 'Swift', 'launchd'],
  },
  {
    key: 'vps', title: 'VPS Mantenimiento', emoji: '🛠️', accent: '#22c55e',
    stack: ['Swift', 'AppKit', 'WKWebView', 'Python', 'SSH', 'Google Drive API', 'Resend'],
  },
]

// Enterprise work: no links, no client names, no SAP data, no code. Percentages only.
const work: Project[] = [
  {
    key: 'charly', title: 'Charly', emoji: '🧾', accent: '#00d4ff',
    stack: ['Python', 'Flask', 'SAP GUI Scripting', 'pandas', 'pdfplumber', 'pywebview', 'JavaScript', 'Tailwind', 'PyInstaller'],
  },
  {
    key: 'disputes', title: 'Disputes Analyzer', emoji: '🔎', accent: '#f59e0b',
    stack: ['Python', 'Flask', 'SAP GUI Scripting', 'Subset-sum', 'Windows OCR', 'ReportLab', 'pytest', 'PyInstaller'],
  },
  {
    key: 'cash', title: 'Cash Receipts Automation', emoji: '💵', accent: '#10b981',
    stack: ['Python', 'Flask', 'openpyxl', 'lxml', 'Google Drive API', 'pytest', 'VBA'],
  },
  {
    key: 'kpis', title: 'Dispute KPIs', emoji: '📊', accent: '#3b82f6',
    stack: ['Google Apps Script', 'Google Sheets'],
  },
  {
    key: 'agents', title: 'AI Investigation Agents', emoji: '🧠', accent: '#a855f7',
    stack: ['Claude Code', 'Skills', 'Python', 'SAP GUI Scripting'],
  },
]

export default function Projects() {
  const { t } = useLang()
  const p = t.projects
  const [tab, setTab] = useState<'personal' | 'work'>('personal')
  const list = tab === 'personal' ? personal : work

  return (
    <section id="projects" className="py-24 px-6 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-10">
          <p className="text-sm text-[#00d4ff] font-mono mb-3 tracking-widest uppercase">{p.tag}</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            {p.title} <span className="gradient-text">{p.titleAccent}</span>
          </h2>
          <p className="text-[#6b7280] mt-4 max-w-xl mx-auto">{p.subtitle}</p>
        </div>

        <div className="flex justify-center mb-10">
          <div role="tablist" aria-label={p.tag}
            className="inline-flex p-1 rounded-xl bg-[#111111] border border-[#1e1e1e]">
            {(['personal', 'work'] as const).map(k => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
                className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  tab === k ? 'bg-[#00d4ff]/15 text-[#00d4ff]' : 'text-[#6b7280] hover:text-white'
                }`}>
                {p.tabs[k]}
              </button>
            ))}
          </div>
        </div>

        {tab === 'work' && (
          <div className="grid lg:grid-cols-5 gap-6 mb-8">
            <div className="lg:col-span-3 bg-[#111111] border border-[#1e1e1e] rounded-2xl p-6">
              <p className="text-sm text-[#9ca3af] leading-relaxed"><Tx s={p.workIntro} /></p>
              <p className="text-xs text-[#6b7280] mt-4 leading-relaxed">{p.workDisclaimer}</p>
            </div>
            <div className="lg:col-span-2 bg-[#111111] border border-[#1e1e1e] rounded-2xl p-6">
              <p className="text-xs font-mono text-[#00d4ff] uppercase tracking-widest mb-3">{p.arch.title}</p>
              <ol className="space-y-1.5">
                {p.arch.steps.map((s, i) => (
                  <li key={s} className="flex gap-2 text-xs text-[#9ca3af]">
                    <span className="font-mono text-[#4b5563]">{String(i + 1).padStart(2, '0')}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map(proj => {
            const it = p.items[proj.key]
            const metrics: readonly string[] | null = 'metrics' in it ? it.metrics : null
            return (
              <div key={proj.key}
                className="bg-[#111111] border border-[#1e1e1e] rounded-2xl overflow-hidden card-glow flex flex-col">

                <div className="p-6 pb-4"
                  style={{ background: `linear-gradient(135deg, ${proj.accent}10, transparent)` }}>
                  <div className="flex items-start justify-between mb-3 gap-3">
                    <span className="text-4xl">{proj.emoji}</span>
                    <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full text-right"
                      style={{ background: `${proj.accent}20`, color: proj.accent }}>
                      {it.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{proj.title}</h3>
                  <p className="text-xs text-[#6b7280] mt-0.5">{it.subtitle}</p>
                </div>

                <div className="px-6 pb-6 flex flex-col flex-1">
                  <p className="text-sm text-[#9ca3af] leading-relaxed mb-5 flex-1">{it.desc}</p>

                  {metrics && (
                    <ul className="space-y-1.5 mb-5">
                      {metrics.map(m => (
                        <li key={m} className="text-xs font-semibold flex gap-2" style={{ color: proj.accent }}>
                          <span aria-hidden="true">✓</span><span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2 mb-5">
                    {proj.stack.map(tag => (
                      <span key={tag}
                        className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#1e1e1e] text-[#9ca3af] border border-[#2a2a2a]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {proj.url && (
                    <a href={proj.url} target="_blank" rel="noreferrer"
                      className="text-center text-xs font-semibold py-2.5 rounded-lg transition-all hover:opacity-80"
                      style={{ background: `${proj.accent}15`, color: proj.accent, border: `1px solid ${proj.accent}30` }}>
                      {p.live}
                    </a>
                  )}

                  {proj.links && (
                    <div className="grid grid-cols-3 gap-2">
                      {proj.links.map(l => (
                        <a key={l.url} href={l.url}
                          className="text-center text-[11px] font-semibold py-2.5 rounded-lg transition-all hover:opacity-80"
                          style={{ background: `${proj.accent}15`, color: proj.accent, border: `1px solid ${proj.accent}30` }}>
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}

                  {!proj.url && !proj.links && tab === 'personal' && (
                    <p className="text-center text-[11px] text-[#4b5563] py-2.5 rounded-lg border border-dashed border-[#2a2a2a]">
                      {p.privateNote}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
