import React, { useEffect, useState } from 'react';
import { apiGet } from '../utils/api';

const FilmsGroupedByFirstName = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiGet('/actors/films-grouped-by-firstname?first_name=PENELOPE')
      .then(setGroups)
      .catch(() => setError('Failed to fetch grouped films'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2>Films Grouped by Actor Name (First Name: PENELOPE)</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      {!loading && !error && (
        <div style={{display:'flex',flexWrap:'wrap',gap:'16px'}}>
          {groups.map((actor, idx) => (
            <div key={idx} style={{background:'#f9f9f9',border:'1px solid #ddd',borderRadius:8,padding:16,minWidth:220}}>
              <div style={{fontWeight:'bold',marginBottom:8}}>Name: {actor.name}</div>
              {actor.films.map((title, i) => (
                <div key={i} style={{marginLeft:12}}>Title: {title}</div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilmsGroupedByFirstName;
