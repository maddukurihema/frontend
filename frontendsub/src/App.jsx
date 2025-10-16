import React, { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setUsername(e.target.username.value);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Academic Conference</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#schedule">Schedule</a>
          <a href="#register">Register</a>
          <a href="#login">Login</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="section home">
        <h1>Welcome to Academic Conference 2025</h1>
        <p>
          Join researchers, students, and innovators for an engaging and
          insightful experience!
        </p>
        <a href="#register" className="btn">Register Now</a>
      </section>

      {/* Schedule */}
      <section id="schedule" className="section">
        <h2>Event Schedule</h2>
        <ul className="schedule-list">
          <li><strong>10:00 AM:</strong> Keynote - AI and the Future</li>
          <li><strong>12:00 PM:</strong> Workshop - Cybersecurity Trends</li>
          <li><strong>2:00 PM:</strong> Panel - Women in Tech</li>
        </ul>
      </section>

      {/* Registration */}
      <section id="register" className="section">
        <h2>Participant Registration</h2>
        <form>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <select required>
            <option value="">Select Role</option>
            <option>Researcher</option>
            <option>Student</option>
            <option>Guest</option>
          </select>
          <button className="btn">Submit</button>
        </form>
      </section>

      {/* Login */}
      <section id="login" className="section">
        <h2>Login</h2>
        {isLoggedIn ? (
          <div className="welcome">
            <h3>Welcome, {username}! 🎉</h3>
            <button onClick={handleLogout} className="btn">
              Logout
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin}>
            <input name="username" type="text" placeholder="Username" required />
            <input
              name="password"
              type="password"
              placeholder="Password"
              required
            />
            <button className="btn">Login</button>
          </form>
        )}
      </section>

      {/* Contact */}
      <section id="contact" className="section contact">
        <h2>Contact Us</h2>
        <p>Email: info@academicconf2025.com</p>
        <p>Phone: +91 98765 43210</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Academic Conference | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
