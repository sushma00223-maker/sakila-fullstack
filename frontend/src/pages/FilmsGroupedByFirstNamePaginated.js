import React, { useEffect, useState } from 'react';
import Pagination from '../components/Pagination';
import { apiGet } from '../utils/api';

const FilmsGroupedByFirstNamePaginated = () => {
  const [groups, setGroups] = useState([]);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    apiGet(`/actors/films-grouped-by-firstname-paginated?first_name=PENELOPE&page=${page}`)
      .then(res => {
        // Accepts either { actors, page, hasNext, hasPrev } or { groups, ... } or array
        let actorsArr = [];
        if (Array.isArray(res)) {
          actorsArr = res;
        } else if (Array.isArray(res.actors)) {
          actorsArr = res.actors;
        } else if (Array.isArray(res.groups)) {
          actorsArr = res.groups;
        }
        setGroups(actorsArr);
        setHasNext(res.hasNext ?? false);
        setHasPrev(res.hasPrev ?? false);
      })
      .catch(() => setError('Failed to fetch grouped films'))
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
      <h2>Paginated Films Grouped by Actor Name (First Name: PENELOPE)</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      {!loading && !error && (
        <>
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
          <Pagination page={page} hasNext={hasNext} hasPrev={hasPrev} onNext={handleNext} onPrev={handlePrev} />
        </>
      )}
    </div>
  );
};

export default FilmsGroupedByFirstNamePaginated;
