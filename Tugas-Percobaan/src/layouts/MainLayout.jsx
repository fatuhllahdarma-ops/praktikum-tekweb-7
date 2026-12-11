function MainLayout({ children }) {
  return (
    <div className="app-container">
      <main className="main-content">{children}</main>
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Muhamad Patullah Darmawansyah — Praktikum TekWeb 10
        </p>
      </footer>
    </div>
  );
}

export default MainLayout;
