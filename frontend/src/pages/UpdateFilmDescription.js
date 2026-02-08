import React, { useState } from 'react';
import { apiPost } from '../utils/api';

const UpdateFilmDescription = () => {
  const [filmId, setFilmId] = useState('');
  const [description, setDescription] = useState('');
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await apiPost(`/films/${filmId}/description`, { description });
      setSuccess('Description updated!');
    } catch {
      setError('Failed to update description.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Update Film Description</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" placeholder="Film ID" value={filmId} onChange={e => setFilmId(e.target.value)} required style={{marginRight:8}} />
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required style={{marginRight:8}} />
        <button type="submit" disabled={loading}>Update</button>
      </form>
      {success && <div style={{color:'green',marginTop:8}}>{success}</div>}
      {error && <div style={{color:'red',marginTop:8}}>{error}</div>}
    </div>
  );
};

export default UpdateFilmDescription;
