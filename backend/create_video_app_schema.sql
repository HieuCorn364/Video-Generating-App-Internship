-- =============================
-- Users: Store user accounts
-- =============================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================
-- Videos: Main video entries
-- =============================
DROP TABLE IF EXISTS videos CASCADE;

CREATE TABLE videos (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    video_type VARCHAR(50), -- e.g. 'tts', 'full_video', 'background', etc.
    duration_seconds INTEGER,
    cloudinary_url TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- -- =============================
-- -- Scripts: AI-generated scripts
-- -- =============================
-- CREATE TABLE scripts (
--     id SERIAL PRIMARY KEY,
--     video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
--     topic_keyword VARCHAR(100),
--     script_text TEXT NOT NULL,
--     created_by_ai BOOLEAN DEFAULT TRUE,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- =============================
-- -- Voices: TTS audio files
-- -- =============================
-- CREATE TABLE voices (
--     id SERIAL PRIMARY KEY,
--     video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
--     voice_style VARCHAR(50),
--     language VARCHAR(10),
--     tts_provider VARCHAR(50),
--     audio_file_path TEXT NOT NULL,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- =============================
-- -- Backgrounds: Selected images
-- -- =============================
-- CREATE TABLE backgrounds (
--     id SERIAL PRIMARY KEY,
--     video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
--     image_url TEXT NOT NULL,
--     selected_by_user BOOLEAN DEFAULT TRUE,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- =============================
-- -- Edits: User effects and music
-- -- =============================
-- CREATE TABLE edits (
--     id SERIAL PRIMARY KEY,
--     video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
--     text_effects TEXT,
--     stickers TEXT,
--     background_music TEXT,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- =============================
-- -- Subtitles: Subtitle text
-- -- =============================
-- CREATE TABLE subtitles (
--     id SERIAL PRIMARY KEY,
--     video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
--     subtitle_text TEXT NOT NULL,
--     language VARCHAR(10),
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- =============================
-- -- Video Exports: Final mp4 files
-- -- =============================
-- CREATE TABLE video_exports (
--     id SERIAL PRIMARY KEY,
--     video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
--     file_path TEXT NOT NULL,
--     resolution VARCHAR(20),
--     format VARCHAR(10) DEFAULT 'mp4',
--     exported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );
