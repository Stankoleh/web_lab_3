import React, { useMemo, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import NotificationCenter from './components/NotificationCenter.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import EditUserPage from './pages/EditUserPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import PlaylistDetailsPage from './pages/PlaylistDetailsPage.jsx';
import PlaylistFormPage from './pages/PlaylistFormPage.jsx';
import PlaylistsPage from './pages/PlaylistsPage.jsx';
import UserDetailsPage from './pages/UserDetailsPage.jsx';
import UsersPage from './pages/UsersPage.jsx';
import { clearStoredAuth, getStoredAuth, saveStoredAuth } from './utils/auth.js';

function App() {
    const [auth, setAuth] = useState(getStoredAuth());
    const [notifications, setNotifications] = useState([]);

    const pushNotification = (title, message) => {
        setNotifications((current) => ([{
            id: Date.now() + Math.random(),
            title,
            message,
        }, ...current].slice(0, 5)));
    };

    const handleLogin = (nextAuth) => {
        saveStoredAuth(nextAuth);
        setAuth(nextAuth);
        pushNotification('login', `Logged in as ${nextAuth.user.username}`);
    };

    const handleLogout = () => {
        clearStoredAuth();
        setAuth(null);
        setNotifications([]);
    };

    const protectedLayout = useMemo(() => (
        <Layout auth={auth} onLogout={handleLogout}>
            <NotificationCenter notifications={notifications} />
            <Routes>
                <Route path="/users" element={<UsersPage auth={auth} />} />
                <Route path="/users/:id" element={<UserDetailsPage auth={auth} />} />
                <Route path="/users/:id/edit" element={<EditUserPage auth={auth} />} />
                <Route path="/playlists" element={<PlaylistsPage auth={auth} />} />
                <Route path="/playlists/new" element={<PlaylistFormPage auth={auth} />} />
                <Route path="/playlists/:id" element={<PlaylistDetailsPage auth={auth} />} />
                <Route path="/playlists/:id/edit" element={<PlaylistFormPage auth={auth} />} />
                <Route path="*" element={<Navigate to="/users" replace />} />
            </Routes>
        </Layout>
    ), [auth, notifications]);

    return (
        <Routes>
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route
                path="/*"
                element={(
                    <ProtectedRoute isAllowed={Boolean(auth)}>
                        {protectedLayout}
                    </ProtectedRoute>
                )}
            />
        </Routes>
    );
}

export default App;
