const BrandSection = () => {
  return (
    <section className="brand-section">
      <div className="logo">
        <span>CEA</span>
      </div>

      <h1>
        Customer
        <br />
        <span>Security Portal</span>
      </h1>

      <p>
        Secure customer management powered by Spring Boot, MySQL and Spring
        Security.
      </p>

      <div className="security-card">
        <div className="security-icon">🔐</div>

        <div>
          <strong>Database Authentication</strong>
          <small>
            Your credentials are verified directly from MySQL.
          </small>
        </div>
      </div>

      <div className="tech-stack">
        <span>SPRING BOOT</span>
        <span>MYSQL</span>
        <span>REACT</span>
        <span>REST API</span>
      </div>
    </section>
  )
}

export default BrandSection