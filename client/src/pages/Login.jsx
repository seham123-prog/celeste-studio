import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const loginData = { email, password };

    try {
      const response = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (response.ok) {
        alert('🔑 Login Successful!');

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        alert(data.message || 'Invalid email or password.');
      }
    } catch (error) {
      console.error('Frontend Login Error:', error);
      alert('❌ Could not connect to the backend server. Make sure your Auth Service is running!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Log in to your Celeste Studio account</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <p style={styles.footerText}>
          Don&apos;t have an account?{' '}
          <Link to="/register" style={styles.link}>
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '85vh',
    backgroundColor: '#FAF1E8',
    padding: '40px 20px',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '48px',
    borderRadius: '28px',
    boxShadow: '0 18px 45px rgba(57, 61, 59, 0.10)',
    width: '100%',
    maxWidth: '520px',
    textAlign: 'center',
    border: '1px solid rgba(194, 183, 171, 0.45)',
  },
  title: {
    fontSize: '36px',
    color: '#393D3B',
    marginBottom: '10px',
    fontWeight: '600',
    fontFamily: 'var(--font-display)',
  },
  subtitle: {
    color: '#6f6f6f',
    fontSize: '16px',
    marginBottom: '34px',
  },
  form: {
    textAlign: 'left',
  },
  inputGroup: {
    marginBottom: '24px',
  },
  label: {
    display: 'block',
    fontSize: '15px',
    color: '#393D3B',
    marginBottom: '8px',
    fontWeight: '600',
  },
  input: {
    width: '100%',
    padding: '15px 18px',
    borderRadius: '14px',
    border: '1px solid #C2B7AB',
    fontSize: '15px',
    boxSizing: 'border-box',
    outline: 'none',
    backgroundColor: '#FAF1E8',
    color: '#393D3B',
  },
  button: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#393D3B',
    color: '#FAF1E8',
    border: 'none',
    borderRadius: '999px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '12px',
    boxShadow: '0 10px 25px rgba(57, 61, 59, 0.18)',
  },
  footerText: {
    marginTop: '28px',
    fontSize: '15px',
    color: '#393D3B',
  },
  link: {
    color: '#8FA18F',
    textDecoration: 'none',
    fontWeight: '700',
  },
};