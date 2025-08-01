import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav style={{ padding: '10px', background: '#eee' }}>
    <Link to="/">Dashboard</Link> | <Link to="/register">Register</Link> | <Link to="/login">Login</Link>
  </nav>
);

export default Navbar;

