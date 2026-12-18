-- Factory tour video and registration certificates, edited in Admin > Settings.
-- Safe to run more than once. Run in the Supabase SQL editor.
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS factory_video_url TEXT;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS certificates JSONB NOT NULL DEFAULT '[]'::jsonb;

-- Refresh PostgREST's schema cache so the API sees the new columns immediately.
NOTIFY pgrst, 'reload schema';
