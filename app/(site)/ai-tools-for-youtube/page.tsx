// app/(site)/ai-tools-for-youtube/page.tsx
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ToolCard from '@/components/tools/ToolCard'
import { getToolsForYouTube } from '@/lib/queries'
import { buildPageMeta, buildFaqSchema } from '@/lib/seo'

export const metadata = buildPageMeta(
  'Best AI Tools for YouTube Creators in 2026',
  'Discover the best AI tools for YouTube creators. Tools for video generation, thumbnails, scripts, voiceovers, and SEO — including Hindi YouTube creators.',
  '/ai-tools-for-youtube'
)

export const revalidate = 86400

const FAQS = [
  { question: 'What AI tools can help me grow my YouTube channel?', answer: 'Key AI tools for YouTube growth include: InVideo AI (video creation), ElevenLabs (voiceovers), TubeBuddy AI (SEO & analytics), vidIQ (keyword research), Canva AI (thumbnails), and ChatGPT (script writing).' },
  { question: 'Can AI make YouTube videos automatically?', answer: 'Yes! Tools like InVideo AI, Pictory, and Fliki can turn a script or blog post into a full YouTube video automatically with voiceover, B-roll, captions, and music. You can produce videos in minutes.' },
  { question: 'What is the best free AI tool for YouTube thumbnails?', answer: 'Canva AI is the best free tool for YouTube thumbnails. It offers AI-generated backgrounds, auto-resizing, and smart design suggestions — all free with generous limits.' },
  { question: 'Are there AI tools for Hindi YouTube creators?', answer: 'Yes! ElevenLabs supports Hindi voice cloning. InVideo AI has Hindi templates. Suno AI can generate Hindi music. Google\'s Translate + AI tools support the full Hindi content workflow.' },
]

export default async function AIToolsForYouTubePage() {
  const tools = await getToolsForYouTube(12)

  const categories = [
    { icon: '🎬', name: 'Video Creation', desc: 'Auto-generate videos from scripts' },
    { icon: '🔊', name: 'Voiceover AI', desc: 'Hindi & English narration' },
    { icon: '🖼️', name: 'Thumbnail AI', desc: 'Eye-catching thumbnails in seconds' },
    { icon: '✍️', name: 'Script Writing', desc: 'AI-written YouTube scripts' },
    { icon: '📊', name: 'SEO & Analytics', desc: 'Rank higher on YouTube search' },
    { icon: '🎵', name: 'Background Music', desc: 'Royalty-free AI music' },
  ]

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(FAQS)) }} />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <header className="text-center mb-12">
          <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold px-3 py-1.5 rounded-full border border-red-200 mb-4">
            ▶️ YouTube Creators
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text leading-tight mb-4">
            Best AI Tools for YouTube<br />Creators in 2026
          </h1>
          <p className="text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed">
            From script to upload — these AI tools will help you create better YouTube videos faster. Includes tools for Hindi creators.
            <span className="block mt-2 text-sm font-devanagari text-gray-400">
              हिन्दी YouTube क्रिएटर्स के लिए AI टूल्स
            </span>
          </p>
        </header>

        {/* Categories */}
        <section className="mb-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map(cat => (
              <div key={cat.name} className="bg-white border border-brand-border rounded-xl p-4 flex items-start gap-3">
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <div className="font-semibold text-brand-text text-sm">{cat.name}</div>
                  <div className="text-xs text-brand-muted mt-0.5">{cat.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6">🏆 Top YouTube AI Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.slice(0, 6).map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </section>

        <section className="prose prose-lg max-w-none mb-12 text-brand-muted">
          <h2 className="font-display text-2xl font-bold text-brand-text">How to Use AI for Your YouTube Channel</h2>
          <p>The smartest YouTube creators in 2026 use AI at every step of their workflow — from ideation to publishing. Here's how to build a complete AI-powered YouTube workflow:</p>
          <ol className="space-y-3 text-[15px]">
            <li><strong>Idea generation:</strong> Use ChatGPT or Claude to brainstorm video ideas based on trending topics in your niche.</li>
            <li><strong>Script writing:</strong> Feed your idea to Jasper AI or Claude — get a full script with hooks, timestamps, and CTAs in minutes.</li>
            <li><strong>Video creation:</strong> Use InVideo AI or Pictory to convert your script into a full video with B-roll, captions, and music.</li>
            <li><strong>Voiceover:</strong> Record using ElevenLabs (clone your own voice) or use one of their 1,000+ premium AI voices in Hindi or English.</li>
            <li><strong>Thumbnail:</strong> Use Canva AI's thumbnail templates with AI-generated backgrounds to create click-worthy thumbnails.</li>
            <li><strong>SEO optimization:</strong> Use TubeBuddy or vidIQ to find the best keywords, tags, and description for your video.</li>
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6">More YouTube AI Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.slice(6, 12).map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </section>

        <section className="bg-white border border-brand-border rounded-[14px] p-8">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6">FAQs for YouTube AI Tools</h2>
          <div className="space-y-6">
            {FAQS.map((faq, i) => (
              <div key={i} className="border-b border-brand-border pb-6 last:border-0 last:pb-0">
                <h3 className="font-semibold text-brand-text mb-2">{faq.question}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <Footer />
    </>
  )
}
