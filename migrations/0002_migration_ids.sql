ALTER TABLE inquiries ADD COLUMN legacy_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS inquiries_legacy_id_idx ON inquiries (legacy_id);

ALTER TABLE analytics_events ADD COLUMN legacy_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS analytics_events_legacy_id_idx ON analytics_events (legacy_id);
