function ServiceCard({ title, description }) {
  return (
    <div className="service-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

function Services() {
  return (
    <section className="services">
      <h2>Our Services</h2>

      <div className="service-container">
        <ServiceCard
          title="Men's Fashion"
          description="Explore comfortable everyday clothing."
        />

        <ServiceCard
          title="Women's Fashion"
          description="Discover simple and timeless styles."
        />

        <ServiceCard
          title="Accessories"
          description="Complete your look with timeless accessories."
        />
      </div>
    </section>
  )
}

export default Services