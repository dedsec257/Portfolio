import { Link } from 'react-router-dom';
import './Profile.css';

function Profile() {
  return (
    <section className="hero">
      <div className="terminal">
        <div className="terminal-bar">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
          <span className="terminal-title">whoami.sh</span>
        </div>
        <div className="terminal-body">
          <p className="terminal-line"><span className="prompt">$</span> whoami</p>
          <h1 className="hero-name">Vishnu Nandyala</h1>
          <p className="hero-role">Cybersecurity Student<span className="caret"></span></p>
          <p className="terminal-line"><span className="prompt">$</span> cat interests.txt</p>
          <p className="hero-tagline">
            Interested in <span className="hl">red teaming</span> and getting started in{' '}
            <span className="hl">penetration testing</span> and{' '}
            <span className="hl">vulnerability research</span>. Passionate about ethical hacking
            and always learning new offensive security techniques.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">./view-projects</Link>
            <Link to="/contact" className="btn btn-ghost">./contact-me</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
