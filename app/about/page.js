export default function AboutPage() {
  return (
    <main className="container py-5">
      <h2>
        <i className="bi bi-info-circle me-2"></i>Tentang Kami
      </h2>
      <hr />
      <p className="lead">
        Kami menggunakan arsitektur MVC dan Next.js untuk membangun aplikasi
        ini.
      </p>
      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card p-3 shadow-sm">
            <h5>Visi</h5>
            <p>Memberikan tutorial koding yang mudah dipahami.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
