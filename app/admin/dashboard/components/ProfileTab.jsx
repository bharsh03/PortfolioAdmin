'use client'

import { useState } from 'react'
import ImageUpload from './ImageUpload'

export default function ProfileTab({ data, onChange }) {
    const p = data.profile || {}

    const update = (key, val) => {
        onChange({ ...data, profile: { ...p, [key]: val } })
    }

    const field = (label, key, type = 'text', placeholder = '') => (
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">{label}</label>
            {type === 'textarea' ? (
                <textarea
                    value={p[key] || ''}
                    onChange={(e) => update(key, e.target.value)}
                    rows={3}
                    placeholder={placeholder}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-gray-200 focus:outline-none focus:border-purple-500 resize-none text-sm"
                />
            ) : (
                <input
                    type={type}
                    value={p[key] || ''}
                    onChange={(e) => update(key, e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-gray-200 focus:outline-none focus:border-purple-500 text-sm"
                />
            )}
        </div>
    )

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold text-white mb-1">Profile & Identity</h2>
                <p className="text-gray-400 text-sm">Manage your personal info shown on the portfolio.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {field('Full Name', 'name', 'text', 'Harsh Bhatt')}
                {field('Email', 'email', 'email', 'you@example.com')}
                {field('GitHub URL', 'github', 'url', 'https://github.com/...')}
                {field('LinkedIn URL', 'linkedin', 'url', 'https://linkedin.com/in/...')}
            </div>

            {field('Hero Tagline (Hi! I\'m ...)', 'tagline', 'text', "Hi! I'm Harsh Bhatt")}
            {field('Hero Title (role + location)', 'title', 'text', 'Full Stack (MERN) developer based in Ahmedabad.')}
            {field('Hero Bio (short intro)', 'bio', 'textarea', 'Short intro shown below the title...')}
            {field('About Section Bio', 'aboutBio', 'textarea', 'Detailed about me text...')}
            {field('Resume PDF URL', 'resumeUrl', 'text', '/sample-resume.pdf')}
            {field('Footer Copyright', 'copyright', 'text', '© 2025 Harsh Bhatt. All rights reserved.')}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                <ImageUpload
                    label="Profile Image (Hero — circular)"
                    currentUrl={p.profileImage}
                    onUpload={(url) => update('profileImage', url)}
                    hint="Shown as circular image in the hero section"
                />
                <ImageUpload
                    label="About Section Photo"
                    currentUrl={p.userImage}
                    onUpload={(url) => update('userImage', url)}
                    hint="Shown in the About Me section"
                />
                <ImageUpload
                    label="Logo (light mode)"
                    currentUrl={p.logo}
                    onUpload={(url) => update('logo', url)}
                />
                <ImageUpload
                    label="Logo (dark mode)"
                    currentUrl={p.logoDark}
                    onUpload={(url) => update('logoDark', url)}
                />
            </div>
        </div>
    )
}
