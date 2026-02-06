#!/bin/bash

# Function to kill all background processes on exit
trap "trap - SIGTERM && kill -- -$$" SIGINT SIGTERM EXIT

echo "🚀 Launching COLLEGIA System (All Services)..."

# 1. Start Real-time Service
echo "⚡ Starting Websocket Server (Port 3002)..."
cd realtime-service
npm start &
REALTIME_PID=$!
cd ..

# 2. Start AI Service
echo "🧠 Starting AI Core (Port 8000)..."
cd python-service
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --reload &
AI_PID=$!
cd ..

# 3. Start Frontend/Main Backend
echo "🌐 Starting Next.js App (Port 3000)..."
npm run dev &
NEXT_PID=$!

# Wait for all processes
wait
