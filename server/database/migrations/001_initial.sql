CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  company TEXT DEFAULT '',
  credits_remaining INTEGER DEFAULT 50,
  plan TEXT DEFAULT 'free',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT DEFAULT '',
  source_type TEXT NOT NULL CHECK(source_type IN ('text','url','pdf','youtube')),
  source_value TEXT NOT NULL,
  extracted_text TEXT DEFAULT '',
  analysis_json TEXT DEFAULT '',
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending','analyzed','generated','error')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS generations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  content_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  platform TEXT NOT NULL CHECK(platform IN ('linkedin','instagram','twitter','facebook','newsletter','tiktok')),
  generated_text TEXT DEFAULT '',
  hashtags TEXT DEFAULT '',
  metadata_json TEXT DEFAULT '{}',
  is_edited INTEGER DEFAULT 0,
  edited_text TEXT DEFAULT '',
  copied_count INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS usage_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  action TEXT NOT NULL,
  credits_used INTEGER DEFAULT 1,
  content_id INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
