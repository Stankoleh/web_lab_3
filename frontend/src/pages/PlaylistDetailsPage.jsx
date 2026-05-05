import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { addTrack, getPlaylist } from '../services/api.js';

function PlaylistDetailsPage() {
    const { id } = useParams();
    const [playlist, setPlaylist] = useState(null);
    const [track, setTrack] = useState({ title: '', artist: '', url: '' });
    const [error, setError] = useState('');

    const loadPlaylist = async () => {
        try {
            setPlaylist(await getPlaylist(id));
        } catch (apiError) {
            setError(apiError.message);
        }
    };

    useEffect(() => {
        loadPlaylist();
    }, [id]);

    const handleAddTrack = async (event) => {
        event.preventDefault();

        try {
            await addTrack(id, track);
            setTrack({ title: '', artist: '', url: '' });
            loadPlaylist();
        } catch (apiError) {
            setError(apiError.message);
        }
    };

    if (error) {
        return <div className="notification error">{error}</div>;
    }

    if (!playlist) {
        return <div className="card">Loading...</div>;
    }

    return (
        <div className="grid grid--two">
            <section className="card">
                <h1>{playlist.name}</h1>
                <p>{playlist.description}</p>
                <p>
                    <span className={`badge ${playlist.isPublic ? 'badge--public' : 'badge--private'}`}>
                        {playlist.isPublic ? 'public' : 'private'}
                    </span>
                </p>
                <p className="small">owner: {playlist.ownerUsername}</p>
                <ul className="track-list">
                    {playlist.tracks.map((item) => (
                        <li key={item.id}>
                            <span>{item.title} — {item.artist}</span>
                            <span>{item.url || 'no link'}</span>
                        </li>
                    ))}
                </ul>
            </section>
            <section className="card">
                <h2>add track</h2>
                <form onSubmit={handleAddTrack}>
                    <div className="form-field"><label htmlFor="track-title">title</label><input id="track-title" value={track.title} onChange={(event) => setTrack({ ...track, title: event.target.value })} /></div>
                    <div className="form-field"><label htmlFor="track-artist">artist</label><input id="track-artist" value={track.artist} onChange={(event) => setTrack({ ...track, artist: event.target.value })} /></div>
                    <div className="form-field"><label htmlFor="track-url">url</label><input id="track-url" value={track.url} onChange={(event) => setTrack({ ...track, url: event.target.value })} /></div>
                    <button className="button" type="submit">add</button>
                </form>
                <p className="small">Public playlists can be edited by every authenticated user.</p>
            </section>
        </div>
    );
}

export default PlaylistDetailsPage;
