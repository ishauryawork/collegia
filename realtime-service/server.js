require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all for prototype; restrict in prod
        methods: ["GET", "POST"]
    }
});

// Store active connections (optional, for tracking stats)
let activeUsers = 0;

io.on('connection', (socket) => {
    activeUsers++;
    console.log(`User connected: ${socket.id} | Total: ${activeUsers}`);

    // Join Room Logic (e.g., "MessUpdates", "ClassAlerts")
    socket.on('join_room', (room) => {
        socket.join(room);
        console.log(`User ${socket.id} joined room: ${room}`);
    });

    // Simulated Live Data Stream (e.g., Mess Crowd Level)
    // In a real app, this would come from IoT sensors or Admin inputs
    const crowdInterval = setInterval(() => {
        // Simulate random crowd fluctuation
        const crowdLevel = Math.floor(Math.random() * 100);
        io.to('mess_updates').emit('crowd_update', {
            percent: crowdLevel,
            status: crowdLevel > 80 ? 'HIGH' : crowdLevel > 40 ? 'MODERATE' : 'LOW',
            timestamp: new Date().toISOString()
        });
    }, 5000); // Update every 5 seconds

    socket.on('disconnect', () => {
        activeUsers--;
        clearInterval(crowdInterval);
        console.log(`User disconnected: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 3002;
server.listen(PORT, () => {
    console.log(`🚀 Real-time Server running on port ${PORT}`);
});
