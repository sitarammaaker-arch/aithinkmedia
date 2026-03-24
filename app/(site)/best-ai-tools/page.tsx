// app/(site)/best-ai-tools/page.tsx
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ToolCard from '@/components/tools/ToolCard'
import { getTrendingTools } from '@/lib/queries'
import { buildPageMeta, buildFaqSchema } from '@/lib/seo'

export const metadata = buildPageMeta(
  'Best AI Tools in 2026 — Tested & Ranked',
  'Discover the best AI tools of 2026. We tested 1,200+ tools and ranked the top picks for creators, marketers, and entrepreneurs in India and globally.',
  '/best-ai-tools'
)

export const revalidate = 86400

const FAQS = [
  { question: 'What are the best AI tools in 2026?', answer: 'The best AI tools in 2026 include tools for video generation (Veo 3, Sora), voice cloning (ElevenLabs), image generation (Midjourney, DALL-E 3), writing (Claude, ChatGPT), and coding (GitHub Copilot, Cursor). The best tool depends on your specific use case.' },
  { question: 'Which AI tools are free to use?', answer: 'Many top AI tools offer free tiers, including Google\'s NotebookLM, Canva AI, ElevenLabs (limited), Bing Image Creator, and Gemini. Check our Free AI Tools page for a complete list.' },
  { question: 'What are the best AI tools for Indian creators?', answer: 'Indian creators benefit from AI tools with Hindi language support like ElevenLabs (Hindi voices), InVideo AI, Suno AI (supports Bollywood styles), and Google\'s suite of AI tools optimized for Indian languages.' },
  { question: 'How do I choose the right AI tool?', answer: 'Consider your use case (video, writing, image, audio), your budget (free vs paid), ease of use, and language support. Our comparison guides can help you make the best choice.' },
]

export default async function BestAIToolsPage() {
  const tools = await getTrendingTools(12)

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(FAQS)) }} />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* Hero */}
        <header className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-200 mb-4">
            Updated March 2026
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text leading-tight mb-4">
            Best AI Tools in 2026 —<br />Tested &amp; Ranked
          </h1>
          <p className="text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed">
            We've tested over 1,200 AI tools so you don't have to. Here are the absolute best AI tools for creators, marketers, and entrepreneurs — with honest reviews and pricing.
          </p>
        </header>

        {/* Top tools grid */}
        <section className="mb-14">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6">🏆 Top AI Tools Right Now</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.slice(0, 6).map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </section>

        {/* Long-form SEO content */}
        <section className="prose prose-lg max-w-none mb-14 text-brand-muted">
          <h2 className="font-display text-2xl font-bold text-brand-text">How We Rank AI Tools</h2>
          <p>At AI Think Media, we evaluate every tool on six criteria: ease of use, output quality, pricing value, speed, reliability, and creator-specific features. Each tool is tested hands-on by our team of creators based in India and globally.</p>

          <h2 className="font-display text-2xl font-bold text-brand-text mt-10">Best AI Video Tools 2026</h2>
          <p>Video AI tools have exploded in capability. <strong>Google's Veo 3</strong> now produces cinematic-quality video with synchronized audio from a single text prompt. <strong>OpenAI's Sora</strong> offers longer clips with better temporal consistency. For YouTube creators specifically, <strong>InVideo AI</strong> remains the easiest tool to turn scripts into polished videos without any editing skills.</p>
          <p>If you're a Hindi-language creator, InVideo AI's template library and InVideo's collaboration with Indian content types makes it the standout choice for the Indian market.</p>

          <h2 className="font-display text-2xl font-bold text-brand-text mt-10">Best AI Writing Tools 2026</h2>
          <p><strong>Claude (Anthropic)</strong> and <strong>ChatGPT (OpenAI)</strong> remain the top AI writing assistants. For long-form blog content and SEO writing, <strong>Jasper AI</strong> offers specialized templates. For quick social captions and ad copy, <strong>Copy.ai</strong> and <strong>Writesonic</strong> are unmatched in speed.</p>

          <h2 className="font-display text-2xl font-bold text-brand-text mt-10">Best AI Voice & TTS Tools 2026</h2>
          <p><strong>ElevenLabs</strong> dominates the voice AI space with hyper-realistic voice cloning that now supports Hindi and 29 Indian language accents. For creators building podcast-style content, ElevenLabs' multilingual model is a game-changer. <strong>Murf AI</strong> is an excellent alternative for studio-quality voiceovers.</p>

          <h2 className="font-display text-2xl font-bold text-brand-text mt-10">Best Free AI Tools in 2026</h2>
          <p>Budget-conscious creators will love these genuinely free AI tools: <strong>Google NotebookLM</strong> for research and podcast generation, <strong>Canva AI</strong> for design, <strong>Meta AI</strong> for image generation, and <strong>Gemini 1.5 Flash</strong> for writing assistance — all free with generous usage limits.</p>
        </section>

        {/* More tools */}
        <section className="mb-14">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6">More Top Picks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.slice(6, 12).map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white border border-brand-border rounded-[14px] p-8">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6">Frequently Asked Questions</h2>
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
