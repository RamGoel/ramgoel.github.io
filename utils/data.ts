type Project = {
    id: number
    title: string
    content: string
    url: string
    users?: number
    type: string
    group: 'sarvam' | 'conch' | 'personal'
    github?: string
    video?: string
    preview?: string
    hidden?: boolean
    home?: boolean
}

export const projects: Project[] = [
    {
        id: 24,
        title: 'Generative UI chat that answers with live, tappable UI',
        content: '',
        url: '',
        type: 'side',
        group: 'personal',
        preview: '/project-8.gif',
        hidden: true,
    },
    {
        id: 23,
        title: 'Buddy',
        content: 'Tasks, follow-ups, Claude handoff, and apps via Composio',
        url: '',
        type: 'side',
        group: 'personal',
        preview: '/project-7.gif',
    },
    {
        id: 6,
        title: 'In-app SDK',
        content: 'RN, web, and a 2-line embed for Sarvam voice agents',
        url: '',
        type: 'side',
        group: 'sarvam',
        preview: '/project-1.gif',
    },
    {
        id: 5,
        title: 'Genie',
        content: 'Create agents, analyze data, and run campaigns from a prompt',
        url: '/experiments/on-device-models',
        type: 'side',
        group: 'sarvam',
        preview: '/project-2.gif',
    },
    {
        id: 3,
        title: 'Sarvam Code',
        content: 'VS Code extension for our internal coding agent',
        url: 'https://x.com/theramgoel/status/1960756249672474801',
        type: 'side',
        group: 'sarvam',
        preview: '/project-3.gif',
    },
    {
        id: 4,
        title: 'Tatva',
        content: 'Design system, plus an MCP people use in Claude for decks and reports',
        url: '',
        type: 'side',
        group: 'sarvam',
        preview: '/project-4.gif',
    },
    {
        id: 25,
        title: 'Agentic UI',
        content: 'UI stack for agents across Sarvam products',
        url: '',
        type: 'side',
        group: 'sarvam',
        home: true,
    },
    {
        id: 26,
        title: 'Dictation',
        content: 'Wispr Flow-style speech-to-text I used for months before Kivi',
        url: '',
        type: 'side',
        group: 'sarvam',
        home: true,
    },
    {
        id: 27,
        title: 'On-device voice',
        content: 'Fully local agent in Chrome with Gemma, STT, and TTS',
        url: '/experiments/on-device-voice',
        type: 'side',
        group: 'personal',
        home: true,
    },
    {
        id: 17,
        title: 'AI Copilot for learning workflows',
        content: '',
        url: '',
        type: 'side',
        group: 'conch',
    },
    {
        id: 19,
        title: 'Document → Mindmap generation',
        content: '',
        url: '',
        type: 'side',
        group: 'conch',
    },
    {
        id: 20,
        title: 'Citation Library for research',
        content: '',
        url: '',
        type: 'side',
        group: 'conch',
    },
    {
        id: 18,
        title: 'Credit billing system — +10% paid conversions',
        content: '',
        url: '',
        type: 'side',
        group: 'conch',
    },
    {
        id: 21,
        title: 'E2E tests, Sentry & domain LLM fine-tuning',
        content: '',
        url: '',
        type: 'side',
        group: 'conch',
    },
    {
        id: 22,
        title: 'Web perf — WebP, SSG & render optimizations',
        content: '',
        url: '',
        type: 'side',
        group: 'conch',
    },
    {
        id: 1,
        title: 'MeetGraph — realtime speech to diagrams',
        content: '',
        url: 'https://x.com/theramgoel/status/1949402253376545146',
        type: 'side',
        group: 'personal',
        video: 'https://x.com/theramgoel/status/1949402253376545146',
    },
    {
        id: 11,
        title: 'Devro — voice control for Slack, Notion & more',
        content: '',
        url: 'https://x.com/theramgoel/status/1960756249672474801',
        video: 'https://x.com/theramgoel/status/1960756249672474801',
        type: 'side',
        group: 'personal',
    },
    {
        id: 2,
        title: 'Noterr — cross-device bookmarks with sync',
        content: '',
        url: 'https://noterr-app.vercel.app/',
        users: 90,
        type: 'side',
        group: 'personal',
    },
    {
        id: 9,
        title: 'Updatly — embeddable changelog widget',
        content: '',
        url: 'https://log-date.vercel.app/',
        users: 50,
        type: 'side',
        group: 'personal',
    },
    {
        id: 10,
        title: 'Design Vault — save web design inspiration',
        content: '',
        url: 'https://github.com/RamGoel/design-saver',
        type: 'side',
        group: 'personal',
    },
]

export const projectGroups: { id: Project['group']; label: string }[] = [
    { id: 'sarvam', label: 'Sarvam' },
    { id: 'conch', label: 'Conch' },
    { id: 'personal', label: 'Personal' },
]

export const interactions = [
    {
        id: 1,
        title: '101 masterclass to solve feature discovery',
        url: 'https://x.com/ramgoel_/status/2115868389122167174',
        preview: '/interaction-feature-discovery.mp4',
        poster: '/interaction-feature-discovery.jpg',
    },
    {
        id: 2,
        title: 'Love my creative side',
        url: 'https://x.com/ramgoel_/status/2057876280666943609',
        preview: '/interaction-creative-side.mp4',
        poster: '/interaction-creative-side.jpg',
    },
    {
        id: 3,
        title: 'Disabled button shake',
        url: 'https://x.com/ramgoel_/status/2020030407492964846',
        preview: '/interaction-disabled-button.mp4',
        poster: '/interaction-disabled-button.jpg',
    },
]

export const talks = [
    {
        id: 1,
        title: 'Building Voice Features in Web Apps',
        content: 'at React Play meetups',
        url: 'https://x.com/theramgoel/status/1923931456558202907',
    },
    {
        id: 2,
        title: 'Best Practices in Frontend Dev',
        content: 'at Razorpay office',
        url: 'https://x.com/ReactPlayIO/status/1969429955756114001',
    },
    {
        id: 3,
        title: 'Sarvam BuildIn Hours',
        content: '12-hour hackathon with 100 builders',
        url: 'https://x.com/theramgoel/status/2085723231273783470',
    },
    {
        id: 4,
        title: 'Sarvam Epoch Buildathon',
        content: 'mentored builders at the hackathon',
        url: 'https://x.com/theramgoel/status/2085723231273783470',
    },
]

export const xWritings = [
    {
        title: 'Design systems are now for agents, not humans',
        url: 'https://x.com/ramgoel_/status/2133998458164105260',
        date: '18 Dec, 2026',
    },
    {
        title: 'How AI coding has shaped for me',
        url: 'https://x.com/ramgoel_/status/2132523835828359250',
        date: '14 Dec, 2026',
    },
    {
        title: 'Where frontend is heading with AI',
        url: 'https://x.com/ramgoel_/status/2131819041639813423',
        date: '12 Dec, 2026',
    },
]

export const blogs = [
    {
        id: 5,
        title: '16 months at Sarvam',
        content: 'from a cold email to shipping on indus',
        slug: 'a-year-at-sarvam',
    },
    {
        id: 1,
        title: 'Turn PRs into a work update',
        content: 'gh search → work update',
        slug: 'turn-prs-into-work-update',
    },
    {
        id: 2,
        title: 'The Journey of Building Noterr',
        content: 'lessons from shipping a bookmarking app',
        slug: 'journey-of-noterr',
    },
    {
        id: 3,
        title: 'Light and Dark Mode in React Native',
        content: 'theme setup with Zustand',
        slug: 'react-native-theme',
    },
    {
        id: 4,
        title: 'Script to accept all invites on Linkedin',
        content: 'a quick browser console trick',
        slug: 'automate-linkedin',
    },
]
