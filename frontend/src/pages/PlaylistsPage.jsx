import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deletePlaylist, getPlaylists } from '../services/api.js';
import { isAdmin } from '../utils/auth.js';

function PlaylistsPage({ auth }) {
    const navigate = useNavigate();
    const [playlists, setPlaylists] = useState([]);
    const [tab, setTab] = useState('all');
    const [error, setError] = useState('');

    const loadPlaylists = async () => {
        try {
            setPlaylists(await getPlaylists());
        } catch (apiError) {
            setError(apiError.message);
        }
    };

    useEffect(() => {
        loadPlaylists();
    }, []);

    const filteredPlaylists = useMemo(() => {
        if (tab === 'public') {
            return playlists.filter((playlist) => playlist.isPublic);
        }

        if (tab === 'private') {
            return playlists.filter((playlist) => !playlist.isPublic);
        }

        return playlists;
    }, [playlists, tab]);

    const handleDelete = async (id) => {
        try {
            await deletePlaylist(id);
            loadPlaylists();
        } catch (apiError) {
            setError(apiError.message);
        }
    };

    const canManagePlaylist = (playlist) => isAdmin(auth) || playlist.ownerId === auth?.user?.id || playlist.isPublic;

    return (
        <div>
            <div className="toolbar">
                <h1>playlists</h1>
                <button className="button" type="button" onClick={() => navigate('/playlists/new')}>create playlist</button>
            </div>
            {error ? <div className="notification error">{error}</div> : null}
            <div className="tabs">
                <button className="button button--ghost" type="button" onClick={() => setTab('all')}>all</button>
                <button className="button button--ghost" type="button" onClick={() => setTab('public')}>public</button>
                <button className="button button--ghost" type="button" onClick={() => setTab('private')}>private</button>
            </div>
            <div className="grid grid--two">
                {filteredPlaylists.map((playlist) => (
                    <article className="card" key={playlist.id}>
                        <h2>{playlist.name}</h2>
                        <p>{playlist.description}</p>
                        <p>
                            <span className={`badge ${playlist.isPublic ? 'badge--public' : 'badge--private'}`}>
                                {playlist.isPublic ? 'public' : 'private'}
                            </span>
                        </p>
                        <p className="small">owner: {playlist.ownerUsername}</p>
                        <p className="small">tracks: {playlist.tracks.length}</p>
                        <div className="button-row">
                            <button className="button button--secondary" type="button" onClick={() => navigate(`/playlists/${playlist.id}`)}>open</button>
                            {canManagePlaylist(playlist) ? <button className="button" type="button" onClick={() => navigate(`/playlists/${playlist.id}/edit`)}>edit</button> : null}
                            {canManagePlaylist(playlist) ? <button className="button button--danger" type="button" onClick={() => handleDelete(playlist.id)}>delete</button> : null}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}

export default PlaylistsPage;
