const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <p className="sec-eyebrow">Contact</p>
      <div className="contact-big">
        Faites-moi <br />
        signe!
        <br />
        <a href="mailto:danielsosa14196@gmail.com">
          Envoyez-moi <br />
          un message
          <span className="arrow-circle">↗</span>
        </a>
      </div>
      <div className="contact-footer">
        <div className="contact-info">
          <a href="mailto:danielsosa14196@gmail.com">danielsosa14196@gmail.com</a>
          <br />
          Paris, France
        </div>
        <div className="social-row">
          <a
            href="https://www.linkedin.com/in/daniel-sosa-b9b113214"
            target="_blank"
            rel="noopener noreferrer"
            className="soc-link"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/danielsosa141"
            target="_blank"
            rel="noopener noreferrer"
            className="soc-link"
          >
            GITHUB
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
