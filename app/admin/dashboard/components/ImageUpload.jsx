'use client'

import { useState, useRef, useEffect } from 'react'

const PORTFOLIO_ORIGIN = process.env.NEXT_PUBLIC_PORTFOLIO_URL || 'http://localhost:3000'

function toPreviewSrc(url) {
    if (!url) return ''
    // Relative paths belong to the portfolio-demo server, not this admin server
    if (url.startsWith('/')) return PORTFOLIO_ORIGIN + url
    return url
}

export default function ImageUpload({ label, currentUrl, onUpload, hint }) {
    const [uploading, setUploading] = useState(false)
    const [preview, setPreview] = useState(currentUrl || '')
    const inputRef = useRef()

    useEffect(() => {
        setPreview(currentUrl || '')
    }, [currentUrl])

    const handleFile = async (file) => {
        if (!file) return
        setUploading(true)
        const fd = new FormData()
        fd.append('file', file)
        try {
            const res = await fetch('/api/admin/upload', { method: 'POST', body: fd })
            const data = await res.json()
            if (data.url) {
                setPreview(data.url)
                onUpload(data.url)
            }
        } catch (e) {
            alert('Upload failed')
        } finally {
            setUploading(false)
        }
    }

    const handleDrop = (e) => {
        e.preventDefault()
        const file = e.dataTransfer.files[0]
        if (file) handleFile(file)
    }

    return (
        <div className="space-y-2">
            {label && <label className="block text-sm font-medium text-gray-300">{label}</label>}
            {hint && <p className="text-xs text-gray-500">{hint}</p>}
            <div
                className="relative border-2 border-dashed border-gray-600 rounded-xl p-4 hover:border-purple-500 transition cursor-pointer bg-gray-800/50"
                onClick={() => inputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
            >
                {preview ? (
                    <div className="flex items-center gap-4">
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                            <img src={toPreviewSrc(preview)} alt="preview" className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-300 truncate">{preview}</p>
                            <p className="text-xs text-purple-400 mt-1">Click to change</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-4">
                        <svg className="w-8 h-8 text-gray-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <p className="text-sm text-gray-400">Click or drag & drop to upload</p>
                        <p className="text-xs text-gray-500 mt-1">JPG, PNG, GIF, WebP, SVG</p>
                    </div>
                )}
                {uploading && (
                    <div className="absolute inset-0 bg-gray-900/70 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 animate-spin text-purple-400" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                    </div>
                )}
            </div>
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
            <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">or paste URL:</span>
                <input
                    type="text"
                    value={preview}
                    onChange={(e) => { setPreview(e.target.value); onUpload(e.target.value) }}
                    placeholder="/path/to/image.png"
                    className="flex-1 text-xs bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-gray-300 focus:outline-none focus:border-purple-500"
                    onClick={(e) => e.stopPropagation()}
                />
            </div>
        </div>
    )
}
