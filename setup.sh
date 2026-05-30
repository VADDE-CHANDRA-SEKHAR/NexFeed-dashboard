#!/bin/bash
set -e

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║   NexFeed — Setup & Launch               ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# Check Node
if ! command -v node &> /dev/null; then
  echo "❌  Node.js not found. Install from https://nodejs.org (v18+)"
  exit 1
fi

NODE_VER=$(node -v | cut -d. -f1 | tr -d 'v')
if [ "$NODE_VER" -lt 18 ]; then
  echo "❌  Node.js v18+ required (found $(node -v))"
  exit 1
fi

echo "✅  Node $(node -v) detected"
echo ""

# Install dependencies
echo "📦  Installing dependencies..."
npm install --legacy-peer-deps

# Copy .env if missing
if [ ! -f .env.local ]; then
  cp .env.local.example .env.local
  echo "📄  Created .env.local (add API keys anytime — app works without them)"
fi

echo ""
echo "🚀  Starting NexFeed on http://localhost:3000"
echo "    Press Ctrl+C to stop"
echo ""
npm run dev
