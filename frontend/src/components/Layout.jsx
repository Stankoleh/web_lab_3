import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Layout({ auth, onLogout, children }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <div className="app-shell">
            <aside className="sidebar">
                <div className="sidebar__brand">playlist service</div>
                <div className="small">{auth?.user?.username} ({auth?.user?.role})</div>
                <nav style={{ marginTop: '20px' }}>
                    <Link className="sidebar__link" to="/users">users</Link>
                    <Link className="sidebar__link" to="/playlists">playlists</Link>
                    <Link className="sidebar__link" to="/playlists/new">create playlist</Link>
                    <button className="button button--ghost" type="button" onClick={handleLogout}>logout</button>
                </nav>
            </aside>
            <main className="content">{children}</main>
        </div>
    );
}

export default Layout;
