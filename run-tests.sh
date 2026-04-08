#!/bin/bash

echo "======================================"
echo "Testing LiFi Yield Agent CLI"
echo "======================================"
echo ""

echo "Test 1: Base vaults (limit 3)"
echo "----------------------------------------"
node dist/cli.js vaults --chain 8453 --limit 3
echo ""

echo "Test 2: Ethereum vaults (limit 2)"
echo "----------------------------------------"
node dist/cli.js vaults --chain 1 --limit 2
echo ""

echo "Test 3: JSON output (limit 1)"
echo "----------------------------------------"
node dist/cli.js vaults --json --limit 1
echo ""

echo "Test 4: Help command"
echo "----------------------------------------"
node dist/cli.js --help
echo ""

echo "======================================"
echo "✓ All CLI tests completed!"
echo "======================================"
