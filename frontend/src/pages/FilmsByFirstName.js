import React, { useEffect, useState } from 'react';
import Table from '../components/Table';
import { apiGet } from '../utils/api';

const columns = ['first_name', 'last_name', 'film_id', 'title', 'release_year', 'rating'];

const FilmsByFirstName = () => {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiGet('/actors/films-by-firstname?first_name=PENELOPE')
      .then(setFilms)
      .catch(err => setError('Failed to fetch films'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2>Films of Actors with First Name 'PENELOPE'</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      {!loading && !error && (
        <Table columns={columns} data={films} />
      )}
    </div>
  );
};

export default FilmsByFirstName;
