import React, { useState } from 'react';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import NotesDashboard from './components/NotesDashboard';

function App() {
  const [page, setPage] = useState('home');
  const [userEmail, setUserEmail] = useState(null);

  const handleLoginSuccess = (email) => {
    setUserEmail(email);
    setPage('dashboard');
  };

  // Inline styles as JS objects
  const fullScreenBgStyle = {
    minHeight: '100vh',
    minWidth: '100vw',
    backgroundImage: "url('/home.jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    padding: 20,
    boxSizing: 'border-box',
    textAlign: 'center',
  };

  const containerStyle = {
    maxWidth: 400,
    width: '100%',
  };

  const buttonStyle = {
    padding: '10px 20px',
    marginRight: 10,
    fontSize: 16,
    cursor: 'pointer',
    border: 'none',
    borderRadius: 4,
    backgroundColor: 'rgba(253, 247, 247, 0.8)',
    color: '#0e0d0dff',
    transition: 'background-color 0.3s ease',
  };

  const buttonHoverStyle = {
    backgroundColor: 'rgba(255, 255, 255, 1)',
  };

  // You can add dynamic hover effects with state if needed,
  // but for simplicity, this example omits hover effects.

  const headingStyle = {
    color: '#0e0d0dff',
    marginBottom: 20,
  };

  const paragraphStyle = {
    color: '#0e0d0dff',
    fontSize: 16,
  };

  if (page === 'dashboard') {
    return <NotesDashboard userEmail={userEmail} />;
  }

  return (
    <div style={fullScreenBgStyle}>
      <div style={containerStyle}>
        <h1 style={headingStyle}>Student Notes App</h1>
        <div style={{ marginBottom: 20 }}>
          <button style={buttonStyle} onClick={() => setPage('register')}>
            Register
          </button>{' '}
          <button style={buttonStyle} onClick={() => setPage('login')}>
            Login
          </button>
        </div>
        {page === 'home' && <p style={paragraphStyle}>Please select Register or Login.</p>}
        {page === 'register' && <RegisterForm />}
        {page === 'login' && <LoginForm onLoginSuccess={handleLoginSuccess} />}
      </div>
    </div>
  );
}

export default App;
