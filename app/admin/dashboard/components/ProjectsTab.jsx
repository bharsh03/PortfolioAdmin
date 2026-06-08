'use client'

import { useState } from 'react'
import ImageUpload from './ImageUpload'

const PORTFOLIO_ORIGIN = process.env.NEXT_PUBLIC_PORTFOLIO_URL || 'http://localhost:3000'
const toPreviewSrc = (url) => (url && url.startsWith('/') ? PORTFOLIO_ORIGIN + url : url || '')

function HtmlEditor({ value, onChange }) {
    const [mode, setMode] = useState('edit')
    return (
        <div className="border border-gray-700 rounded-xl overflow-hidden">
            <div className="flex border-b border-gray-700 bg-gray-900">
                <button
                    type="button"
                    onClick={() => setMode('edit')}
                    className={`px-4 py-2 text-xs font-medium transition ${mode === 'edit' ? 'text-purple-400 border-b-2 border-purple-500 bg-gray-800' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    HTML
                </button>
                <button
                    type="button"
                    onClick={() => setMode('preview')}
                    className={`px-4 py-2 text-xs font-medium transition ${mode === 'preview' ? 'text-purple-400 border-b-2 border-purple-500 bg-gray-800' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    Preview
                </button>
            </div>
            {mode === 'edit' ? (
                <textarea
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    rows={10}
                    placeholder="<p>Detailed description...</p>"
                    spellCheck={false}
                    className="w-full bg-gray-900 px-3 py-3 text-gray-200 text-sm font-mono focus:outline-none resize-y"
                />
            ) : (
                <div
                    className="min-h-[160px] px-4 py-3 bg-gray-900 text-gray-300 text-sm prose prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: value || '<p class="text-gray-600">Nothing to preview.</p>' }}
                />
            )}
        </div>
    )
}

const emptyProject = {
    title: '',
    shortDescription: '',
    longDescription: '',
    bgImage: '',
    liveUrl: '',
    githubUrl: '',
    tags: [],
    order: 0,
}

export default function ProjectsTab({ data, onChange }) {
    const projects = data.projects || []
    const [expanded, setExpanded] = useState(null)
    const [tagInput, setTagInput] = useState({})

    const updateProject = (idx, key, val) => {
        const updated = projects.map((p, i) => i === idx ? { ...p, [key]: val } : p)
        onChange({ ...data, projects: updated })
    }

    const addProject = () => {
        const updated = [...projects, { ...emptyProject, order: projects.length }]
        onChange({ ...data, projects: updated })
        setExpanded(updated.length - 1)
    }

    const removeProject = (idx) => {
        if (!confirm('Remove this project?')) return
        const updated = projects.filter((_, i) => i !== idx)
        onChange({ ...data, projects: updated })
        if (expanded === idx) setExpanded(null)
    }

    const moveProject = (idx, dir) => {
        const arr = [...projects]
        const swapIdx = idx + dir
        if (swapIdx < 0 || swapIdx >= arr.length) return
        ;[arr[idx], arr[swapIdx]] = [arr[swapIdx], arr[idx]]
        onChange({ ...data, projects: arr })
        setExpanded(swapIdx)
    }

    const addTag = (idx) => {
        const val = (tagInput[idx] || '').trim()
        if (!val) return
        const tags = [...(projects[idx].tags || []), val]
        updateProject(idx, 'tags', tags)
        setTagInput({ ...tagInput, [idx]: '' })
    }

    const removeTag = (idx, tagIdx) => {
        const tags = (projects[idx].tags || []).filter((_, i) => i !== tagIdx)
        updateProject(idx, 'tags', tags)
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-white mb-1">Projects</h2>
                    <p className="text-gray-400 text-sm">Manage portfolio projects shown in the Work section.</p>
                </div>
                <button
                    onClick={addProject}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-sm font-medium transition"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    Add Project
                </button>
            </div>

            {projects.length === 0 && (
                <div className="text-center py-12 text-gray-500 border-2 border-dashed border-gray-700 rounded-xl">
                    No projects yet. Click "Add Project" to get started.
                </div>
            )}

            <div className="space-y-3">
                {projects.map((project, idx) => (
                    <div key={idx} className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
                        <div
                            className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-750 transition"
                            onClick={() => setExpanded(expanded === idx ? null : idx)}
                        >
                            {project.bgImage && (
                                <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                                    <img src={toPreviewSrc(project.bgImage)} alt="" className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">{project.title || 'Untitled Project'}</p>
                                <p className="text-xs text-gray-400 truncate">{project.shortDescription || 'No description'}</p>
                            </div>
                            <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                                <button onClick={() => moveProject(idx, -1)} disabled={idx === 0} className="p-1.5 text-gray-400 hover:text-white disabled:opacity-30 transition">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                                </button>
                                <button onClick={() => moveProject(idx, 1)} disabled={idx === projects.length - 1} className="p-1.5 text-gray-400 hover:text-white disabled:opacity-30 transition">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </button>
                                <button onClick={() => removeProject(idx)} className="p-1.5 text-red-400 hover:text-red-300 transition">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                </button>
                            </div>
                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${expanded === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        </div>

                        {expanded === idx && (
                            <div className="px-4 pb-5 space-y-4 border-t border-gray-700 pt-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Project Title *</label>
                                        <input
                                            type="text"
                                            value={project.title}
                                            onChange={(e) => updateProject(idx, 'title', e.target.value)}
                                            placeholder="My Awesome Project"
                                            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-purple-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Short Description (card subtitle)</label>
                                        <input
                                            type="text"
                                            value={project.shortDescription}
                                            onChange={(e) => updateProject(idx, 'shortDescription', e.target.value)}
                                            placeholder="Web Design"
                                            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-purple-500"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Long Description (detail page — HTML)</label>
                                    <HtmlEditor
                                        value={project.longDescription}
                                        onChange={(val) => updateProject(idx, 'longDescription', val)}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">Live URL</label>
                                        <input
                                            type="url"
                                            value={project.liveUrl}
                                            onChange={(e) => updateProject(idx, 'liveUrl', e.target.value)}
                                            placeholder="https://myproject.com"
                                            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-purple-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5">GitHub URL</label>
                                        <input
                                            type="url"
                                            value={project.githubUrl}
                                            onChange={(e) => updateProject(idx, 'githubUrl', e.target.value)}
                                            placeholder="https://github.com/user/repo"
                                            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-purple-500"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Tags</label>
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {(project.tags || []).map((tag, ti) => (
                                            <span key={ti} className="flex items-center gap-1 px-2.5 py-1 bg-purple-900/50 border border-purple-700 rounded-full text-purple-300 text-xs">
                                                {tag}
                                                <button onClick={() => removeTag(idx, ti)} className="hover:text-white">×</button>
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={tagInput[idx] || ''}
                                            onChange={(e) => setTagInput({ ...tagInput, [idx]: e.target.value })}
                                            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(idx) } }}
                                            placeholder="React, Node.js..."
                                            className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-gray-200 text-sm focus:outline-none focus:border-purple-500"
                                        />
                                        <button onClick={() => addTag(idx)} className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-xl text-sm transition">Add</button>
                                    </div>
                                </div>

                                <ImageUpload
                                    label="Project Cover Image (background)"
                                    currentUrl={project.bgImage}
                                    onUpload={(url) => updateProject(idx, 'bgImage', url)}
                                    hint="This is shown as the card background in the Work section"
                                />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
