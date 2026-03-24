# 🤖 AI Think Media — Next.js AI Tools Directory

**Domain:** https://www.aithinkmedia.com  
**Stack:** Next.js 15 (App Router) · Tailwind CSS · Supabase · Vercel

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/aithinkmedia.git
cd aithinkmedia
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → paste the contents of `supabase-schema.sql` → Run
3. Copy your project URL and anon key from **Settings → API**

### 3. Configure Environment Variables

```bash
cp .env.example .env.local
# Edit .env.local with your Supabase URL, anon key, and GA ID
```

### 4. Run Locally

```bash
npm run dev
# Visit http://localhost:3000
```

---

## 📁 Project Structure

```
aithinkmedia/
├── app/
│   ├── (site)/
│   │   ├── page.tsx                    # Homepage
│   │   ├── tools/
│   │   │   ├── page.tsx                # Tools listing + filters
│   │   │   └── [slug]/page.tsx         # Single tool (SEO gold)
│   │   ├── categories/[slug]/page.tsx  # Category page
│   │   ├── blog/[slug]/page.tsx        # Blog post
│   │   ├── best-ai-tools/page.tsx      # SEO landing page
│   │   ├── free-ai-tools/page.tsx      # SEO landing page
│   │   ├── ai-tools-for-youtube/       # SEO landing page
│   │   └── submit-tool/page.tsx        # Tool submission form
│   ├── api/
│   │   ├── search/route.ts             # Search API
│   │   └── tools/submit/route.ts       # Submit tool API
│   ├── sitemap.ts                      # Dynamic sitemap
│   ├── robots.ts                       # robots.txt
│   └── layout.tsx                      # Root layout + GA
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                  # Sticky nav + mobile menu
│   │   └── Footer.tsx                  # Footer with links
│   ├── tools/
│   │   ├── ToolCard.tsx                # Reusable tool card
│   │   ├── SearchBar.tsx               # Hero search + autocomplete
│   │   └── ToolsFilter.tsx             # Sidebar filter
│   └── seo/
├── lib/
│   ├── queries.ts                      # All Supabase queries
│   ├── seo.ts                          # Meta & schema builders
│   ├── utils.ts                        # Helpers & constants
│   └── supabase/
│       ├── client.ts                   # Browser client
│       └── server.ts                   # Server client
├── types/index.ts                      # TypeScript types
├── supabase-schema.sql                 # Complete DB schema + seed
└── .env.example                        # Environment variables template
```

---

## 🚢 Deploy to Vercel

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "Initial commit" && git push

# 2. Go to vercel.com → Import your GitHub repo
# 3. Add environment variables from .env.example
# 4. Deploy!
```

### Vercel Environment Variables to Set:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_SITE_URL`

---

## 📊 Analytics Setup

1. **Google Analytics 4:** Add your `G-XXXXXXXXXX` ID to env vars
2. **Search Console:** Verify at [search.google.com/search-console](https://search.google.com/search-console) → add your GA ID to env vars
3. **Vercel Analytics:** Enable in your Vercel dashboard (free)

---

## 💰 Monetization

### Affiliate Links
- Set `affiliate_url` in the tools table for each tool
- Clicks tracked via the `ExternalLink` buttons on tool cards and pages

### Featured Placements
- Set `featured = TRUE` in the tools table
- Featured tools appear in the homepage Featured section with ⭐ badge

### Ad Slots (3 built-in slots)
- Below hero on homepage
- Between tool listings (every 12 tools)
- Sidebar on tool detail pages
- Replace the dashed placeholder divs with your ad code

---

## 🔍 SEO Pages

| Page | Target Keyword | URL |
|------|---------------|-----|
| Best AI Tools | "best ai tools 2026" | `/best-ai-tools` |
| Free AI Tools | "free ai tools" | `/free-ai-tools` |
| AI for YouTube | "ai tools for youtube" | `/ai-tools-for-youtube` |
| Category pages | "best [category] ai tools" | `/categories/[slug]` |
| Tool pages | "[tool name] review" | `/tools/[slug]` |

---

## 🛠 Adding Tools to Database

### Via Supabase Dashboard:
1. Go to your Supabase project → Table Editor → `tools`
2. Click Insert → fill in the fields
3. The tool will appear on the site within 1 hour (ISR cache)

### Via SQL:
```sql
INSERT INTO tools (name, slug, description, category_id, pricing, website_url, featured)
SELECT 'Tool Name', 'tool-slug', 'Description here', id, 'freemium', 'https://tool.com', FALSE
FROM categories WHERE slug = 'video-ai';
```

---

## 📈 Performance Notes

- **ISR (Incremental Static Regeneration):** Tool pages revalidate every 24h, listings every 1h
- **Images:** Use WebP format, served via Next.js Image component with lazy loading
- **Search:** Debounced 300ms, cached 60 seconds
- **Fonts:** Preloaded via `next/font/google`

---

## 🗺 Roadmap

- [ ] User accounts (save tools, write reviews)
- [ ] Hindi UI toggle (i18n)
- [ ] Tool comparison feature
- [ ] Weekly newsletter automation
- [ ] Admin dashboard for tool management
- [ ] AI-generated tool descriptions
