import React from 'react';
import { Link } from 'react-router-dom';

const navStyle = {
  padding: '1em',
  background: '#1976d2',
  marginBottom: '1em',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px',
};
const linkStyle = {
  color: '#fff',
  textDecoration: 'none',
  fontWeight: 'bold',
  padding: '6px 12px',
  borderRadius: '4px',
  background: '#1565c0',
  transition: 'background 0.2s',
};

const Navbar = () => (
  <nav style={navStyle}>
    <Link style={linkStyle} to='/'>Home</Link>
    <Link style={linkStyle} to='/films-by-actor'>Films By Actor</Link>
    <Link style={linkStyle} to='/films-by-firstname'>Films By First Name</Link>
    <Link style={linkStyle} to='/films-by-firstname-paginated'>Films By First Name Paginated</Link>
    <Link style={linkStyle} to='/films-grouped-by-firstname'>Films Grouped By First Name</Link>
    <Link style={linkStyle} to='/films-grouped-by-firstname-paginated'>Films Grouped By First Name Paginated</Link>
    <Link style={linkStyle} to='/search-actor-films'>Search Actor Films</Link>
    <Link style={linkStyle} to='/update-film-description'>Update Film Description</Link>
    <Link style={linkStyle} to='/image-upload'>Image Upload</Link>
    <Link style={linkStyle} to='/paginated-actors-list'>Paginated Actors List</Link>
    <Link style={linkStyle} to='/add-film-to-actor'>Add Film To Actor</Link>
    <Link style={linkStyle} to='/update-actor-details'>Update Actor Details</Link>
    <Link style={linkStyle} to='/excel-upload-merge'>Excel Upload/Merge</Link>
  </nav>
);

export default Navbar;
