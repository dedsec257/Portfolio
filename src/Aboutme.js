const education = [
  {
    id: 1,
    degree: 'Master of Cybersecurity',
    school: 'La Trobe University, Melbourne',
    years: '2025 - 2027',
  },
  {
    id: 2,
    degree: "Bachelor's in Electrical and Electronics Engineering",
    school: 'G. Pulla Reddy Engineering College, Kurnool',
    years: '2020 - 2024',
  },
];

const skills = [
  'Linux',
  'Python',
  'HTML',
  'SQL',
  'Cloud Computing',
  'Networking Basics',
  'Nmap',
  'Wireshark',
  'John the Ripper',
  'Hydra',
  'Gobuster',
  'cURL',
  'ARP',
  'Metasploit',
];

function Aboutme() {
  return (
    <section className="section">
      <h1 className="section-title">about</h1>
      <p className="bio">
        I'm a <span className="hl">cybersecurity student</span> with a strong interest in{' '}
        <span className="hl">red teaming</span>. I'm working toward getting started in{' '}
        <span className="hl">penetration testing</span> and{' '}
        <span className="hl">vulnerability discovery</span>, and I'm passionate about ethical
        hacking as a whole — learning how systems break so I can help fix them.
      </p>

      <h2 className="subheading">education</h2>
      <div className="edu-list">
        {education.map((edu) => (
          <div key={edu.id} className="edu-card">
            <p className="edu-degree">{edu.degree}</p>
            <p className="edu-meta">
              {edu.school} · <span className="edu-years">{edu.years}</span>
            </p>
          </div>
        ))}
      </div>

      <h2 className="subheading">skills &amp; tools</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <span key={skill} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Aboutme;
