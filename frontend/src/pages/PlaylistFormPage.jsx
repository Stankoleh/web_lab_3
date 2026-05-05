import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPlaylist, getPlaylist, updatePlaylist } from '../services/api.js';

function PlaylistFormPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);
    const [form, setForm] = useState({ name: '', description: '', isPublic: true });
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isEdit) {
            return;
        }

        const loadPlaylist = async () => {
            try {
                const data = await getPlaylist(id);
                setForm({
                    name: data.name || '',
                    description: data.description || '',
                    isPublic: Boolean(data.isPublic),
                });
            } catch (apiError) {
                setError(apiError.message);
            }
        };

        loadPlaylist();
    }, [id, isEdit]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            if (isEdit) {
                await updatePlaylist(id, form);
            } else {
                await createPlaylist(form);
            }
            navigate('/playlists');
        } catch (apiError) {
            setError(apiError.message);
        }
    };

    return (
        <div className="card">
            <h1>{isEdit ? 'edit playlist' : 'create playlist'}</h1>
            {error ? <p className="error">{error}</p> : null}
            <form onSubmit={handleSubmit}>
                <div className="form-field"><label htmlFor="playlist-name">name</label><input id="playlist-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div>
                <div className="form-field"><label htmlFor="playlist-description">description</label><textarea id="playlist-description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></div>
                <div className="form-field"><label htmlFor="playlist-visibility">visibility</label><select id="playlist-visibility" value={form.isPublic ? 'public' : 'private'} onChange={(event) => setForm({ ...form, isPublic: event.target.value === 'public' })}><option value="public">public</option><option value="private">private</option></select></div>
                <button className="button" type="submit">save</button>
            </form>
        </div>
    );
}

export default PlaylistFormPage;
