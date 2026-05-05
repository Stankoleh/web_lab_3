import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api.js';

function LoginPage({ onLogin }) {
    const navigate = useNavigate();
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('admin123');
    const [error, setError] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        try {
            const auth = await login({ username, password });
            onLogin(auth);
            navigate('/users');
        } catch (apiError) {
            setError(apiError.message);
        }
    };

    return (
        <div className="login-page">
            <form className="login-card" onSubmit={handleSubmit}>
                <h1>sign in</h1>
                <div className="form-field">
                    <label htmlFor="username">username</label>
                    <input id="username" value={username} onChange={(event) => setUsername(event.target.value)} />
                </div>
                <div className="form-field">
                    <label htmlFor="password">password</label>
                    <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
                </div>
                {error ? <p className="error">{error}</p> : null}
                <button className="button" type="submit">login</button>
                <p className="small">Demo users: admin/admin123, anna/anna123, mark/mark123</p>
            </form>
        </div>
    );
}

export default LoginPage;
