function Header() {
  const namaPanggilan = "Fatuh";
  const namaLengkap = "Muhamad Patullah Darmawansyah";
  const tagline = "Information Systems Student • AI & Web Enthusiast";
  const isVerified = true;

  const identitas = {
    nim: "2511016038",
    prodi: "Sistem Informasi",
    kampus: "UAD Yogyakarta",
    angkatan: "2025",
    semester: "03",
    barcodeId: "UAD-2511016038-SI",
  };

  return (
    <header className="ticket-canvas">
      <div className="ticket-wrapper">
        <div className="ticket">
          <div className="t-main">
            <div className="t-content">
              <div className="t-header">
                <div className="t-logo">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>UAD · DEV PASS</span>
                </div>

                {isVerified && <span className="t-type">Active Student</span>}
              </div>

              <div className="t-profile-hero">
                <img
                  src="/poto profil tekweb 10.jpeg"
                  alt={namaLengkap}
                  className="t-avatar"
                />
                <div className="t-title-group">
                  <h1 className="t-title">
                    {namaPanggilan}
                    <span className="t-fullname">{namaLengkap}</span>
                  </h1>
                  <p className="t-subtitle">{tagline}</p>
                </div>
              </div>

              <div className="t-details">
                <div className="t-detail-item">
                  <span className="t-label">NIM</span>
                  <span className="t-value">{identitas.nim}</span>
                </div>
                <div className="t-detail-item">
                  <span className="t-label">Program Studi</span>
                  <span className="t-value">{identitas.prodi}</span>
                </div>
                <div className="t-detail-item">
                  <span className="t-label">Institusi</span>
                  <span className="t-value">{identitas.kampus}</span>
                </div>
                <div className="t-detail-item">
                  <span className="t-label">Angkatan</span>
                  <span className="t-value">{identitas.angkatan}</span>
                </div>
              </div>
            </div>

            <div className="t-perforation" aria-hidden="true">
              <div className="t-perf-line" />
            </div>
          </div>

          <div className="t-stub">
            <div className="t-barcode-container">
              <div className="t-barcode" aria-hidden="true" />
              <div className="t-barcode-id">{identitas.barcodeId}</div>
            </div>
            <div className="t-admit">
              <div className="t-admit-text">SEMESTER</div>
              <div className="t-admit-num">{identitas.semester}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
