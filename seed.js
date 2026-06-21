/**
 * ProTrack — Seed Script
 * Run: node seed.js
 * Populates the database with demo users, projects, tasks, and teams.
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { query, run } = require('./db/database');

async function seed() {
  console.log('🌱 Seeding ProTrack database...');

  // ── Users ─────────────────────────────────────────────────
  const adminHash  = await bcrypt.hash('admin123', 10);
  const memberHash = await bcrypt.hash('pass123',  10);

  await run("INSERT IGNORE INTO users (name,email,password,role,avatar,bio) VALUES (?,?,?,?,?,?)",
    ['Yashwanth Kumar','yashwanth@protrack.com', adminHash, 'admin','🦁','Platform admin & full-stack dev']);
  await run("INSERT IGNORE INTO users (name,email,password,role,avatar,bio) VALUES (?,?,?,?,?,?)",
    ['Priya Sharma','priya@protrack.com', memberHash, 'member','🌸','Frontend engineer & UI designer']);
  await run("INSERT IGNORE INTO users (name,email,password,role,avatar,bio) VALUES (?,?,?,?,?,?)",
    ['Arjun Mehta','arjun@protrack.com', memberHash, 'member','🦊','Backend developer & DevOps']);
  await run("INSERT IGNORE INTO users (name,email,password,role,avatar,bio) VALUES (?,?,?,?,?,?)",
    ['Sara Ali','sara@protrack.com', memberHash, 'member','🌙','QA engineer & test automation']);

  const users = await query('SELECT id,email FROM users');
  const byEmail = Object.fromEntries(users.map(u => [u.email, u.id]));
  const adminId = byEmail['yashwanth@protrack.com'];
  const priyaId = byEmail['priya@protrack.com'];
  const arjunId = byEmail['arjun@protrack.com'];
  const saraId  = byEmail['sara@protrack.com'];

  // ── Projects ───────────────────────────────────────────────
  const p1 = await run("INSERT IGNORE INTO projects (name,description,status,priority,color,created_by,deadline) VALUES (?,?,?,?,?,?,?)",
    ['E-Commerce Revamp','Complete UI overhaul with new checkout flow','active','high','#6c63ff',adminId,'2025-09-30']);
  const p2 = await run("INSERT IGNORE INTO projects (name,description,status,priority,color,created_by,deadline) VALUES (?,?,?,?,?,?,?)",
    ['Mobile App v2','React Native app with offline mode','active','critical','#f59e0b',adminId,'2025-08-15']);
  const p3 = await run("INSERT IGNORE INTO projects (name,description,status,priority,color,created_by,deadline) VALUES (?,?,?,?,?,?,?)",
    ['API Gateway','Centralised microservices gateway','completed','medium','#22c55e',adminId,'2025-06-01']);

  const projects = await query('SELECT id FROM projects WHERE created_by=? ORDER BY id', [adminId]);
  const [pid1, pid2, pid3] = projects.map(p => p.id);

  // ── Teams ──────────────────────────────────────────────────
  const teamInserts = [
    [adminId, pid1,'owner'],[priyaId, pid1,'admin'],[arjunId, pid1,'member'],[saraId, pid1,'member'],
    [adminId, pid2,'owner'],[arjunId, pid2,'admin'],[priyaId, pid2,'member'],
    [adminId, pid3,'owner'],[saraId,  pid3,'admin'],
  ];
  for (const t of teamInserts) await run('INSERT IGNORE INTO teams (user_id,project_id,role) VALUES (?,?,?)', t);

  // ── Tasks ──────────────────────────────────────────────────
  const tasks = [
    ['Design new homepage mockups','Figma wireframes for all breakpoints','done','high',pid1,priyaId,adminId,'2025-06-10'],
    ['Implement cart API','REST endpoints for add/remove/checkout','in_progress','critical',pid1,arjunId,adminId,'2025-07-20'],
    ['Write E2E tests for checkout','Playwright tests covering happy & sad paths','todo','medium',pid1,saraId,adminId,'2025-08-01'],
    ['SEO meta tag updates','Add structured data and Open Graph tags','review','low',pid1,priyaId,adminId,'2025-07-01'],
    ['Set up push notifications','Firebase Cloud Messaging integration','in_progress','high',pid2,arjunId,adminId,'2025-07-15'],
    ['Offline sync engine','IndexedDB caching with conflict resolution','todo','critical',pid2,arjunId,adminId,'2025-08-10'],
    ['App Store submission','Screenshots, descriptions, rating flow','todo','medium',pid2,priyaId,adminId,'2025-08-14'],
    ['Gateway rate limiting','Token-bucket algorithm per API key','done','high',pid3,arjunId,adminId,'2025-05-20'],
    ['Service discovery integration','Consul-based health checks','done','medium',pid3,arjunId,adminId,'2025-05-25'],
  ];
  for (const t of tasks)
    await run('INSERT INTO tasks (title,description,status,priority,project_id,assignee_id,created_by,due_date) VALUES (?,?,?,?,?,?,?,?)', t);

  // ── Activity log ───────────────────────────────────────────
  const acts = [
    [adminId,'created project','project',pid1,'E-Commerce Revamp'],
    [adminId,'created project','project',pid2,'Mobile App v2'],
    [adminId,'created project','project',pid3,'API Gateway'],
    [priyaId,'completed task','task',null,'Design new homepage mockups'],
    [arjunId,'moved task to in_progress','task',null,'Implement cart API'],
  ];
  for (const a of acts)
    await run('INSERT INTO activity_log (user_id,action,entity_type,entity_id,entity_name) VALUES (?,?,?,?,?)', a);

  console.log('✅  Seed complete!');
  console.log('   Admin  → yashwanth@protrack.com / admin123');
  console.log('   Member → priya@protrack.com     / pass123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
