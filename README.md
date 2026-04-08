# LiFi Yield Agent 🚀

Auto-earn x in y days - AI-powered yield optimization for everyone.

## 🎯 Features

- **CLI Tool** - Terminal-based interface for all yield operations
- **AI Agents** - Intelligent portfolio analysis and optimization
- **Simple Wallet** - Local, secure wallet storage (no configuration needed)
- **Auto-Optimization** - Background monitoring and automatic rebalancing
- **3-Tier UX** - Beginner, Intermediate, and Advanced user experiences

## 📦 Installation

### Prerequisites

- Node.js 18+
- npm or yarn
- LI.FI Earn API key from [https://li.fi/plans/](https://li.fi/plans/)

### Install

```bash
# Clone repository
git clone https://github.com/ritavidhata/lifi-yield-agent.git
cd lifi-yield-agent

# Install dependencies
npm install

# Build
npm run build

# Link globally (optional)
npm link
```

### Configuration

Create a `.env` file in the project root:

```env
LIFI_API_KEY=your_api_key_here
```

Get your API key from: [https://li.fi/plans/](https://li.fi/plans/)

## 💻 Usage

### Vault Discovery

```bash
# List all vaults on Base
lifi-earn vaults --chain 8453

# Sort by APY
lifi-earn vaults --chain 8453 --sort apy

# Filter by USDC
lifi-earn vaults --chain 8453 --asset USDC

# Output as JSON
lifi-earn vaults --chain 8453 --json
```

### Wallet Management

```bash
# Create new wallet
lifi-earn wallet create "My Main Wallet"

# List all wallets
lifi-earn wallet list

# Use specific wallet
lifi-earn wallet use "My Main Wallet"

# Backup wallet
lifi-earn wallet backup
```

### Portfolio Management

```bash
# Show portfolio
lifi-earn portfolio

# Get performance stats
lifi-earn history
```

### AI-Powered Features

```bash
# Intelligent search (natural language)
lifi-earn find "best USDC yield on Base"

# Portfolio analysis with recommendations
lifi-earn analyze portfolio

# Enable auto-optimization
lifi-earn auto-optimize enable

# Disable auto-optimization
lifi-earn auto-optimize disable
```

### Simple UX for Beginners

```bash
# Easy mode with simple prompts
lifi-earn easy
```

## 🏗️ Development

```bash
# Install dev dependencies
npm install --save-dev typescript @types/node eslint prettier

# Run in development mode
npm run dev

# Build
npm run build

# Run tests
npm test

# Lint
npm run lint

# Format
npm run format
```

## 🧪 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    LiFi Yield Agent System                       │
│                                                              │
│  ┌─────────────────────┐    ┌──────────────────────┐    │
│  │   CLI Interface     │    │  Local Wallet DB      │    │
│  │   (lifi-earn-cli)   │    │  (Simple Storage)      │    │
│  └──────────┬──────────┘    └──────────┬─────────────┘    │
│             │                             │                  │    │
│  ┌──────────┴──────────┐              │    │    │
│  │   LI.FI Earn API     │────────────┘    │    │
│  │   (Data + Composer)     │──────────────┘    │    │
│  └──────┬────────────┘                            │    │
│         │                            │         │    │
│  ┌──────┴────────────┐              │    │    │
│  │   AI Agent Layer      │────────────┘    │    │
│  │   (Claude + OpenAI)                │         │    │
│  └──────┬────────────┘                            │    │
│             │                            │         │    │
│  ┌──────┴────────────┐              │    │    │
│  │   User Interface      │────────────┘    │    │
│  │   (3-Level Prompts)                  │         │    │
│  └──────────────────────┘                            │    │
└─────────────────────────────────────────────────────────────────────┘
```

## 📊 Tech Stack

- **Runtime:** Node.js 18+
- **Language:** TypeScript 5.0
- **CLI Framework:** Commander.js
- **HTTP Client:** Axios
- **Terminal UI:** Chalk (colors), Ora (spinners), CLI Table 3
- **Configuration:** Dotenv
- **Testing:** Jest

## 🚧 Roadmap

### v1.0 (Hackathon)

- [x] Core CLI commands (vaults, deposit, portfolio)
- [x] Simple wallet system
- [ ] AI agents (Claude + OpenAI)
- [ ] Auto-optimization daemon
- [ ] 3-tier UX prompts
- [ ] Comprehensive documentation
- [ ] Unit tests

### v1.1 (Post-Hackathon)

- [ ] Web dashboard (React + shadcn/ui)
- [ ] Mobile app (React Native)
- [ ] Telegram/Discord bot
- [ ] Premium features
- [ ] Enterprise licenses

## 📝 License

MIT License - see [LICENSE](LICENSE) file

## 👥 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📞 Support

- GitHub Issues: [https://github.com/ritavidhata/lifi-yield-agent/issues](https://github.com/ritavidhata/lifi-yield-agent/issues)
- Documentation: [Full API docs](https://docs.li.fi/earn/overview)
- LI.FI Community: [Telegram](https://t.me/lifibuilders)

## 🏆 Acknowledgments

Built with:
- [LI.FI Earn API](https://docs.li.fi/earn/overview) - Yield discovery and execution
- [Commander.js](https://github.com/tj/commander.js) - CLI framework
- [Axios](https://github.com/axios/axios) - HTTP client
- [Chalk](https://github.com/chalk/chalk) - Terminal colors

---

**Built for LI.FI DeFi Mullet Hackathon #1: Builder Edition** 💰🚀
