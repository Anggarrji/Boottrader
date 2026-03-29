const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// In-memory storage (gunakan database untuk production)
const trackingSessions = new Map();
const locationHistory = new Map();

// Routes

// Get home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'location-tracker.html'));
});

// Create new tracking session
app.post('/api/tracking/create', (req, res) => {
    const sessionId = uuidv4().split('-')[0]; // Shorter ID
    const session = {
        id: sessionId,
        createdAt: new Date().toISOString(),
        active: true,
        currentLocation: null,
        lastUpdate: null
    };

    trackingSessions.set(sessionId, session);
    locationHistory.set(sessionId, []);

    res.json({
        success: true,
        sessionId: sessionId,
        trackingUrl: `${req.protocol}://${req.get('host')}/?track=${sessionId}`
    });
});

// Update location for a session
app.post('/api/tracking/:sessionId/location', (req, res) => {
    const { sessionId } = req.params;
    const { latitude, longitude, accuracy, timestamp } = req.body;

    if (!trackingSessions.has(sessionId)) {
        return res.status(404).json({
            success: false,
            error: 'Session not found'
        });
    }

    const session = trackingSessions.get(sessionId);
    const locationData = {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        accuracy: parseFloat(accuracy),
        timestamp: timestamp || new Date().toISOString()
    };

    // Update current location
    session.currentLocation = locationData;
    session.lastUpdate = locationData.timestamp;

    // Add to history
    const history = locationHistory.get(sessionId);
    history.push(locationData);

    // Keep only last 100 locations
    if (history.length > 100) {
        history.shift();
    }

    trackingSessions.set(sessionId, session);
    locationHistory.set(sessionId, history);

    res.json({
        success: true,
        message: 'Location updated'
    });
});

// Get tracking session info
app.get('/api/tracking/:sessionId', (req, res) => {
    const { sessionId } = req.params;

    if (!trackingSessions.has(sessionId)) {
        return res.status(404).json({
            success: false,
            error: 'Session not found'
        });
    }

    const session = trackingSessions.get(sessionId);
    const history = locationHistory.get(sessionId);

    res.json({
        success: true,
        session: session,
        history: history
    });
});

// Stop tracking session
app.post('/api/tracking/:sessionId/stop', (req, res) => {
    const { sessionId } = req.params;

    if (!trackingSessions.has(sessionId)) {
        return res.status(404).json({
            success: false,
            error: 'Session not found'
        });
    }

    const session = trackingSessions.get(sessionId);
    session.active = false;
    trackingSessions.set(sessionId, session);

    res.json({
        success: true,
        message: 'Tracking stopped'
    });
});

// Get all active sessions (for admin/monitoring)
app.get('/api/tracking/all', (req, res) => {
    const sessions = Array.from(trackingSessions.values());
    res.json({
        success: true,
        count: sessions.length,
        sessions: sessions
    });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        activeSessions: trackingSessions.size
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Location Tracking Server running on port ${PORT}`);
    console.log(`📍 Access the app at: http://localhost:${PORT}`);
    console.log(`🔧 API Health check: http://localhost:${PORT}/api/health`);
});

// Cleanup old sessions every hour
setInterval(() => {
    const oneHourAgo = Date.now() - (60 * 60 * 1000);
    let cleanedCount = 0;

    for (const [sessionId, session] of trackingSessions.entries()) {
        const sessionTime = new Date(session.createdAt).getTime();
        if (!session.active && sessionTime < oneHourAgo) {
            trackingSessions.delete(sessionId);
            locationHistory.delete(sessionId);
            cleanedCount++;
        }
    }

    if (cleanedCount > 0) {
        console.log(`🧹 Cleaned ${cleanedCount} old sessions`);
    }
}, 60 * 60 * 1000);
