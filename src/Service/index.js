const BASE_URL = 'https://localhost:7096'; // Change to your API base URL

function getTokenFromCookies() {
    const match = document.cookie.match(new RegExp('(^| )access_token=([^;]+)'));
    return match ? match[2] : null;
}

async function request(endpoint, method = 'GET', data = null, headers = {}) {
    const token = getTokenFromCookies();
    const url = `${BASE_URL}${endpoint}`;
    const options = {
        method,
        headers: {
            ...headers,
            ...(token && { Authorization: `Bearer ${token}` })
        }
    };

    if (data) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);
    const text = await response.text();
    let parsed;
    try {
        parsed = JSON.parse(text);
    } catch {
        parsed = text;
    }
    if (!response.ok) {
        
        return Promise.reject({
            status: response.status,
            statusText: response.statusText,
            response: parsed
        });
    }
    return parsed;
}

export const API_METHODS = {
    get: (endpoint, headers = {}) => request(endpoint, 'GET', null, headers),
    post: (endpoint, data, headers = {}) => request(endpoint, 'POST', data, headers),
    put: (endpoint, data, headers = {}) => request(endpoint, 'PUT', data, headers),
    delete: (endpoint, headers = {}) => request(endpoint, 'DELETE', null, headers)
};
