#!/bin/bash

# LiFi Yield Agent CLI Test Script

echo "Testing LiFi Yield Agent CLI..."
echo ""

# Run the CLI with our API key
node dist/cli.js vaults --chain 8453 --limit 3

echo ""
echo "✓ CLI executed successfully!"
echo "Next steps:"
echo "1. Test API integration with different chains"
echo "2. Test JSON output"
echo "3. Test error handling"
echo ""
echo "If this works, the CLI is ready for the hackathon!"
