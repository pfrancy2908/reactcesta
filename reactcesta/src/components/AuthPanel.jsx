import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, firebaseEnabled, loginUser, logoutUser, registerUser } from '../services/firebase';

export default function AuthPanel() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState('login');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!auth) return undefined;
    return onAuthStateChanged(auth, setUser);
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setFeedback('');
    try {
      if (mode === 'login') await loginUser(credentials.email, credentials.password);
      else await registerUser(credentials.email, credentials.password);
      setFeedback('Sesión iniciada correctamente.');
    } catch (error) {
      setFeedback(error.message || 'No se pudo completar la operación.');
    }
  };

  if (!firebaseEnabled) {
    return <div className="integration-note"><span className="status-dot" /> Firebase Auth está listo para activarse desde el archivo <code>.env</code>.</div>;
  }

  if (user) {
    return <div className="auth-logged"><span>Sesión activa: <strong>{user.email}</strong></span><button type="button" className="btn btn-sm btn-outline-dark rounded-pill" onClick={() => logoutUser()}>Cerrar sesión</button></div>;
  }

  return (
    <div className="auth-box">
      <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
        <div><span className="eyebrow">Acceso seguro</span><h3>{mode === 'login' ? 'Inicia sesión' : 'Crea tu cuenta'}</h3></div>
        <button type="button" className="text-button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'Registrarme' : 'Ya tengo cuenta'}</button>
      </div>
      <form onSubmit={submit}>
        <input className="form-control mb-2" type="email" placeholder="Correo" value={credentials.email} onChange={(event) => setCredentials({ ...credentials, email: event.target.value })} required />
        <input className="form-control mb-3" type="password" placeholder="Contraseña (mín. 6 caracteres)" minLength="6" value={credentials.password} onChange={(event) => setCredentials({ ...credentials, password: event.target.value })} required />
        {feedback && <div className="small text-muted mb-2" role="status">{feedback}</div>}
        <button className="btn btn-dark rounded-pill w-100" type="submit">{mode === 'login' ? 'Entrar' : 'Crear cuenta'}</button>
      </form>
    </div>
  );
}
