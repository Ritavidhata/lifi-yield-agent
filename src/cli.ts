#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import Table from 'cli-table3';
import axios from 'axios';

// Load environment variables
require('dotenv').config({ path: __dirname + '/../.env' });

const API_KEY = process.env.LIFI_API_KEY || '';
const EARN_BASE_URL = 'https://earn.li.fi/v1/earn';

if (!API_KEY) {
  console.error(chalk.red('Error: LIFI_API_KEY not found in .env file'));
  console.error(chalk.yellow('Please add your API key to .env:'));
  console.error(chalk.gray('Get your API key from: https://li.fi/plans/'));
  process.exit(1);
}

const apiClient = axios.create({
  headers: {
    'x-lifi-api-key': API_KEY
  },
  timeout: 30000
});

// Helper function to format currency
function formatCurrency(value: any): string {
  const num = typeof value === 'number' ? value : parseFloat(value);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num);
}

console.log(chalk.cyan('🚀 LiFi Yield Agent v1.0.0\n'));

const program = new Command();

program
  .name('lifi-earn')
  .description('LiFi Yield Agent - AI-powered yield optimization')
  .version('1.0.0');

program.command('vaults')
  .description('List and discover yield vaults')
  .option('-c, --chain <chainId>', 'Filter by chain ID (e.g., 8453 for Base)')
  .option('-a, --asset <symbol>', 'Filter by asset symbol (e.g., USDC)')
  .option('-p, --protocol <name>', 'Filter by protocol name (e.g., morpho-v1)')
  .option('-m, --min-tvl <usd>', 'Minimum TVL in USD')
  .option('-s, --sort <field>', 'Sort order: apy or tvl', 'apy')
  .option('-l, --limit <count>', 'Number of results', '50')
  .option('-j, --json', 'Output as JSON')
  .action(async (options: any) => {
    const spinner = ora('Fetching vaults...').start();

    try {
      const params: any = {};
      if (options.chain) params.chainId = parseInt(options.chain);
      if (options.asset) params.asset = options.asset;
      if (options.protocol) params.protocol = options.protocol;
      if (options.minTvl) params.minTvlUsd = parseInt(options.minTvl);
      if (options.sort) params.sortBy = options.sort;
      if (options.limit) params.limit = parseInt(options.limit);

      const response = await apiClient.get(`${EARN_BASE_URL}/vaults`, { params });
      const { data, total, nextCursor } = response.data;

      spinner.stop();

      if (options.json) {
        console.log(JSON.stringify({ data, total, nextCursor }, null, 2));
        return;
      }

      const table = new Table({
        head: [
          chalk.cyan('Vault'),
          chalk.cyan('Chain'),
          chalk.cyan('Protocol'),
          chalk.cyan('APY'),
          chalk.cyan('TVL')
        ],
        colWidths: [30, 12, 15, 20, 18]
      });

      data.forEach((vault: any) => {
        const apy = vault.analytics?.apy?.total ? (vault.analytics.apy.total * 100) : 0;
        const tvl = vault.analytics?.tvl?.usd || '0';
        const chainId = vault.chainId;
        const chainName = vault.network;
        const protocolName = vault.protocol.name;

        table.push([
          vault.name.substring(0, 28),
          `${chainName} (${chainId})`,
          protocolName,
          `${apy.toFixed(2)}%`,
          `$${formatCurrency(tvl)}`
        ]);
      });

      console.log(table.toString());
      console.log(chalk.gray(`\nTotal: ${total} vaults`));
    } catch (error: any) {
      spinner.stop();
      if (error.response?.status === 429) {
        console.error(chalk.red('Rate limit exceeded. Please wait and retry.'));
      } else if (error.response?.status === 404) {
        console.error(chalk.red('Vault not found.'));
      } else if (error.response?.status === 400) {
        console.error(chalk.red(`Bad request: ${error.response.data?.message || error.message}`));
      } else {
        console.error(chalk.red('Error fetching vaults:'), error.message);
      }
      process.exit(1);
    }
  });

program.parse(process.argv);
