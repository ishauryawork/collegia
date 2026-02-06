#!/bin/bash

echo "🚀 Starting COLLEGIA Backend Initialization..."

# 1. Install Global Next.js Dependencies
echo "📦 Installing Next.js Dependencies..."
npm install

# 2. Database Setup (Prisma + Postgres)
echo "🗄️ Setting up PostgreSQL Database..."
# Generate Prisma Client
npx prisma generate
# Push Schema to DB
npx prisma db push
# Seed Database with Demo Data
npx prisma db seed

# 3. Real-time Service Setup
echo "⚡ Setting up Real-time WebSocket Server..."
cd realtime-service
npm install
cd ..

# 4. AI Service Setup
echo "🧠 Setting up AI (Python) Service..."
cd python-service
# Check if python3 exists
if command -v python3 &> /dev/null; then
    # Create venv if it doesn't exist
    if [ ! -d "venv" ]; then
        echo "   Creating Python virtual environment..."
        python3 -m venv venv
    fi
    
    # Activate and Install
    source venv/bin/activate
    echo "   Installing Python requirements..."
    pip install -r requirements.txt
else
    echo "⚠️ Python3 not found. Skipping AI service setup."
fi
cd ..

echo "✅ All Systems Initialized!"
echo "👉 To start the servers, run: ./start_all.sh (I will create this next)"
