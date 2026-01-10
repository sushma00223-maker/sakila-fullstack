import React, { useEffect, useState } from 'react';
import Table from '../components/Table';
import { apiGet } from '../utils/api';

const columns = ['film_id', 'title', 'release_year', 'rating'];

const FilmsByActor = () => {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiGet('/actors/films?first_name=PENELOPE&last_name=CRONYN')
      .then(setFilms)
      .catch(err => setError('Failed to fetch films'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2>Films of PENELOPE CRONYN</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      {!loading && !error && (
        <Table columns={columns} data={films} />
      )}
    </div>
  );
};

export default FilmsByActor;
