import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { MongoClient } from 'mongodb';

const databaseName = process.env.MONGODB_DATABASE || 'sardaar_ji_dhaba';
const d1Database = process.env.CLOUDFLARE_D1_DATABASE || 'sardaar-ji-dhaba-data';
const r2Bucket = process.env.CLOUDFLARE_R2_BUCKET || 'sardaar-ji-dhaba-blog-assets';
const mongoUri = process.env.MONGODB_URI;
const dataOnly = process.argv.includes('--data-only');

if (!mongoUri) {
  throw new Error('Set MONGODB_URI in the environment before running the migration.');
}

function sqlString(value) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

function asMillis(value) {
  const date = value instanceof Date ? value : new Date(value);
  const timestamp = date.getTime();
  return Number.isFinite(timestamp) ? timestamp : Date.now();
}

function withoutMongoId(document) {
  const { _id, ...data } = document;
  return JSON.parse(JSON.stringify(data));
}

function runWrangler(args) {
  const result = spawnSync('pnpm', ['exec', 'wrangler', ...args], {
    stdio: 'inherit',
    env: process.env,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Wrangler command failed (${args[0]}).`);
}

async function writeD1Batch(tempDirectory, table, statements, batchNumber) {
  if (statements.length === 0) return;
  const file = join(tempDirectory, `${table}-${batchNumber}.sql`);
  await writeFile(file, `${statements.join('\n')}\n`, { mode: 0o600 });
  runWrangler(['d1', 'execute', d1Database, '--remote', '--file', file]);
}

async function migrateTable(tempDirectory, table, documents, makeStatement) {
  let batch = [];
  let batchNumber = 0;
  let count = 0;
  let bytes = 0;

  for await (const document of documents) {
    const statement = makeStatement(document);
    const statementBytes = Buffer.byteLength(statement, 'utf8') + 1;
    if (batch.length > 0 && (batch.length >= 50 || bytes + statementBytes > 250_000)) {
      await writeD1Batch(tempDirectory, table, batch, batchNumber++);
      batch = [];
      bytes = 0;
    }
    batch.push(statement);
    bytes += statementBytes;
    count++;
  }

  await writeD1Batch(tempDirectory, table, batch, batchNumber);
  return count;
}

function getAssetBytes(value) {
  if (Buffer.isBuffer(value)) return value;
  if (value && typeof value.value === 'function') return Buffer.from(value.value(true));
  if (value && value.buffer) return Buffer.from(value.buffer);
  throw new Error('A blog image uses an unsupported MongoDB binary format.');
}

const tempDirectory = await mkdtemp(join(tmpdir(), 'sardaar-cloudflare-migration-'));
const client = new MongoClient(mongoUri, {
  serverSelectionTimeoutMS: 15_000,
  connectTimeoutMS: 15_000,
});

try {
  await client.connect();
  const db = client.db(databaseName);

  const blogs = await migrateTable(
    tempDirectory,
    'blog-posts',
    db.collection('blog_posts').find({}),
    (document) => {
      const post = withoutMongoId(document);
      const createdAt = post.createdAt ? new Date(post.createdAt).toISOString() : new Date().toISOString();
      return `INSERT INTO blog_posts (id, status, published_at, modified_at, created_at, data_json) VALUES (${sqlString(post.id)}, ${sqlString(post.status || 'draft')}, ${post.publishedAt ? sqlString(post.publishedAt) : 'NULL'}, ${post.modifiedAt ? sqlString(post.modifiedAt) : 'NULL'}, ${sqlString(createdAt)}, ${sqlString(JSON.stringify(post))}) ON CONFLICT(id) DO UPDATE SET status = excluded.status, published_at = excluded.published_at, modified_at = excluded.modified_at, data_json = excluded.data_json;`;
    },
  );

  const inquiries = await migrateTable(
    tempDirectory,
    'inquiries',
    db.collection('inquiries').find({}),
    (document) => {
      const data = withoutMongoId(document);
      const createdAt = asMillis(data.createdAt);
      const legacyId = String(document._id);
      return `INSERT INTO inquiries (legacy_id, email, kind, created_at, data_json) VALUES (${sqlString(legacyId)}, ${sqlString(data.email || '')}, ${sqlString(data.kind || '')}, ${createdAt}, ${sqlString(JSON.stringify(data))}) ON CONFLICT(legacy_id) DO UPDATE SET email = excluded.email, kind = excluded.kind, created_at = excluded.created_at, data_json = excluded.data_json;`;
    },
  );

  const events = await migrateTable(
    tempDirectory,
    'analytics-events',
    db.collection('analytics_events').find({}),
    (document) => {
      const data = withoutMongoId(document);
      const createdAt = asMillis(data.createdAt);
      const legacyId = String(document._id);
      return `INSERT INTO analytics_events (legacy_id, name, created_at, data_json) VALUES (${sqlString(legacyId)}, ${sqlString(data.name || '')}, ${createdAt}, ${sqlString(JSON.stringify(data))}) ON CONFLICT(legacy_id) DO UPDATE SET name = excluded.name, created_at = excluded.created_at, data_json = excluded.data_json;`;
    },
  );

  let imageCount = 0;
  if (!dataOnly) for await (const document of db.collection('blog_assets').find({})) {
    if (typeof document.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(document.id)) {
      throw new Error('A blog image has an invalid ID; migration stopped without skipping it.');
    }
    const contentType = String(document.contentType || '');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(contentType)) {
      throw new Error(`Blog image ${document.id} has an unsupported content type.`);
    }
    const imagePath = join(tempDirectory, `${document.id}.bin`);
    await writeFile(imagePath, getAssetBytes(document.bytes), { mode: 0o600 });
    runWrangler([
      'r2', 'object', 'put', `${r2Bucket}/${document.id}`,
      '--remote', '--file', imagePath, '--content-type', contentType,
    ]);
    imageCount++;
  }

  console.log(`Migrated ${blogs} blog posts, ${inquiries} inquiries, ${events} analytics events${dataOnly ? '' : `, and ${imageCount} images`}.`);
} finally {
  await client.close();
  await rm(tempDirectory, { recursive: true, force: true });
}
