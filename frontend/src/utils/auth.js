export const getStoredAuth = () => {
    const raw = localStorage.getItem('playlist-auth');
    return raw ? JSON.parse(raw) : null;
};

export const saveStoredAuth = (auth) => {
    localStorage.setItem('playlist-auth', JSON.stringify(auth));
};

export const clearStoredAuth = () => {
    localStorage.removeItem('playlist-auth');
};

export const isAdmin = (auth) => auth?.user?.role === 'admin';
