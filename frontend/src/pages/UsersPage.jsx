import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUser, deleteUser, getUsers } from '../services/api.js';
import { isAdmin } from '../utils/auth.js';

function UsersPage({ auth }) {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');
    const [form, setForm] = useState({ username: '', password: '', role: 'regular' });

    const loadUsers = async () => {
        try {
            setUsers(await getUsers());
        } catch (apiError) {
            setError(apiError.message);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleCreate = async (event) => {
        event.preventDefault();
        setError('');

        try {
            await createUser(form);
            setForm({ username: '', password: '', role: 'regular' });
            loadUsers();
        } catch (apiError) {
            setError(apiError.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteUser(id);
            loadUsers();
        } catch (apiError) {
            setError(apiError.message);
        }
    };

    return (
        <div>
            <div className="toolbar">
                <h1>users listing</h1>
                <div className="small">Lab 3 requirement: login/logout, roles, users listing, CRUD</div>
            </div>
            {error ? <div className="notification error">{error}</div> : null}
            <div className="grid grid--two">
                <div className="card">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>username</th>
                                <th>role</th>
                                <th>actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.username}</td>
                                    <td>{user.role}</td>
                                    <td>
                                        <div className="button-row">
                                            <button className="button button--secondary" type="button" onClick={() => navigate(`/users/${user.id}`)}>view</button>
                                            <button className="button" type="button" onClick={() => navigate(`/users/${user.id}/edit`)}>edit</button>
                                            {isAdmin(auth) ? <button className="button button--danger" type="button" onClick={() => handleDelete(user.id)}>delete</button> : null}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="card">
                    <h2>create user dialog</h2>
                    {isAdmin(auth) ? (
                        <form onSubmit={handleCreate}>
                            <div className="form-field"><label htmlFor="new-username">username</label><input id="new-username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} /></div>
                            <div className="form-field"><label htmlFor="new-password">password</label><input id="new-password" value={form.password} type="password" onChange={(event) => setForm({ ...form, password: event.target.value })} /></div>
                            <div className="form-field"><label htmlFor="new-role">role</label><select id="new-role" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}><option value="admin">admin</option><option value="regular">regular</option></select></div>
                            <button className="button" type="submit">ok</button>
                        </form>
                    ) : (
                        <p className="small">Only admin can create users.</p>
                    )}
                    <p className="small"><Link to="/playlists">Go to playlist functionality</Link></p>
                </div>
            </div>
        </div>
    );
}

export default UsersPage;
