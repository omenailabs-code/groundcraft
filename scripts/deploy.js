#!/usr/bin/env node

/**
 * Deploy GroundCraft to Cloudflare Pages
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 GroundCraft Deployment Script\n');

const args = process.argv.slice(2);
const command = args[0] || 'deploy';

async function run() {
  switch (command) {
    case 'deploy':
      await deploy();
      break;
    case 'preview':
      await createPreview();
      break;
    case 'clean':
      cleanBuild();
      break;
    default:
      console.log('Usage: node scripts/deploy.js <deploy|preview|clean>');
      process.exit(1);
  }
}

async function deploy() {
  console.log('📦 Building project...');
  try {
    execSync('npm run build', { stdio: 'inherit' });
  } catch (error) {
    console.error('❌ Build failed');
    process.exit(1);
  }

  console.log('✅ Build successful!');
  console.log('🌐 Deploying to Cloudflare Pages...');

  const cloudfla = require('cloudfla');
  const cf = cloudfla.create({
    token: process.env.CLOUDFLARE_API_TOKEN || '',
  });

  let accountId;
  try {
    const accounts = await cf.accounts.list({ limit: 1 });
    accountId = accounts.result[0].id;
  } catch (error) {
    console.error('❌ Failed to get account ID. Please log in to Cloudflare CLI.');
    process.exit(1);
  }

  let projectName = 'groundcraft';
  let page = null;

  try {
    page = await cf.pages.get(accountId, projectName);
    console.log(`✅ Project found: ${projectName}`);
  } catch (error) {
    page = await cf.pages.create(accountId, projectName, {
      github: {
        branch: 'main',
      },
    });
    console.log(`✅ Created new project: ${projectName}`);
  }

  await cf.pages.deploy(accountId, projectName, {
    dir: '.next',
    gzip: false,
    publish_dir: '.next',
  });

  console.log('✅ Deployment completed successfully!');
  console.log(`📍 Project URL: https://${projectName}.pages.cloudflare.com`);
}

async function createPreview() {
  console.log('📦 Building preview...');
  try {
    execSync('npm run build', { stdio: 'inherit' });
  } catch (error) {
    console.error('❌ Build failed');
    process.exit(1);
  }

  console.log('✅ Build successful!');
  console.log('🌐 Creating preview URL...');

  const cloudfla = require('cloudfla');
  const cf = cloudfla.create({
    token: process.env.CLOUDFLARE_API_TOKEN || '',
  });

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || '';
  const projectName = 'groundcraft-preview';

  if (!accountId) {
    console.error('❌ CLOUDFLARE_ACCOUNT_ID not set');
    process.exit(1);
  }

  const preview = await cf.pages.createPreview(
    accountId,
    projectName,
    {
      root_dir: '.next',
    }
  );

  console.log('✅ Preview created!');
  console.log(`📍 Preview URL: https://${preview}.pages.cloudflare.com`);
}

function cleanBuild() {
  console.log('🧹 Cleaning build artifacts...');
  
  const nextDir = path.join(__dirname, '.next');
  if (fs.existsSync(nextDir)) {
    fs.rmSync(nextDir, { recursive: true, force: true });
    console.log('✅ Cleaned .next directory');
  }

  const nodeModules = path.join(__dirname, 'node_modules');
  if (fs.existsSync(nodeModules)) {
    fs.rmSync(nodeModules, { recursive: true, force: true });
    console.log('✅ Cleaned node_modules');
  }

  console.log('🔄 Running npm install...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Clean completed!');
}

run().catch((err) => {
  console.error('Deployment error:', err);
  process.exit(1);
});
