const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

// Allow websites to communicate with this API
app.use(cors());
app.use(express.json());

// --- HOME ROUTE ---
// If someone visits your Render URL, they will see this message.
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'OmniRoute Clone is live and running!',
        endpoints: {
            chat: '/v1/chat/completions (POST)'
        }
    });
});

// --- API ROUTER ROUTE ---
// This mimics the OpenAI API format so you can use it in frontend apps
app.post('/v1/chat/completions', async (req, res) => {
    try {
        // Get the API key from Render's Environment Variables
        const apiKey = process.env.API_KEY;
        
        if (!apiKey) {
            return res.status(500).json({ error: 'API_KEY environment variable is missing on the server.' });
        }

        // Route the request to the actual API (e.g., OpenAI)
        const response = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            req.body, // Pass along the user's request
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        // Send the API response back to the user
        res.status(200).json(response.data);

    } catch (error) {
        // If there is an error, send it back to the frontend
        res.status(error.response?.status || 500).json({
            error: error.response?.data || { message: "An unknown error occurred on the server." }
        });
    }
});

// --- START SERVER ---
// This is the magic code that makes it work on Render.com instead of localhost
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`OmniRoute server is running on port ${PORT}`);
});
