import { Link } from "react-router-dom";


function Home() {
  return (
    <>
     

      <div className="container text-center mt-5">
       <h1 className="display-3 fw-bold text-primary">
  📚 BookStore Management System
</h1>

<p className="lead text-secondary mt-3">
  Manage books securely with JWT Authentication, Role-Based Access Control,
  and a complete MERN Stack application.
</p>

<p className="text-muted">
  Built using React, Node.js, Express.js and MongoDB.
</p>

        <div className="mt-4">
          <Link to="/login" className="btn btn-primary btn-lg me-3">
            Login
          </Link>

          <Link to="/register" className="btn btn-outline-primary btn-lg">
            Register
          </Link>
        </div>


        <div className="row mt-5">

  <div className="col-md-6 mb-4">
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h4>🔐 Authentication</h4>
        <p>
          Secure login and registration using JWT authentication.
        </p>
      </div>
    </div>
  </div>

  <div className="col-md-6 mb-4">
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h4>📚 Book Management</h4>
        <p>
          Create, update and delete books with admin privileges.
        </p>
      </div>
    </div>
  </div>

  <div className="col-md-6 mb-4">
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h4>👤 Role Based Access</h4>
        <p>
          Different permissions for Admin and User accounts.
        </p>
      </div>
    </div>
  </div>

  <div className="col-md-6 mb-4">
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h4>⚡ MERN Stack</h4>
        <p>
          Built using MongoDB, Express, React and Node.js.
        </p>
      </div>
    </div>
  </div>

</div> //row

<footer className="bg-light border-top mt-5 py-4">
  <div className="container text-center">
    <p className="mb-1">
      © 2026 BookStore Management System
    </p>

    <small className="text-muted">
      Built with React, Bootstrap, Node.js, Express.js and MongoDB
    </small>
  </div>
</footer>
      </div>
    </>
  );
}

export default Home;