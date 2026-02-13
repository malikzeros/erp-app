import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Link from "next/link";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <Link className="navbar-brand" href="/">
              MyWebsite
            </Link>
            <div className="navbar-nav">
              <Link className="nav-link" href="/">
                Home
              </Link>
              <Link className="nav-link" href="/about">
                About
              </Link>
              <Link className="nav-link" href="/contact">
                Contact
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
