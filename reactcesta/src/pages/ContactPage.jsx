import ContactForm from '../components/ContactForm';
import AuthPanel from '../components/AuthPanel';

export default function ContactPage() {
  return (
    <main className="container-xl page-content inner-page contact-page">
      <div className="inner-heading narrow-heading">
        <span className="eyebrow">Estamos al otro lado</span>
        <h1>Cuéntanos qué estás buscando.</h1>
        <p>Este formulario valida los datos en React y guarda el envío en Firestore cuando Firebase está configurado. Sin credenciales, puedes probarlo en modo demostración local.</p>
      </div>
      <div className="row g-5 align-items-start">
        <div className="col-12 col-lg-7"><ContactForm /></div>
        <div className="col-12 col-lg-5 contact-aside">
          <AuthPanel />
          <div className="aside-card"><span className="aside-mark">↗</span><h2>Una compra que conversa contigo.</h2><p>¿Tienes dudas sobre un material, una medida o la historia detrás de una pieza? Escríbenos y te respondemos con calma.</p><div className="aside-line" /></div>
          <div className="aside-detail"><span>Horario de atención</span><strong>Lunes a viernes<br />09:00 — 18:00</strong></div>
        </div>
      </div>
    </main>
  );
}
