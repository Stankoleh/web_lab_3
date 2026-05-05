const API_URL = 'http://localhost:3001/api';

const request = async (path, options = {}) => {
    const rawAuth = localStorage.getItem('playlist-auth');
    const auth = rawAuth ? JSON.parse(rawAuth) : null;
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (auth?.token) {
        headers.Authorization = `Token ${auth.token}`;
    }

    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const data = await response.json().catch(() => ({ message: 'Request failed' }));
        throw new Error(data.message || 'Request failed');
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
};

export const login = (payload) => request('/login/', { method: 'POST', body: JSON.stringify(payload) });
export const getUsers = () => request('/users/');
export const getUser = (id) => request(`/users/${id}/`);
export const createUser = (payload) => request('/users/', { method: 'POST', body: JSON.stringify(payload) });
export const updateUser = (id, payload) => request(`/users/${id}/`, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteUser = (id) => request(`/users/${id}/`, { method: 'DELETE' });
export const getPlaylists = () => request('/playlists/');
export const getPlaylist = (id) => request(`/playlists/${id}/`);
export const createPlaylist = (payload) => request('/playlists/', { method: 'POST', body: JSON.stringify(payload) });
export const updatePlaylist = (id, payload) => request(`/playlists/${id}/`, { method: 'PUT', body: JSON.stringify(payload) });
export const deletePlaylist = (id) => request(`/playlists/${id}/`, { method: 'DELETE' });
export const addTrack = (id, payload) => request(`/playlists/${id}/tracks/`, { method: 'POST', body: JSON.stringify(payload) });
