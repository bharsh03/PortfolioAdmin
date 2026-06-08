'use client'

import { useState } from 'react'
import ImageUpload from './ImageUpload'

const PORTFOLIO_ORIGIN = process.env.NEXT_PUBLIC_PORTFOLIO_URL || 'http://localhost:3000'
const toPreviewSrc = (url) => (url && url.startsWith('/') ? PORTFOLIO_ORIGIN + url : url || '')

const emptyTool = { name: '', icon: '', order: 0 }

export default function ToolsTab({ data, onChange }) {
    const tools = data.tools || []
    const [expanded, setExpanded] = useState(null)

    const update = (idx, key, val) => {
        const updated = tools.map((t, i) => i === idx ? { ...t, [key]: val } : t)
        onChange({ ...data, tools: updated })
    }

    const add = () => {
        const updated = [...tools, { ...emptyTool, order: tools.length }]
        onChange({ ...data, tools: updated })
        setExpanded(updated.length - 1)
    }

    const remove = (idx) => {
        if (!confirm('Remove this tool?')) return
        onChange({ ...data, tools: tools.filter((_, i) => i !== idx) })
        if (expanded === idx) setExpanded(null)
    }

    const move = (idx, dir) => {
        const arr = [...tools]
        const swap = idx + dir
        if (swap < 0 || swap >= arr.length) return
        ;[arr[idx], arr[swap]] = [arr[swap], arr[idx]]
        onChange({ ...data, tools: arr })
        setExpanded(swap)
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-white mb-1">Tools</h2>
                    <p className="text-gray-400 text-sm">Manage the tool icons shown in the About section ("Tools I use").</p>
                </div>
                <button onClick={add} className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-sm font-medium transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    Add Tool
                </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {tools.map((tool, idx) => (
                    <div key={idx} className={`bg-gray-800 border rounded-xl p-3 cursor-pointer transition ${expanded === idx ? 'border-purple-500' : 'border-gray-700 hover:border-gray-500'}`}
                        onClick={() => setExpanded(expanded === idx ? null : idx)}
                    >
                        <div className="flex items-center gap-3">
                            {tool.icon && <img src={toPreviewSrc(tool.icon)} alt="" className="w-8 h-8 object-contain" onError={(e) => e.target.style.display = 'none'} />}
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium text-white truncate">{tool.name || 'Tool'}</p>
                            </div>
                            <div className="flex flex-col gap-0.5" onClick={(e) => e.stopPropagation()}>
                                <button onClick={() => move(idx, -1)} disabled={idx === 0} className="text-gray-500 hover:text-white disabled:opacity-20 transition leading-none">▲</button>
                                <button onClick={() => move(idx, 1)} disabled={idx === tools.length - 1} className="text-gray-500 hover:text-white disabled:opacity-20 transition leading-none">▼</button>
                            </div>
                        </div>
                    </div>
                ))}

                <div
                    className="bg-gray-800/50 border-2 border-dashed border-gray-700 rounded-xl p-3 flex items-center justify-center cursor-pointer hover:border-purple-500 transition min-h-[70px]"
                    onClick={add}
                >
                    <div className="text-center">
                        <svg className="w-6 h-6 text-gray-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                        <p className="text-xs text-gray-500 mt-1">Add</p>
                    </div>
                </div>
            </div>

            {expanded !== null && tools[expanded] && (
                <div className="bg-gray-800 border border-purple-500/50 rounded-xl p-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-white">Edit: {tools[expanded].name || 'New Tool'}</h3>
                        <button onClick={() => remove(expanded)} className="text-red-400 hover:text-red-300 text-xs flex items-center gap-1 transition">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            Remove
                        </button>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Tool Name</label>
                        <input type="text" value={tools[expanded].name} onChange={(e) => update(expanded, 'name', e.target.value)} placeholder="VSCode" className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-purple-500" />
                    </div>
                    <ImageUpload label="Tool Icon" currentUrl={tools[expanded].icon} onUpload={(url) => update(expanded, 'icon', url)} />
                </div>
            )}
        </div>
    )
}
