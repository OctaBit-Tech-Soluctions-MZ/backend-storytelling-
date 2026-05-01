const axios = require('axios');

const api = axios.create({
    baseURL: '',
    timeout: 5000,
    headers: {
        'Content-Type': 'applications/json',
        'Authorization': `Bearer ${process.env.GEMINI_API_KEY}`
    }
});

// GET
const get = async () => {
    try {
        const response = await api.get('');
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'API error');
        }
        throw new Error('Exterbal API failed');
    }
}

// POST
const post = async (payload) => {
    try {
        const response = await api.post('', payload);
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'API error');
        }
        throw new Error('Exterbal API failed');
    }
}

module.exports = {
    get,
    post
}