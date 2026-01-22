import { Link } from "react-router-dom"
import React from 'react';

const Contact = () => {
  return (
    <div style={styles.page}>
        <div className="head">
         <Link to="/">Main</Link>
         <Link to="/home">Home</Link>
         <Link to="/about">About</Link>
         <Link to="/Contact">Contact</Link>
        </div>
      {/* Header Section */}
      <div style={styles.header}>
        <h1 style={styles.title}>Tell your problem here 📩</h1>
        <p style={styles.subtitle}>
          Ubaid is in your service! Whether you have questions, feedback,
        </p>
      </div>

      {/* Content Section */}
      <div style={styles.content}>
        {/* Contact Info */}
        <div style={styles.infoCard}>
          <h2>Contact Information</h2>
          <p>📍 Location: Kashmir</p>
          <p>📧 Email: support@example.com</p>
          <p>📞 Phone: +91 98765 43210</p>
          <p>⏰ Support Hours: Mon – Fri (9AM – 6PM)</p>
        </div>
        <img src="vite.svg"></img>
        <div className="Right">
          <imd src="vite.svg" alt="Contact Us" width="500" />
        </div>

        {/* Contact Form */}
        <div style={styles.formCard}>
          <h2>Send a Message</h2>
          <input type="text" placeholder="Your Name" style={styles.input} />
          <input type="email" placeholder="Your Email" style={styles.input} />
          <textarea
            placeholder="Your Message"
            rows="5"
            style={styles.textarea}
          ></textarea>
          <button style={styles.button}>Send Message</button>
        </div>
      </div>

      {/* Footer */}
      <p style={styles.footer}>
        © 2026 Muhammad Ubaid. All rights reserved.
      </p>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #ecedf1ff, #25a0ddff)',
    padding: '40px 20px',
    fontFamily: 'Segoe UI, sans-serif',
    color: '#fff',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  title: {
    fontSize: '42px',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '18px',
    opacity: 0.9,
  },
  content: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
  },
  infoCard: {
    background: 'rgba(255,255,255,0.15)',
    padding: '25px',
    borderRadius: '15px',
    width: '300px',
    backdropFilter: 'blur(10px)',
  },
  formCard: {
    background: '#ffffff',
    color: '#2d413bff',
    padding: '25px',
    borderRadius: '15px',
    width: '320px',
  },
  input: {
    width: '100%',
    padding: '10px',
    marginBottom: '15px',
    borderRadius: '8px',
    border: '1px solid #ccc',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    marginBottom: '15px',
    borderRadius: '8px',
    border: '1px solid #ccc',
  },
  button: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #3ab41eff, #764ba2)',
    border: 'none',
    color: '#fff',
    fontSize: '16px',
    borderRadius: '25px',
    cursor: 'pointer',
  },
  footer: {
    textAlign: 'center',
    marginTop: '40px',
    opacity: 0.8,
  },
};

export default Contact;
