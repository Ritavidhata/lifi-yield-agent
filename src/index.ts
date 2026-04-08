#!/usr/bin/env node

import { Command } from 'commander';
import axios from 'axios';
import chalk from 'chalk';
import ora from 'ora';
import Table from 'cli-table3';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../../.env') });

const API_KEY = process.env.LIFI_API_KEY || '';
const EARN_BASE_URL = 'https://earn.li.fi/v1/earn';
const COMPOSER_BASE_URL = 'https://li.quest/v1';

if (!API_KEY) {
  console.error(chalk.red('Error: LIFI_API_KEY not found in .env file'));
  console.error(chalk.yellow('Please add your API key to .env:'));
  console.error(chalk.gray('Get your API key from: https://li.fi/plans/'));
  process.exit(1);
}

// Create axios client with error handling
const apiClient = axios.create({
  headers: {
    'x-lifi-api-key': API_KEY
  },
  timeout: 30000
});

console.log(chalk.cyan('🚀 LiFi Yield Agent v1.0.0\n'));
