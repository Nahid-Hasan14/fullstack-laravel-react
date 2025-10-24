import React from 'react'
import AppRoutes from './routes/AppRoutes'
import { Link } from 'react-router-dom'

export default function App() {
  return (
    <div>
     <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">SoftSsit CRUD</Link>
          <div>
            <Link className="btn btn-outline-light me-2" to="/">
              🏠 Home
            </Link>
            <Link className="btn btn-success" to="/add-product">
              ➕ Add Product
            </Link>
          </div>
        </div>
      </nav>
      
      <AppRoutes />
    </div>
  )
}
