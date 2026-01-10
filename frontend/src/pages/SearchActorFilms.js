
import React, { useState } from 'react';
import Table from '../components/Table';
import { apiGet } from '../utils/api';

const columns = ['film_id', 'title', 'release_year', 'rating'];

const SearchActorFilms = () => {
  const [name, setName] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSearched(true);
    setResults([]);
    try {
      const res = await apiGet(`/actors/search-films?name=${encodeURIComponent(name)}`);
      if (Array.isArray(res) && res.length > 0 && res[0].films) {
        setResults(res);
      } else {
        setError('Actor not present.');
      }
    } catch {
      setError('Error fetching films.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Search Films by Actor Name</h2>
      <form onSubmit={handleSubmit} style={{marginBottom:20}}>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter actor name (first or last)"
          style={{padding:'8px',fontSize:'1em',borderRadius:4,border:'1px solid #bbb',marginRight:8}}
          required
        />
        <button type="submit" style={{padding:'8px 16px',background:'#1976d2',color:'#fff',border:'none',borderRadius:4,fontWeight:'bold'}}>Search</button>
      </form>
      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      {!loading && results.length > 0 && (
        <div>
          {results.map((actor, idx) => (
            <div key={idx} style={{marginBottom:32}}>
              <div style={{fontWeight:'bold',marginBottom:8}}>{actor.actor}</div>
              <Table columns={columns} data={actor.films} />
            </div>
          ))}
        </div>
      )}
      {searched && !loading && !error && results.length === 0 && (
        <div>Actor not present.</div>
      )}
    </div>
  );
};

export default SearchActorFilms;
