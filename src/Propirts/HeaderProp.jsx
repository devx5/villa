import React from 'react'
import { Link } from 'react-router'
function HeaderProp() {
  return (
    <div>
      <div className="page-heading header-text">
  <div className="container">
    <div className="row">
      <div className="col-lg-12">
        <span className="breadcrumb">
          <Link to="/">Home</Link> <Link to="/properties">/ Properties</Link>
        </span>
        <h3>Properties</h3>
      </div>
    </div>
  </div>
</div>

    </div>
  )
}

export default HeaderProp
