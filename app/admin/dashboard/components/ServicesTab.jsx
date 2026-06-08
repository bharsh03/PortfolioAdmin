'use client'

import { useState } from 'react'
import ImageUpload from './ImageUpload'

const PORTFOLIO_ORIGIN = process.env.NEXT_PUBLIC_PORTFOLIO_URL || 'http://localhost:3000'
const toPreviewSrc = (url) => (url && url.startsWith('/') ? PORTFOLIO_ORIGIN + url : url || '')

const emptyService = { title: '', description: '', icon: '', iconDark: '', link: '', order: 0 }

export default function ServicesTab({ data, onChange }) {
    const services = data.services || []
    const [expanded, setExpanded] = useState(null)

    const update = (idx, key, val) => {
        const updated = services.map((s, i) => i === idx ? { ...s, [key]: val } : s)
        onChange({ ...data, services: updated })
    }

    const add = () => {
        const updated = [...services, { ...emptyService, order: services.length }]
        onChange({ ...data, services: updated })
        setExpanded(updated.length - 1)
    }

    const remove = (idx) => {
        if (!confirm('Remove this service?')) return
        onChange({ ...data, services: services.filter((_, i) => i !== idx) })
        if (expanded === idx) setExpanded(null)
    }

    const move = (idx, dir) => {
        const arr = [...services]
        const swap = idx + dir
        if (swap < 0 || swap >= arr.length) return
        ;[arr[idx], arr[swap]] = [arr[swap], arr[idx]]
        onChange({ ...data, services: arr })
        setExpanded(swap)
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-white mb-1">Services</h2>
                    <p className="text-gray-400 text-sm">Manage the services / tech stack cards.</p>
                </div>
                <button onClick={add} className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-sm font-medium transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    Add Service
                </button>
            </div>

            {services.length === 0 && (
                <div className="text-center py-12 text-gray-500 border-2 border-dashed border-gray-700 rounded-xl">No services yet.</div>
            )}

            <div className="space-y-3">
                {services.map((svc, idx) => (
                    <div key={idx} className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
                        <div className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-750 transition" onClick={() => setExpanded(expanded === idx ? null : idx)}>
                            {svc.icon && <img src={toPreviewSrc(svc.icon)} alt="" className="w-8 h-8 object-contain flex-shrink-0" onError={(e) => e.target.style.display = 'none'} />}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white">{svc.title || 'Untitled Service'}</p>
                                <p className="text-xs text-gray-400 truncate">{svc.description || 'No description'}</p>
                            </div>
                            <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                                <button onClick={() => move(idx, -1)} disabled={idx === 0} className="p-1.5 text-gray-400 hover:text-white disabled:opacity-30 transition">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                                </button>
                                <button onClick={() => move(idx, 1)} disabled={idx === services.length - 1} className="p-1.5 text-gray-400 hover:text-white disabled:opacity-30 transition">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </button>
                                <button onClick={() => remove(idx)} className="p-1.5 text-red-400 hover:text-red-300 transition">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                </button>
                            </div>
                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${expanded === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        </div>

                        {expanded === idx && (
                            <div className="px-4 pb-5 space-y-4 border-t border-gray-700 pt-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Service Title *</label>
                                        <input type="text" value={svc.title} onChange={(e) => update(idx, 'title', e.target.value)} placeholder="React" className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-purple-500" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Read More Link</label>
                                        <input type="url" value={svc.link} onChange={(e) => update(idx, 'link', e.target.value)} placeholder="https://..." className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-purple-500" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Description</label>
                                    <textarea value={svc.description} onChange={(e) => update(idx, 'description', e.target.value)} rows={2} placeholder="Short description..." className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-purple-500 resize-none" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <ImageUpload label="Icon (light mode)" currentUrl={svc.icon} onUpload={(url) => update(idx, 'icon', url)} />
                                    <ImageUpload label="Icon (dark mode)" currentUrl={svc.iconDark} onUpload={(url) => update(idx, 'iconDark', url)} />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
