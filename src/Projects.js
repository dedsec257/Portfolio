// Placeholder projects based on your listed tools/interests — replace with your
// real project names, descriptions, and links (edit the array below).
const projects = [
  {
    id: 1,
    title: 'Network Recon & Vulnerability Scan Lab',
    stack: 'Nmap, Wireshark, Gobuster',
    info: 'Hands-on lab practicing network reconnaissance and service enumeration — scanning hosts, analyzing captured traffic, and brute-forcing directories on a test target.',
    link: '',
  },
  {
    id: 2,
    title: 'Password Cracking Practice',
    stack: 'John the Ripper, Hydra',
    info: 'Practiced offline and online password-cracking techniques against sample hashes and login forms in a lab environment to understand common attack methods.',
    link: '',
  },
  {
    id: 3,
    title: 'Exploitation Lab with Metasploit',
    stack: 'Metasploit, Linux',
    info: 'Explored the Metasploit framework in a controlled lab to understand exploit modules, payloads, and post-exploitation basics.',
    link: '',
  },
];

function Projects() {
  return (
    <section className="section">
      <h1 className="section-title">projects</h1>
      <p className="section-subtitle">
        A few areas I've been practicing in as I build toward penetration testing.
      </p>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-stack">{project.stack}</p>
            <p className="project-desc">{project.info}</p>
            {project.link ? (
              <a href={project.link} className="project-link">
                view project &rarr;
              </a>
            ) : null}
          </div>
        ))}
      </div>
      <p className="projects-note">
        # TODO: swap these placeholders for your real projects (title, tools, description,
        repo/demo link) in src/Projects.js
      </p>
    </section>
  );
}

export default Projects;
