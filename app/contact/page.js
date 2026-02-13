export default function ContactPage() {
  return (
    <main className="container py-5">
      <h2>
        <i className="bi bi-envelope me-2"></i>Hubungi Kami
      </h2>
      <hr />
      <div className="row">
        <div className="col-md-6">
          <form className="card p-4 shadow-sm">
            <div className="mb-3">
              <label className="form-label">Nama</label>
              <input
                type="text"
                className="form-control"
                placeholder="Nama Anda"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Pesan</label>
              <textarea className="form-control" rows="3"></textarea>
            </div>
            <button className="btn btn-primary w-100">Kirim Pesan</button>
          </form>
        </div>
      </div>
    </main>
  );
}
