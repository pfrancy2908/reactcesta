import { useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { persistContactForm } from '../services/contactService';

const initialForm = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [, forceRender] = useState(0);
  const [validator] = useState(() => new SimpleReactValidator({
    autoForceUpdate: { forceUpdate: () => forceRender((value) => value + 1) },
    messages: {
      required: 'Este campo es obligatorio.',
      email: 'Escribe un correo electrónico válido.',
      min: 'Escribe al menos :min caracteres.',
    },
  }));

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setStatus({ type: 'idle', text: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'idle', text: '' });
    if (!validator.allValid()) {
      validator.showMessages();
      forceRender((value) => value + 1);
      return;
    }

    setStatus({ type: 'loading', text: 'Guardando tu mensaje…' });
    try {
      const result = await persistContactForm({ ...form, imageFile });
      setStatus({ type: 'success', text: `Mensaje guardado en ${result.label}. Gracias por escribirnos.` });
      setForm(initialForm);
      setImageFile(null);
      validator.hideMessages();
      event.target.reset();
    } catch (error) {
      setStatus({ type: 'error', text: error.message || 'No pudimos guardar el mensaje. Intenta nuevamente.' });
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="name">Nombre completo</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} onBlur={() => validator.showMessageFor('nombre')} className="form-control" placeholder="Tu nombre" />
          {validator.message('nombre', form.name, 'required|min:3')}
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="email">Correo electrónico</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} onBlur={() => validator.showMessageFor('correo')} className="form-control" placeholder="tu@correo.cl" />
          {validator.message('correo', form.email, 'required|email')}
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="message">¿Qué quieres contarnos?</label>
          <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} onBlur={() => validator.showMessageFor('mensaje')} className="form-control" placeholder="Escribe tu mensaje aquí…" />
          {validator.message('mensaje', form.message, 'required|min:10')}
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="imageFile">Adjuntar una imagen <span>(opcional)</span></label>
          <input id="imageFile" name="imageFile" type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => setImageFile(event.target.files?.[0] || null)} className="form-control" />
          <div className="form-text">Si Firebase Storage está configurado, la imagen se subirá junto con el mensaje.</div>
        </div>
      </div>
      {status.type !== 'idle' && <div className={`alert mt-4 ${status.type === 'success' ? 'alert-success' : status.type === 'error' ? 'alert-danger' : 'alert-info'}`} role="status">{status.text}</div>}
      <button type="submit" className="btn btn-dark rounded-pill mt-4 px-4" disabled={status.type === 'loading'}>
        {status.type === 'loading' ? 'Guardando…' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
