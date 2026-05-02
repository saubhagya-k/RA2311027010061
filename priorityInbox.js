// priorityInbox.js
const axios = require('axios');

const ACCESS_CODE = 'QkbpxH';  // Provided in the test instructions
const API_URL = 'http://20.207.122.201/evaluation-service/notifications';

// Priority weights
const WEIGHT = { Placement: 3, Result: 2, Event: 1 };

// Helper: parse timestamp "YYYY-MM-DD HH:MM:SS" to milliseconds
function parseTimestamp(ts) {
    return new Date(ts.replace(' ', 'T')).getTime();
}

async function getTopNotifications(n = 10) {
    // Try different authentication methods
    const methods = [
        // 1. Query param: code
        { params: { code: ACCESS_CODE }, headers: {} },
        // 2. Query param: access_code
        { params: { access_code: ACCESS_CODE }, headers: {} },
        // 3. Bearer token in header
        { params: {}, headers: { Authorization: `Bearer ${ACCESS_CODE}` } },
        // 4. No auth (original)
        { params: {}, headers: {} }
    ];

    let response = null;
    let lastError = null;

    for (const method of methods) {
        try {
            response = await axios.get(API_URL, {
                params: method.params,
                headers: method.headers,
                timeout: 5000
            });
            if (response.status === 200) break;
        } catch (err) {
            lastError = err;
            // Continue to next method
        }
    }

    if (!response || response.status !== 200) {
        console.error('Failed to fetch notifications after trying all auth methods:', lastError?.message);
        return;
    }

    const notifications = response.data.notifications;
    if (!notifications || !notifications.length) {
        console.log('No notifications found.');
        return;
    }

    // Add priority score: weight * 1e12 + timestamp (in ms)
    // This ensures weight dominates, and newer timestamps get higher score
    const withScores = notifications.map(notif => {
        const weight = WEIGHT[notif.Type] || 0;
        const recencyMs = parseTimestamp(notif.Timestamp);
        const score = weight * 1e12 + recencyMs;
        return { ...notif, score };
    });

    // Sort descending by score
    withScores.sort((a, b) => b.score - a.score);
    const topN = withScores.slice(0, n);

    // Display output
    console.log(`\n✅ Top ${n} priority notifications:\n`);
    topN.forEach((notif, idx) => {
        console.log(`${idx + 1}. [${notif.Type}] ${notif.Message} - ${notif.Timestamp} (score: ${notif.score})`);
    });

    return topN;
}

// Run the function
getTopNotifications(10);