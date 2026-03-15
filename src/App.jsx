import React from 'react'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="company-name">Zand Development</h1>
        <p className="tagline">Property Management</p>
      </header>
      
      <main className="main-content">
        <section className="about-section">
          <h2>About Us</h2>
          <p>
            Zand Development is a property management company that rents properties 
            to tenants in New York. We specialize in managing residential real estate 
            and providing quality housing solutions.
          </p>
          <p>
            Our team is dedicated to maintaining high standards for all properties under 
            our management, ensuring both property owners and tenants receive professional 
            service and support throughout the rental process.
          </p>
        </section>

        <section className="properties-section">
          <h2>Our Services</h2>
          <p>This management company provides property management services for the following realties:</p>
          <ul className="properties-list">
            <li>AJ</li>
            <li>MK</li>
            <li>Pamenar</li>
            <li>MSZ</li>
            <li>Artesia</li>
          </ul>
        </section>

        <section className="tenant-section">
          <h2>For Tenants</h2>
          <p>
            If you're interested in renting a property owned by one of the managed realties, 
            please reach out to us at the email address below. We'll be happy to provide 
            information about available listings and assist with your rental inquiries.
          </p>
        </section>

        <section className="contact-section">
          <h2>Contact Us</h2>
          <p>
            For all inquiries, please contact us at:
          </p>
          <a href="mailto:shirinrealty1@gmail.com" className="email-link">
            shirinrealty1@gmail.com
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Zand Development. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
