-- Lets a testimonial carry a YouTube video (Shorts or normal link).
-- Safe to run more than once. Run in the Supabase SQL editor.
ALTER TABLE testimonials ADD COLUMN IF NOT EXISTS video_url TEXT;

-- Refresh PostgREST's schema cache so the API sees the new column immediately.
NOTIFY pgrst, 'reload schema';
