#!/usr/bin/env node
import { initializeDatabase } from '../lib/init-db.js';

async function run() {
  console.log('🔧 Initializing database tables...\n');
  
  try {
    await initializeDatabase();
    console.log('\n✅ Database initialized successfully!');
    console.log('📝 You can now access the admin panel at: http://localhost:3000/admin');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Database initialization failed:');
    console.error(error.message);
    process.exit(1);
  }
}

run();
