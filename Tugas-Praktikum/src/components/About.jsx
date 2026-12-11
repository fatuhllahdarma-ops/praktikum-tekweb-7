function About() {
  const prodi = "Sistem Informasi — Universitas Ahmad Dahlan";
  const semester = 3;
  const bio =
    "Mahasiswa Sistem Informasi yang tertarik pada pengembangan aplikasi web, perancangan basis data, pemodelan proses bisnis (BPMN), serta pemanfaatan Generative AI untuk membangun solusi digital yang efektif.";

  const skills = [
    "HTML & CSS",
    "JavaScript & React",
    "Python",
    "MySQL / MongoDB",
    "BPMN (Bizagi)",
    "AI Prompt Engineering",
    "UI/UX Design",
  ];

  return (
    <section className="section-card">
      <h2>Tentang Saya</h2>
      <p className="sub-info">
        {prodi} • Semester {semester}
      </p>
      <p className="bio-text">{bio}</p>

      <h3>Keahlian (Skills)</h3>
      <ul className="skills-list">
        {skills.map((skill, index) => (
          <li key={index} className="skill-badge">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
