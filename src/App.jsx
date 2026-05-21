import React, { useState } from 'react';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/login' : '/api/register';
    
    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
        setIsError(false);
      } else {
        setMessage(data.error);
        setIsError(true);
      }
    } catch (error) {
      setMessage("Backend service se connection failed.");
      setIsError(true);
    }
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center', minHeight: '100vh' }}>
      <h1 style={{ color: '#166534', fontSize: '2.5rem' }}>🐾 Paws & Hearts Animal Rescue</h1>
      <p style={{ color: '#374151', fontSize: '1.1rem' }}>Join our microservice demo to save, adopt, and protect animals.</p>

      <div style={{ margin: '3rem auto', maxWidth: '420px', background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
        <h2 style={{ color: '#111827', marginBottom: '1.5rem' }}>{isLogin ? 'Volunteer Login' : 'Create Volunteer Account'}</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {!isLogin && (
            <input 
              type="text" 
              name="name" 
              placeholder="Full Name" 
              onChange={handleChange} 
              required 
              style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '1rem' }}
            />
          )}
          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            onChange={handleChange} 
            required 
            style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '1rem' }}
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            onChange={handleChange} 
            required 
            style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '1rem' }}
          />
          <button 
            type="submit" 
            style={{ padding: '0.75rem', background: '#166534', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold', transition: 'background 0.2s' }}
          >
            {isLogin ? 'Sign In' : 'Register Now'}
          </button>
        </form>

        {message && (
          <p style={{ marginTop: '1.5rem', fontWeight: '500', color: isError ? '#dc2626' : '#166534', backgroundColor: isError ? '#fef2f2' : '#f0fdf4', padding: '0.5rem', borderRadius: '4px' }}>
            {message}
          </p>
        )}

        <p style={{ marginTop: '1.5rem', cursor: 'pointer', color: '#2563eb', fontSize: '0.95rem' }} onClick={() => { setIsLogin(!isLogin); setMessage(''); }}>
          {isLogin ? "Don't have an account? Register here" : "Already registered? Login here"}
        </p>
      </div>
    </div>
  );
}

export default App;