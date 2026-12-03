import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">

      <Link className="navbar-brand fw-bold" to="/">
        Random User Generator
      </Link>

      <div className="ms-auto">
        <Link to="/" className="btn btn-light me-2">
          Home
        </Link>

        <Link to="/saved" className="btn btn-warning">
          Saved Profiles
        </Link>
      </div>

    </nav>
  )
}

export default Header
