const contacts = [
  {
    id: 1,
    label: 'email',
    value: 'vishnunandyala52@gmail.com',
    href: 'mailto:vishnunandyala52@gmail.com',
    icon: '@',
  },
  {
    id: 2,
    label: 'linkedin',
    value: 'linkedin.com/in/vishnunandyala52',
    href: 'https://www.linkedin.com/in/vishnunandyala52',
    icon: 'in',
  },
];

function Contactme() {
  return (
    <section className="section">
      <h1 className="section-title">contact</h1>
      <p className="section-subtitle">Feel free to reach out — happy to connect.</p>
      <div className="contact-grid">
        {contacts.map((contact) => (
          <a
            key={contact.id}
            className="contact-card"
            href={contact.href}
            target={contact.href.startsWith('http') ? '_blank' : undefined}
            rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
          >
            <span className="contact-icon">{contact.icon}</span>
            <span>
              <span className="contact-label">{contact.label}</span>
              <span className="contact-value">{contact.value}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contactme;
