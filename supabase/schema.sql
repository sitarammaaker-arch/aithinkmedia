-- ============================================================
-- AI Think Media — Supabase Database Schema
-- Run this in Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)
-- ============================================================

-- 1. Categories
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_hindi TEXT,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  color TEXT,
  tool_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Tools
CREATE TABLE tools (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  long_description TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  pricing TEXT CHECK (pricing IN ('free', 'freemium', 'paid')) NOT NULL DEFAULT 'freemium',
  website_url TEXT NOT NULL,
  logo_url TEXT,
  featured BOOLEAN DEFAULT false,
  verified BOOLEAN DEFAULT false,
  rating NUMERIC(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  monthly_visits INTEGER DEFAULT 0,
  pros TEXT[],
  cons TEXT[],
  use_cases TEXT[],
  affiliate_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Tags
CREATE TABLE tags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL
);

-- 4. Tool-Tags junction table
CREATE TABLE tool_tags (
  tool_id UUID REFERENCES tools(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (tool_id, tag_id)
);

-- 5. Reviews
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tool_id UUID REFERENCES tools(id) ON DELETE CASCADE NOT NULL,
  user_name TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. Blog Posts
CREATE TABLE blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  author TEXT DEFAULT 'AI Think Media',
  cover_image TEXT,
  published BOOLEAN DEFAULT false,
  tags TEXT[],
  tools_mentioned TEXT[],
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 7. Tool Submissions (from /submit-tool form)
CREATE TABLE tool_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  website_url TEXT NOT NULL,
  description TEXT,
  category TEXT,
  pricing TEXT,
  submitter_email TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 8. Newsletter Subscribers
CREATE TABLE newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscribed BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- INDEXES (for fast queries)
-- ============================================================
CREATE INDEX idx_tools_category ON tools(category_id);
CREATE INDEX idx_tools_pricing ON tools(pricing);
CREATE INDEX idx_tools_featured ON tools(featured);
CREATE INDEX idx_tools_slug ON tools(slug);
CREATE INDEX idx_tools_monthly_visits ON tools(monthly_visits DESC);
CREATE INDEX idx_tools_rating ON tools(rating DESC);
CREATE INDEX idx_tools_created_at ON tools(created_at DESC);
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_published ON blog_posts(published);
CREATE INDEX idx_tool_tags_tool ON tool_tags(tool_id);
CREATE INDEX idx_tool_tags_tag ON tool_tags(tag_id);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE tool_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE tool_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Public read access for published content
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read tools" ON tools FOR SELECT USING (true);
CREATE POLICY "Public read tags" ON tags FOR SELECT USING (true);
CREATE POLICY "Public read tool_tags" ON tool_tags FOR SELECT USING (true);
CREATE POLICY "Public read reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Public read published blogs" ON blog_posts FOR SELECT USING (published = true);

-- Anyone can submit tools and subscribe
CREATE POLICY "Anyone can submit tools" ON tool_submissions FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can subscribe" ON newsletter_subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can post reviews" ON reviews FOR INSERT WITH CHECK (true);

-- ============================================================
-- SEED DATA — Categories
-- ============================================================
INSERT INTO categories (name, slug, icon, tool_count) VALUES
  ('Video AI', 'video-ai', '🎬', 124),
  ('AI Writing', 'ai-writing', '✍️', 98),
  ('Image Generation', 'image-generation', '🎨', 87),
  ('Voice & TTS', 'voice-tts', '🔊', 65),
  ('Coding AI', 'coding-ai', '💻', 56),
  ('Music Generation', 'music-generation', '🎵', 43),
  ('Analytics', 'analytics', '📊', 38),
  ('Chatbots', 'chatbots', '🤖', 29),
  ('Social Media AI', 'social-media', '📱', 27),
  ('Education AI', 'education', '🎓', 24),
  ('Email AI', 'email-ai', '📧', 32),
  ('E-commerce', 'e-commerce', '🛍️', 21);

-- ============================================================
-- SEED DATA — Tags
-- ============================================================
INSERT INTO tags (name, slug) VALUES
  ('text-to-video', 'text-to-video'),
  ('cinematic', 'cinematic'),
  ('voice-cloning', 'voice-cloning'),
  ('hindi', 'hindi'),
  ('youtube', 'youtube'),
  ('social-media', 'social-media'),
  ('text-to-image', 'text-to-image'),
  ('art', 'art'),
  ('copywriting', 'copywriting'),
  ('seo', 'seo'),
  ('music-gen', 'music-gen'),
  ('research', 'research'),
  ('pdf', 'pdf'),
  ('design', 'design'),
  ('commercial', 'commercial'),
  ('coding', 'coding'),
  ('api', 'api');

-- ============================================================
-- SEED DATA — Tools
-- ============================================================
INSERT INTO tools (name, slug, description, category_id, pricing, website_url, featured, verified, monthly_visits, rating, review_count, created_at) VALUES
  ('Veo 3 by Google', 'veo-3', 'Generate cinematic, high-quality videos from text prompts. State-of-the-art video AI with audio synchronization.', (SELECT id FROM categories WHERE slug='video-ai'), 'freemium', 'https://deepmind.google/veo', true, true, 900000, 4.8, 312, '2026-01-01'),
  ('ElevenLabs', 'elevenlabs', 'Hyper-realistic AI voice synthesis. Clone your voice, create multilingual voiceovers, and generate podcast audio in Hindi & English.', (SELECT id FROM categories WHERE slug='voice-tts'), 'freemium', 'https://elevenlabs.io', true, true, 500000, 4.9, 890, '2026-01-02'),
  ('InVideo AI', 'invideo-ai', 'Turn scripts into professional videos in minutes. Perfect for YouTube creators and social media marketers in India.', (SELECT id FROM categories WHERE slug='video-ai'), 'freemium', 'https://invideo.io', true, true, 800000, 4.6, 542, '2026-01-03'),
  ('Midjourney', 'midjourney', 'Create stunning AI art and images from text descriptions. The most popular image AI used by millions of creators worldwide.', (SELECT id FROM categories WHERE slug='image-generation'), 'paid', 'https://midjourney.com', false, true, 1200000, 4.8, 1200, '2026-01-04'),
  ('Jasper AI', 'jasper-ai', 'AI-powered copywriting for blogs, ads, emails, and social media. Trained on top-performing marketing copy.', (SELECT id FROM categories WHERE slug='ai-writing'), 'paid', 'https://jasper.ai', false, true, 400000, 4.5, 340, '2026-01-05'),
  ('Suno AI', 'suno-ai', 'Generate full songs with vocals and instruments from a text prompt. Supports Hindi and regional music styles.', (SELECT id FROM categories WHERE slug='music-generation'), 'freemium', 'https://suno.ai', true, true, 350000, 4.7, 280, '2026-01-06'),
  ('NotebookLM', 'notebooklm', 'Turn your documents, PDFs, and notes into an AI-powered research assistant. Generate podcast-style audio summaries.', (SELECT id FROM categories WHERE slug='ai-writing'), 'free', 'https://notebooklm.google.com', false, true, 600000, 4.6, 450, '2026-02-01'),
  ('Adobe Firefly', 'adobe-firefly', 'Commercially safe generative AI built into Adobe Creative Cloud. Create images, vectors, and design assets instantly.', (SELECT id FROM categories WHERE slug='image-generation'), 'freemium', 'https://firefly.adobe.com', false, true, 700000, 4.4, 380, '2026-02-05'),
  ('GitHub Copilot', 'github-copilot', 'AI pair programmer that helps you write code faster. Suggests code completions and entire functions in real time.', (SELECT id FROM categories WHERE slug='coding-ai'), 'paid', 'https://github.com/features/copilot', false, true, 2000000, 4.7, 1800, '2026-02-10');

-- ============================================================
-- SEED DATA — Tool Tags (link tools to tags)
-- ============================================================
INSERT INTO tool_tags (tool_id, tag_id) VALUES
  ((SELECT id FROM tools WHERE slug='veo-3'), (SELECT id FROM tags WHERE slug='text-to-video')),
  ((SELECT id FROM tools WHERE slug='veo-3'), (SELECT id FROM tags WHERE slug='cinematic')),
  ((SELECT id FROM tools WHERE slug='elevenlabs'), (SELECT id FROM tags WHERE slug='voice-cloning')),
  ((SELECT id FROM tools WHERE slug='elevenlabs'), (SELECT id FROM tags WHERE slug='hindi')),
  ((SELECT id FROM tools WHERE slug='invideo-ai'), (SELECT id FROM tags WHERE slug='youtube')),
  ((SELECT id FROM tools WHERE slug='invideo-ai'), (SELECT id FROM tags WHERE slug='social-media')),
  ((SELECT id FROM tools WHERE slug='midjourney'), (SELECT id FROM tags WHERE slug='text-to-image')),
  ((SELECT id FROM tools WHERE slug='midjourney'), (SELECT id FROM tags WHERE slug='art')),
  ((SELECT id FROM tools WHERE slug='jasper-ai'), (SELECT id FROM tags WHERE slug='copywriting')),
  ((SELECT id FROM tools WHERE slug='jasper-ai'), (SELECT id FROM tags WHERE slug='seo')),
  ((SELECT id FROM tools WHERE slug='suno-ai'), (SELECT id FROM tags WHERE slug='music-gen')),
  ((SELECT id FROM tools WHERE slug='suno-ai'), (SELECT id FROM tags WHERE slug='hindi')),
  ((SELECT id FROM tools WHERE slug='notebooklm'), (SELECT id FROM tags WHERE slug='research')),
  ((SELECT id FROM tools WHERE slug='notebooklm'), (SELECT id FROM tags WHERE slug='pdf')),
  ((SELECT id FROM tools WHERE slug='adobe-firefly'), (SELECT id FROM tags WHERE slug='design')),
  ((SELECT id FROM tools WHERE slug='adobe-firefly'), (SELECT id FROM tags WHERE slug='commercial')),
  ((SELECT id FROM tools WHERE slug='github-copilot'), (SELECT id FROM tags WHERE slug='coding')),
  ((SELECT id FROM tools WHERE slug='github-copilot'), (SELECT id FROM tags WHERE slug='api'));

-- ============================================================
-- SEED DATA — Blog Posts
-- ============================================================
INSERT INTO blog_posts (title, slug, excerpt, content, author, published, tags, tools_mentioned) VALUES
  ('Top 10 AI Video Tools for YouTube Creators in 2026', 'top-10-ai-video-tools-youtube-2026', 'From Veo 3 to InVideo AI — we tested the best AI video tools that help YouTube creators produce professional content faster than ever.', 'The landscape of AI video tools has changed dramatically in 2026...', 'Yash Mehta', true, ARRAY['video-ai', 'youtube', 'tutorial'], ARRAY['veo-3', 'invideo-ai']),
  ('ElevenLabs vs Murf AI: Best Voice Cloning Tool in 2026', 'elevenlabs-vs-murf-ai-comparison-2026', 'A detailed comparison of ElevenLabs and Murf AI — which voice AI tool is better for Hindi creators?', 'Choosing between ElevenLabs and Murf AI? Both are excellent...', 'Yash Mehta', true, ARRAY['voice-ai', 'comparison'], ARRAY['elevenlabs']),
  ('How to Build a Complete AI YouTube Workflow', 'complete-ai-youtube-workflow-guide', 'Learn how to use AI tools at every step of your YouTube content creation — from ideation to publishing.', 'Building a YouTube channel in 2026 without AI is like writing code without an IDE...', 'Yash Mehta', true, ARRAY['youtube', 'tutorial', 'workflow'], ARRAY['invideo-ai', 'elevenlabs', 'jasper-ai']),
  ('Best Free AI Tools You Can Use Right Now (2026)', 'best-free-ai-tools-2026', 'Discover the best genuinely free AI tools — no credit card needed.', 'Not every great AI tool costs money. Here are the best free AI tools in 2026...', 'Yash Mehta', true, ARRAY['free-tools', 'tutorial'], ARRAY['notebooklm']),
  ('Midjourney vs Adobe Firefly vs DALL-E 3', 'midjourney-vs-firefly-vs-dalle-comparison', 'We put the three biggest AI image generators head-to-head.', 'The AI image generation space is more competitive than ever...', 'Yash Mehta', true, ARRAY['image-ai', 'comparison'], ARRAY['midjourney', 'adobe-firefly']),
  ('GitHub Copilot: Is It Worth It for Indian Developers?', 'github-copilot-review-indian-developers', 'A deep dive into GitHub Copilot — pricing, features, and whether it makes sense for developers in India.', 'GitHub Copilot has become essential for many developers...', 'Yash Mehta', true, ARRAY['coding-ai', 'review'], ARRAY['github-copilot']);

-- ============================================================
-- FUNCTION: Auto-update updated_at timestamp
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tools_updated_at BEFORE UPDATE ON tools
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER blog_posts_updated_at BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
