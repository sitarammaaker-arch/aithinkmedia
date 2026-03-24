-- ============================================================
-- AI Think Media — Supabase Database Schema
-- Run this in your Supabase SQL editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── CATEGORIES ──────────────────────────────────────────────
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_hindi TEXT,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  color TEXT DEFAULT '#2563EB',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── TOOLS ──────────────────────────────────────────────────
CREATE TABLE tools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  long_description TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  pricing TEXT NOT NULL CHECK (pricing IN ('free', 'freemium', 'paid')) DEFAULT 'free',
  website_url TEXT NOT NULL,
  affiliate_url TEXT,
  logo_url TEXT,
  featured BOOLEAN DEFAULT FALSE,
  verified BOOLEAN DEFAULT FALSE,
  rating NUMERIC(3,2),
  review_count INTEGER DEFAULT 0,
  monthly_visits INTEGER DEFAULT 0,
  pros TEXT[],
  cons TEXT[],
  use_cases TEXT[],
  pricing_details JSONB,
  faqs JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── TAGS ──────────────────────────────────────────────────
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── TOOL_TAGS (many-to-many) ──────────────────────────────
CREATE TABLE tool_tags (
  tool_id UUID REFERENCES tools(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (tool_id, tag_id)
);

-- ── REVIEWS ──────────────────────────────────────────────
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tool_id UUID REFERENCES tools(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL,
  user_email TEXT,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  helpful_count INTEGER DEFAULT 0,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── BLOG POSTS ────────────────────────────────────────────
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  author TEXT DEFAULT 'AI Think Media',
  cover_image TEXT,
  published BOOLEAN DEFAULT FALSE,
  tags TEXT[],
  tools_mentioned UUID[],
  views INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── TOOL SUBMISSIONS ──────────────────────────────────────
CREATE TABLE tool_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  website_url TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT,
  pricing TEXT,
  submitter_email TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── INDEXES (performance) ──────────────────────────────────
CREATE INDEX idx_tools_category ON tools(category_id);
CREATE INDEX idx_tools_pricing ON tools(pricing);
CREATE INDEX idx_tools_featured ON tools(featured) WHERE featured = TRUE;
CREATE INDEX idx_tools_slug ON tools(slug);
CREATE INDEX idx_tools_monthly_visits ON tools(monthly_visits DESC);
CREATE INDEX idx_tools_created ON tools(created_at DESC);
CREATE INDEX idx_tools_search ON tools USING GIN(to_tsvector('english', name || ' ' || description));
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_blog_slug ON blog_posts(slug);
CREATE INDEX idx_blog_published ON blog_posts(published, created_at DESC);

-- ── ROW LEVEL SECURITY ────────────────────────────────────
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE tool_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public read tools" ON tools FOR SELECT USING (TRUE);
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (TRUE);
CREATE POLICY "Public read tags" ON tags FOR SELECT USING (TRUE);
CREATE POLICY "Public read tool_tags" ON tool_tags FOR SELECT USING (TRUE);
CREATE POLICY "Public read reviews" ON reviews FOR SELECT USING (TRUE);
CREATE POLICY "Public read blog" ON blog_posts FOR SELECT USING (published = TRUE);

-- Public insert for reviews and submissions
CREATE POLICY "Public insert reviews" ON reviews FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Public insert submissions" ON tool_submissions FOR INSERT WITH CHECK (TRUE);

-- ── SEED DATA ──────────────────────────────────────────────
INSERT INTO categories (name, name_hindi, slug, description, icon) VALUES
('Video AI', 'वीडियो AI', 'video-ai', 'AI tools for video creation, editing, and generation', '🎬'),
('AI Writing', 'AI लेखन', 'ai-writing', 'AI-powered writing assistants and copywriting tools', '✍️'),
('Image Generation', 'इमेज जनरेशन', 'image-generation', 'Create stunning images and art from text prompts', '🎨'),
('Voice & TTS', 'वॉयस AI', 'voice-tts', 'AI voice synthesis, cloning, and text-to-speech tools', '🔊'),
('Coding AI', 'कोडिंग AI', 'coding-ai', 'AI coding assistants and developer tools', '💻'),
('Music Generation', 'म्यूज़िक AI', 'music-generation', 'Generate original music and audio with AI', '🎵'),
('Analytics', 'एनालिटिक्स', 'analytics', 'AI-powered analytics and data insights tools', '📊'),
('Chatbots', 'चैटबॉट', 'chatbots', 'AI chatbot builders and conversational AI', '🤖'),
('Social Media AI', 'सोशल मीडिया', 'social-media', 'AI tools for social media content and growth', '📱'),
('Education AI', 'शिक्षा AI', 'education', 'AI tools for learning, tutoring, and education', '🎓');

INSERT INTO tags (name, slug) VALUES
('text-to-video', 'text-to-video'), ('voice-cloning', 'voice-cloning'),
('image-generation', 'image-generation'), ('youtube', 'youtube'),
('hindi', 'hindi'), ('free', 'free'), ('api', 'api'),
('mobile', 'mobile'), ('seo', 'seo'), ('social-media', 'social-media');

-- Sample tools
INSERT INTO tools (name, slug, description, category_id, pricing, website_url, featured, verified, monthly_visits, pros, cons, use_cases)
SELECT
  'ElevenLabs', 'elevenlabs',
  'Hyper-realistic AI voice synthesis and cloning. Supports Hindi and 29 languages. Clone your voice in minutes.',
  id, 'freemium', 'https://elevenlabs.io',
  TRUE, TRUE, 500000,
  ARRAY['Realistic voices', 'Hindi support', 'Voice cloning', 'API access'],
  ARRAY['Limited free tier', 'Can be expensive at scale'],
  ARRAY['YouTube voiceovers', 'Podcast narration', 'Audiobook creation', 'Hindi content']
FROM categories WHERE slug = 'voice-tts';

INSERT INTO tools (name, slug, description, category_id, pricing, website_url, featured, verified, monthly_visits, pros, cons, use_cases)
SELECT
  'InVideo AI', 'invideo-ai',
  'Turn scripts and ideas into professional videos in minutes. Best for YouTube creators and social media.',
  id, 'freemium', 'https://invideo.io',
  TRUE, TRUE, 800000,
  ARRAY['Easy to use', 'Hindi templates', 'Auto-voiceover', 'Stock media included'],
  ARRAY['Watermark on free tier', 'Limited customization'],
  ARRAY['YouTube videos', 'Social media reels', 'Marketing videos', 'Explainer videos']
FROM categories WHERE slug = 'video-ai';

-- ── UPDATE TRIGGER (updated_at) ──────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tools_updated_at BEFORE UPDATE ON tools FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER blog_updated_at BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at();
