#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import Table from 'cli-table3';
import { API_KEY, EARN_BASE_URL } from '../config';
import { formatCurrency } from '../utils/formatter';

// Import types
import type { Vault, VaultResponse } from '../types/vault';

const axios = require('axios');

// Create axios client with error handling
const apiClient = axios.create({
  headers: {
    'x-lifi-api-key': API_KEY
  },
  timeout: 30000
});

console.log(chalk.cyan('🚀 LiFi Yield Agent v1.0.0\n'));

// Vault discovery command
program.command('vaults [filter]')
  .description('List and discover yield vaults')
  .option('-c, --chain <chainId>', 'Filter by chain ID (e.g., 8453 for Base)')
  .option('-a, --asset <symbol>', 'Filter by asset symbol (e.g., USDC)')
  .option('-p, --protocol <name>', 'Filter by protocol name (e.g., morpho-v1)')
  .option('-m, --min-tvl <usd>', 'Minimum TVL in USD')
  .option('-s, --sort <field>', 'Sort order: apy or tvl', 'apy')
  .option('-l, --limit <count>', 'Number of results', '50')
  .option('-j, --json', 'Output as JSON')
  .action(async (options: any) => {
    if (!API_KEY) {
      console.error(chalk.red('Error: LIFI_API_KEY not found in .env file'));
      console.error(chalk.yellow('Please add your API key to .env:'));
      console.error(chalk.gray('Get your API key from: https://li.fi/plans/'));
      process.exit(1);
    }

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
      const { data, total, nextCursor } = response.data as VaultResponse;

      spinner.stop();

      if (options.json) {
        console.log(JSON.stringify({ data, total, nextCursor }, null, 2));
        return;
      }

      // Display as table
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

      data.forEach((vault: Vault) => {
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
