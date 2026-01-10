import React, { useEffect, useState } from 'react';
import Table from '../components/Table';
import Pagination from '../components/Pagination';
import { apiGet } from '../utils/api';

const columns = ['first_name', 'last_name', 'film_id', 'title', 'release_year', 'rating'];

const FilmsByFirstNamePaginated = () => {
  const [films, setFilms] = useState([]);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    apiGet(`/actors/films-by-firstname-paginated?first_name=PENELOPE&page=${page}`)
      .then(res => {
        setFilms(res.films || res); // handle if response is array or {films, page, hasNext, hasPrev}
        setHasNext(res.hasNext ?? false);
        setHasPrev(res.hasPrev ?? false);
      })
      .catch(err => setError('Failed to fetch films'))
      .finally(() => setLoading(false));
  }, [page]);

  const handleNext = () => {
    if (hasNext) setPage(page + 1);
  };
  const handlePrev = () => {
    if (hasPrev && page > 1) setPage(page - 1);
  };

  return (
    <div>
      <h2>Paginated Films of Actors with First Name 'PENELOPE'</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      {!loading && !error && (
        <>
          <Table columns={columns} data={films} />
          <Pagination page={page} hasNext={hasNext} hasPrev={hasPrev} onNext={handleNext} onPrev={handlePrev} />
        </>
      )}
    </div>
  );
};

export default FilmsByFirstNamePaginated;
