function Projects() {
  const daftarProyek = [
    {
      id: 1,
      judul: "Finara",
      kategori: "Web Development & Financial Technology",
      deskripsi:
        "Pengembangan aplikasi web manajemen keuangan pribadi untuk mencatat transaksi, memantau saldo, dan mengelola arus kas secara terstruktur melalui dashboard digital.",
      selesai: true,
      unggulan: true,
    },
    {
      id: 2,
      judul: "Buddy Agent (RAG AI Assistant)",
      kategori: "Artificial Intelligence",
      deskripsi:
        "Asisten AI berbasis arsitektur Retrieval-Augmented Generation (RAG) menggunakan Google Gemini, Langflow, dan Astra DB untuk membantu proses onboarding.",
      selesai: true,
      unggulan: true,
    },
    {
      id: 3,
      judul: "FocusFlow",
      kategori: "Productivity System & UI/UX Development",
      deskripsi:
        "Konsep dashboard produktivitas digital yang mengintegrasikan manajemen tugas, jadwal harian, pelacakan kebiasaan, dan pemantauan progres dalam satu platform.",
      selesai: false,
      unggulan: false,
    },
  ];

  return (
    <section className="section-card">
      <div className="section-header">
        <h2>Proyek & Karya</h2>
        <span className="count-info">Total: {daftarProyek.length} Proyek</span>
      </div>

      <div className="projects-grid">
        {daftarProyek.map((proyek) => (
          <article key={proyek.id} className="project-item">
            <div className="project-top">
              <h3>{proyek.judul}</h3>
              <span
                className={
                  proyek.selesai ? "badge-done" : "badge-progress"
                }
              >
                {proyek.selesai ? "Selesai" : "On Progress"}
              </span>
            </div>

            <p className="project-category">{proyek.kategori}</p>
            <p className="project-desc">{proyek.deskripsi}</p>

            {proyek.unggulan && (
              <span className="featured-tag">★ Proyek Unggulan</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
