export const UserList = ({ users, loading }) => {
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Menghubungi Server...</p>
      </div>
    );
  }

  return (
    <div className="row">
      {users.map((user) => (
        <div className="col-md-4 mb-3" key={user.id}>
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-primary">
                <i className="bi bi-person-fill"></i> {user.name}
              </h5>
              <h6 className="card-subtitle mb-2 text-muted small">
                {user.email}
              </h6>
              <p className="card-text">
                <i className="bi bi-geo-alt-fill text-danger"></i>{" "}
                {user.address.city}
              </p>
            </div>
            <div className="card-footer bg-transparent border-0">
              <button className="btn btn-outline-primary btn-sm w-100">
                Detail
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
