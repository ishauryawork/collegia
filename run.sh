#!/bin/bash
echo "🚀 Starting Project Nexus..."

# Navigate to script directory to ensure we are in 'nexus'
cd "$(dirname "$0")"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Run dev server
echo "✅ Starting development server..."
npm run dev
