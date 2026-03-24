// lib/mock-data.ts
import type { Tool, Category, BlogPost } from '@/types'

export const mockCategories: Category[] = [
  { id: '1', name: 'Video AI', slug: 'video-ai', icon: '🎬', tool_count: 124, created_at: '' },
  { id: '2', name: 'AI Writing', slug: 'ai-writing', icon: '✍️', tool_count: 98, created_at: '' },
  { id: '3', name: 'Image Generation', slug: 'image-generation', icon: '🎨', tool_count: 87, created_at: '' },
  { id: '4', name: 'Voice & TTS', slug: 'voice-tts', icon: '🔊', tool_count: 65, created_at: '' },
  { id: '5', name: 'Coding AI', slug: 'coding-ai', icon: '💻', tool_count: 56, created_at: '' },
  { id: '6', name: 'Music Generation', slug: 'music-generation', icon: '🎵', tool_count: 43, created_at: '' },
  { id: '7', name: 'Analytics', slug: 'analytics', icon: '📊', tool_count: 38, created_at: '' },
  { id: '8', name: 'Chatbots', slug: 'chatbots', icon: '🤖', tool_count: 29, created_at: '' },
  { id: '9', name: 'Social Media AI', slug: 'social-media', icon: '📱', tool_count: 27, created_at: '' },
  { id: '10', name: 'Education AI', slug: 'education', icon: '🎓', tool_count: 24, created_at: '' },
  { id: '11', name: 'Email AI', slug: 'email-ai', icon: '📧', tool_count: 32, created_at: '' },
  { id: '12', name: 'E-commerce', slug: 'e-commerce', icon: '🛍️', tool_count: 21, created_at: '' },
]

const videocat = mockCategories[0]
const voicecat = mockCategories[3]
const writingcat = mockCategories[1]
const imagecat = mockCategories[2]
const musiccat = mockCategories[5]
const codingcat = mockCategories[4]

export const mockTools: Tool[] = [
  {
    id: '1', name: 'Veo 3 by Google', slug: 'veo-3',
    description: 'Generate cinematic, high-quality videos from text prompts. State-of-the-art video AI with audio synchronization.',
    category_id: '1', category: videocat, pricing: 'freemium',
    website_url: 'https://deepmind.google/veo', featured: true, verified: true,
    monthly_visits: 900000, rating: 4.8, review_count: 312,
    tags: [{ id: 't1', name: 'text-to-video', slug: 'text-to-video' }, { id: 't2', name: 'cinematic', slug: 'cinematic' }],
    created_at: '2026-01-01', updated_at: '2026-01-01',
  },
  {
    id: '2', name: 'ElevenLabs', slug: 'elevenlabs',
    description: 'Hyper-realistic AI voice synthesis. Clone your voice, create multilingual voiceovers, and generate podcast audio in Hindi & English.',
    category_id: '4', category: voicecat, pricing: 'freemium',
    website_url: 'https://elevenlabs.io', featured: true, verified: true,
    monthly_visits: 500000, rating: 4.9, review_count: 890,
    tags: [{ id: 't3', name: 'voice-cloning', slug: 'voice-cloning' }, { id: 't4', name: 'hindi', slug: 'hindi' }],
    created_at: '2026-01-02', updated_at: '2026-01-02',
  },
  {
    id: '3', name: 'InVideo AI', slug: 'invideo-ai',
    description: 'Turn scripts into professional videos in minutes. Perfect for YouTube creators and social media marketers in India.',
    category_id: '1', category: videocat, pricing: 'freemium',
    website_url: 'https://invideo.io', featured: true, verified: true,
    monthly_visits: 800000, rating: 4.6, review_count: 542,
    tags: [{ id: 't5', name: 'youtube', slug: 'youtube' }, { id: 't6', name: 'social-media', slug: 'social-media' }],
    created_at: '2026-01-03', updated_at: '2026-01-03',
  },
  {
    id: '4', name: 'Midjourney', slug: 'midjourney',
    description: 'Create stunning AI art and images from text descriptions. The most popular image AI used by millions of creators worldwide.',
    category_id: '3', category: imagecat, pricing: 'paid',
    website_url: 'https://midjourney.com', featured: false, verified: true,
    monthly_visits: 1200000, rating: 4.8, review_count: 1200,
    tags: [{ id: 't7', name: 'text-to-image', slug: 'text-to-image' }, { id: 't8', name: 'art', slug: 'art' }],
    created_at: '2026-01-04', updated_at: '2026-01-04',
  },
  {
    id: '5', name: 'Jasper AI', slug: 'jasper-ai',
    description: 'AI-powered copywriting for blogs, ads, emails, and social media. Trained on top-performing marketing copy.',
    category_id: '2', category: writingcat, pricing: 'paid',
    website_url: 'https://jasper.ai', featured: false, verified: true,
    monthly_visits: 400000, rating: 4.5, review_count: 340,
    tags: [{ id: 't9', name: 'copywriting', slug: 'copywriting' }, { id: 't10', name: 'seo', slug: 'seo' }],
    created_at: '2026-01-05', updated_at: '2026-01-05',
  },
  {
    id: '6', name: 'Suno AI', slug: 'suno-ai',
    description: 'Generate full songs with vocals and instruments from a text prompt. Supports Hindi and regional music styles.',
    category_id: '6', category: musiccat, pricing: 'freemium',
    website_url: 'https://suno.ai', featured: true, verified: true,
    monthly_visits: 350000, rating: 4.7, review_count: 280,
    tags: [{ id: 't11', name: 'music-gen', slug: 'music-gen' }, { id: 't12', name: 'hindi', slug: 'hindi' }],
    created_at: '2026-01-06', updated_at: '2026-01-06',
  },
  {
    id: '7', name: 'NotebookLM', slug: 'notebooklm',
    description: 'Turn your documents, PDFs, and notes into an AI-powered research assistant. Generate podcast-style audio summaries.',
    category_id: '2', category: writingcat, pricing: 'free',
    website_url: 'https://notebooklm.google.com', featured: false, verified: true,
    monthly_visits: 600000, rating: 4.6, review_count: 450,
    tags: [{ id: 't13', name: 'research', slug: 'research' }, { id: 't14', name: 'pdf', slug: 'pdf' }],
    created_at: '2026-02-01', updated_at: '2026-02-01',
  },
  {
    id: '8', name: 'Adobe Firefly', slug: 'adobe-firefly',
    description: 'Commercially safe generative AI built into Adobe Creative Cloud. Create images, vectors, and design assets instantly.',
    category_id: '3', category: imagecat, pricing: 'freemium',
    website_url: 'https://firefly.adobe.com', featured: false, verified: true,
    monthly_visits: 700000, rating: 4.4, review_count: 380,
    tags: [{ id: 't15', name: 'design', slug: 'design' }, { id: 't16', name: 'commercial', slug: 'commercial' }],
    created_at: '2026-02-05', updated_at: '2026-02-05',
  },
  {
    id: '9', name: 'GitHub Copilot', slug: 'github-copilot',
    description: 'AI pair programmer that helps you write code faster. Suggests code completions and entire functions in real time.',
    category_id: '5', category: codingcat, pricing: 'paid',
    website_url: 'https://github.com/features/copilot', featured: false, verified: true,
    monthly_visits: 2000000, rating: 4.7, review_count: 1800,
    tags: [{ id: 't17', name: 'coding', slug: 'coding' }, { id: 't18', name: 'api', slug: 'api' }],
    created_at: '2026-02-10', updated_at: '2026-02-10',
  },
]

export const mockBlogPosts: BlogPost[] = [
  {
    id: 'b1', title: 'Top 10 AI Video Tools for YouTube Creators in 2026', slug: 'top-10-ai-video-tools-youtube-2026',
    excerpt: 'From Veo 3 to InVideo AI — we tested the best AI video tools that help YouTube creators produce professional content faster than ever.',
    content: `The landscape of AI video tools has changed dramatically in 2026. With Google's Veo 3 leading the pack, creators can now generate cinematic-quality videos from simple text prompts.\n\n## 1. Veo 3 by Google\nVeo 3 is the gold standard for AI video generation. It produces cinematic, high-quality videos with audio synchronization from text prompts.\n\n## 2. InVideo AI\nPerfect for YouTube creators who want to turn scripts into polished videos without editing skills.\n\n## 3. Sora by OpenAI\nOpenAI's video model offers longer clips with impressive temporal consistency.\n\n## Conclusion\nThe best tool depends on your specific needs. For cinematic shorts, go with Veo 3. For YouTube content, InVideo AI is the most practical choice.`,
    author: 'Yash Mehta', published: true,
    tags: ['video-ai', 'youtube', 'tutorial'],
    tools_mentioned: ['veo-3', 'invideo-ai'],
    created_at: '2026-03-20', updated_at: '2026-03-20',
  },
  {
    id: 'b2', title: 'ElevenLabs vs Murf AI: Best Voice Cloning Tool in 2026', slug: 'elevenlabs-vs-murf-ai-comparison-2026',
    excerpt: 'A detailed comparison of ElevenLabs and Murf AI — which voice AI tool is better for Hindi creators?',
    content: `Choosing between ElevenLabs and Murf AI? Both are excellent voice AI tools, but they serve different needs.\n\n## ElevenLabs\nElevenLabs offers hyper-realistic voice cloning with support for Hindi and 29 Indian language accents. It's ideal for creators who need natural-sounding voiceovers.\n\n## Murf AI\nMurf AI focuses on studio-quality voiceovers with a simpler interface. It's great for e-learning and corporate content.\n\n## Which Should You Choose?\nFor Hindi YouTube creators, ElevenLabs is the clear winner. For corporate/e-learning content, Murf AI offers better value.`,
    author: 'Yash Mehta', published: true,
    tags: ['voice-ai', 'comparison'],
    tools_mentioned: ['elevenlabs'],
    created_at: '2026-03-18', updated_at: '2026-03-18',
  },
  {
    id: 'b3', title: 'How to Build a Complete AI YouTube Workflow (Step-by-Step)', slug: 'complete-ai-youtube-workflow-guide',
    excerpt: 'Learn how to use AI tools at every step of your YouTube content creation — from ideation to publishing.',
    content: `Building a YouTube channel in 2026 without AI is like writing code without an IDE. Here's how to build a complete AI-powered workflow.\n\n## Step 1: Ideation\nUse ChatGPT or Claude to brainstorm video ideas based on trending topics.\n\n## Step 2: Script Writing\nFeed your idea to Jasper AI or Claude for a full script with hooks and CTAs.\n\n## Step 3: Video Creation\nUse InVideo AI to convert your script into a full video.\n\n## Step 4: Voiceover\nRecord using ElevenLabs with Hindi or English voice cloning.\n\n## Step 5: Thumbnail\nUse Canva AI for click-worthy thumbnails.\n\n## Step 6: SEO\nUse TubeBuddy or vidIQ for keyword optimization.`,
    author: 'Yash Mehta', published: true,
    tags: ['youtube', 'tutorial', 'workflow'],
    tools_mentioned: ['invideo-ai', 'elevenlabs', 'jasper-ai'],
    created_at: '2026-03-15', updated_at: '2026-03-15',
  },
  {
    id: 'b4', title: 'Best Free AI Tools You Can Use Right Now (2026)', slug: 'best-free-ai-tools-2026',
    excerpt: 'Discover the best genuinely free AI tools — no credit card needed. Perfect for Indian creators on a budget.',
    content: `Not every great AI tool costs money. Here are the best free AI tools in 2026.\n\n## Google NotebookLM\nCompletely free. Turn documents into AI research assistants and podcast-style summaries.\n\n## Canva AI\nFree tier includes AI image generation, background removal, and smart design suggestions.\n\n## Meta AI (Imagine)\nFree AI image generation powered by Meta's latest models.\n\n## Gemini 1.5 Flash\nGoogle's fastest AI model — free with generous usage limits for writing and analysis.`,
    author: 'Yash Mehta', published: true,
    tags: ['free-tools', 'tutorial'],
    tools_mentioned: ['notebooklm'],
    created_at: '2026-03-12', updated_at: '2026-03-12',
  },
  {
    id: 'b5', title: 'Midjourney vs Adobe Firefly vs DALL-E 3: Which AI Image Tool Wins?', slug: 'midjourney-vs-firefly-vs-dalle-comparison',
    excerpt: 'We put the three biggest AI image generators head-to-head. Here are the results.',
    content: `The AI image generation space is more competitive than ever. Let's compare the top three.\n\n## Midjourney\nBest for artistic, creative images. Highest quality output but requires a paid subscription.\n\n## Adobe Firefly\nBest for commercial use — all outputs are commercially safe. Built into Creative Cloud.\n\n## DALL-E 3\nBest for text rendering and detailed prompts. Integrated with ChatGPT.\n\n## Verdict\nFor art and creative projects: Midjourney. For commercial design: Firefly. For versatility: DALL-E 3.`,
    author: 'Yash Mehta', published: true,
    tags: ['image-ai', 'comparison'],
    tools_mentioned: ['midjourney', 'adobe-firefly'],
    created_at: '2026-03-10', updated_at: '2026-03-10',
  },
  {
    id: 'b6', title: 'GitHub Copilot: Is It Worth It for Indian Developers?', slug: 'github-copilot-review-indian-developers',
    excerpt: 'A deep dive into GitHub Copilot — pricing, features, and whether it makes sense for developers in India.',
    content: `GitHub Copilot has become essential for many developers. But is it worth the investment for Indian developers?\n\n## What is GitHub Copilot?\nAn AI pair programmer that suggests code completions and entire functions in real time.\n\n## Pricing\nAt $10/month (approx ₹830), it's an investment. But the productivity gains are significant.\n\n## Is It Worth It?\nFor professional developers writing code daily, absolutely yes. The time savings alone justify the cost.`,
    author: 'Yash Mehta', published: true,
    tags: ['coding-ai', 'review'],
    tools_mentioned: ['github-copilot'],
    created_at: '2026-03-08', updated_at: '2026-03-08',
  },
]
