import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import FilmsByActor from './pages/FilmsByActor';
import FilmsByFirstName from './pages/FilmsByFirstName';
import FilmsByFirstNamePaginated from './pages/FilmsByFirstNamePaginated';
import FilmsGroupedByFirstName from './pages/FilmsGroupedByFirstName';
import FilmsGroupedByFirstNamePaginated from './pages/FilmsGroupedByFirstNamePaginated';
import SearchActorFilms from './pages/SearchActorFilms';
import UpdateFilmDescription from './pages/UpdateFilmDescription';
import ImageUpload from './pages/ImageUpload';
import PaginatedActorsList from './pages/PaginatedActorsList';
import AddFilmToActor from './pages/AddFilmToActor';
import UpdateActorDetails from './pages/UpdateActorDetails';
import ExcelUploadMerge from './pages/ExcelUploadMerge';

const AppRouter = () => (
  <Router>
    <Navbar />
    <Routes>
      <Route path='/' element={<div>Home</div>} />
      <Route path='/films-by-actor' element={<FilmsByActor />} />
      <Route path='/films-by-firstname' element={<FilmsByFirstName />} />
      <Route path='/films-by-firstname-paginated' element={<FilmsByFirstNamePaginated />} />
      <Route path='/films-grouped-by-firstname' element={<FilmsGroupedByFirstName />} />
      <Route path='/films-grouped-by-firstname-paginated' element={<FilmsGroupedByFirstNamePaginated />} />
      <Route path='/search-actor-films' element={<SearchActorFilms />} />
      <Route path='/update-film-description' element={<UpdateFilmDescription />} />
      <Route path='/image-upload' element={<ImageUpload />} />
      <Route path='/paginated-actors-list' element={<PaginatedActorsList />} />
      <Route path='/add-film-to-actor' element={<AddFilmToActor />} />
      <Route path='/update-actor-details' element={<UpdateActorDetails />} />
      <Route path='/excel-upload-merge' element={<ExcelUploadMerge />} />
    </Routes>
  </Router>
);

export default AppRouter;
