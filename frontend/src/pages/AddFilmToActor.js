import React, { useState } from 'react';
import { apiPost } from '../utils/api';

const AddFilmToActor = () => {
  const [actorId, setActorId] = useState('');
  const [filmId, setFilmId] = useState('');
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await apiPost(`/actors/${actorId}/add-film`, { film_id: filmId });
      setSuccess('Film added to actor successfully!');
    } catch {
      setError('Failed to add film to actor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Add Film to Actor</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" placeholder="Actor ID" value={actorId} onChange={e => setActorId(e.target.value)} required style={{marginRight:8}} />
        <input type="number" placeholder="Film ID" value={filmId} onChange={e => setFilmId(e.target.value)} required style={{marginRight:8}} />
        <button type="submit" disabled={loading}>Add</button>
      </form>
      {success && <div style={{color:'green',marginTop:8}}>{success}</div>}
      {error && <div style={{color:'red',marginTop:8}}>{error}</div>}
    </div>
  );
};

export default AddFilmToActor;
