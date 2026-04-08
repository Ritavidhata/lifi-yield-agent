#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

const projectDir = __dirname;
const cliPath = path.join(projectDir, 'dist/cli.js');

console.log('Testing LiFi Yield Agent CLI...\n');

// Test the CLI with our API key
const child = spawn('node', [cliPath, 'vaults', '--chain', '8453', '--limit', '3']);

child.stdout.on('data', (data) => {
  console.log(data.toString());
});

child.stderr.on('data', (data) => {
  console.error('Error:', data.toString());
});

child.on('close', (code) => {
  console.log(`CLI exited with code: ${code}`);
  process.exit(code);
});
