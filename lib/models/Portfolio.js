import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
    title: String,
    shortDescription: String,
    longDescription: String,
    bgImage: String,
    liveUrl: String,
    githubUrl: String,
    tags: [String],
    order: { type: Number, default: 0 },
});

const ServiceSchema = new mongoose.Schema({
    title: String,
    description: String,
    icon: String,
    iconDark: String,
    link: String,
    order: { type: Number, default: 0 },
});

const ToolSchema = new mongoose.Schema({
    name: String,
    icon: String,
    order: { type: Number, default: 0 },
});

const InfoSchema = new mongoose.Schema({
    title: String,
    description: String,
    icon: String,
    iconDark: String,
    order: { type: Number, default: 0 },
});

const PortfolioSchema = new mongoose.Schema({
    profile: {
        name: { type: String, default: 'Harsh Bhatt' },
        title: { type: String, default: 'Full Stack (MERN) developer based in Ahmedabad.' },
        tagline: { type: String, default: 'Hi! I\'m Harsh Bhatt' },
        bio: { type: String, default: 'I am a MERN Stack and Next.js Developer with one year of experience at Hyperlink Infosystem Pvt. Ltd., based in Ahmedabad, India.' },
        aboutBio: { type: String, default: 'I am a MERN Stack and Next.js developer with experience in web application development.' },
        email: { type: String, default: 'bhattharsh520@gmail.com' },
        github: { type: String, default: 'https://github.com/bharsh03' },
        linkedin: { type: String, default: 'https://www.linkedin.com/in/harshbhatthb' },
        profileImage: { type: String, default: '/profile-img.png' },
        userImage: { type: String, default: '/user-image.png' },
        logo: { type: String, default: '/logo.png' },
        logoDark: { type: String, default: '/logo_dark.png' },
        resumeUrl: { type: String, default: '/sample-resume.pdf' },
        copyright: { type: String, default: '© 2025 Harsh Bhatt. All rights reserved.' },
    },
    projects: [ProjectSchema],
    services: [ServiceSchema],
    tools: [ToolSchema],
    infoList: [InfoSchema],
}, { timestamps: true });

export default mongoose.models.Portfolio || mongoose.model('Portfolio', PortfolioSchema);
