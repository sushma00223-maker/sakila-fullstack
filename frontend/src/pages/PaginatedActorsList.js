import React, { useEffect, useState } from 'react';
import Table from '../components/Table';
import Pagination from '../components/Pagination';
import { apiGet } from '../utils/api';
import { formatDate } from '../utils/date';
import Carousel from '../components/Carousel';

const columns = ['actor_id', 'first_name', 'last_name', 'last_update'];
const images = [
  '/logo192.png',
  '/logo512.png',
  '/favicon.ico'
];

const PaginatedActorsList = () => {
  const [actors, setActors] = useState([]);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    apiGet(`/actors/paginated?page=${page}`)
      .then(res => {
        setActors(res.actors.map(a => ({ ...a, last_update: formatDate(a.last_update) })));
        setHasNext(res.hasNext);
        setHasPrev(res.hasPrev);
      })
      .catch(() => setError('Failed to fetch actors'))
      .finally(() => setLoading(false));
  }, [page]);

  const handleNext = () => { if (hasNext) setPage(page + 1); };
  const handlePrev = () => { if (hasPrev && page > 1) setPage(page - 1); };

  return (
    <div>
      <Carousel images={images} />
      <h2>Paginated Actors List</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      {!loading && !error && (
        <>
          <Table columns={columns} data={actors} />
          <Pagination page={page} hasNext={hasNext} hasPrev={hasPrev} onNext={handleNext} onPrev={handlePrev} />
        </>
      )}
    </div>
  );
};

export default PaginatedActorsList;
