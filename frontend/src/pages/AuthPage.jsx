import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

const AuthPage = () => {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'login';
  const isLogin = mode === 'login';
  const navigate = useNavigate();
  const { login, register, authAvailable } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setError('');
  }, [mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!authAvailable || loading) return;
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        navigate('/dashboard');
      } else {
        await register(formData);
        navigate('/onboarding');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="studio-container studio-auth">
      <div className="studio-auth-image">
        <img src="/studio-wellness.webp" alt="" width="1200" height="900" />
      </div>
      <section className="studio-auth-panel">
        <h1>{!authAvailable ? 'Explore the demo' : isLogin ? 'Welcome back.' : 'Make it yours.'}</h1>
        {!authAvailable ? <>
          <p role="status">Sign-in and registration are not available on this hosted demo.</p>
          <Link className="studio-text-link" to="/#features">Explore the features</Link>
        </> : <>
          <p>{isLogin ? 'Sign in to pick up where you left off.' : 'Create an account to start tracking your daily routine.'}</p>
          <form onSubmit={handleSubmit} aria-busy={loading}>
            {!isLogin && <label>Full Name<input autoComplete="name" name="name" maxLength={100} value={formData.name} onChange={handleChange} required /></label>}
            <label>Email Address<input type="email" autoComplete="email" name="email" value={formData.email} onChange={handleChange} required /></label>
            <label>Password<input type="password" autoComplete={isLogin ? 'current-password' : 'new-password'} minLength={isLogin ? undefined : 8} name="password" value={formData.password} onChange={handleChange} required /></label>
            {error && <p role="alert" className="studio-form-error">{error}</p>}
            <button className="studio-button" type="submit" disabled={loading}>{loading ? <><Loader2 size={17} className="animate-spin" /> Please wait</> : isLogin ? 'Sign In' : 'Register Now'}</button>
          </form>
          <button type="button" className="studio-text-link" onClick={() => navigate(isLogin ? '/auth?mode=register' : '/auth')}>{isLogin ? 'Create an account' : 'Back to sign in'}</button>
        </>}
      </section>
    </div>
  );
};

export default AuthPage;
