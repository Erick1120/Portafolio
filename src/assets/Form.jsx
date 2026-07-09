import { useState } from "react";

export default function Formulario() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setOpen(true);
  };

  if (open) {
    return (
      <div>
        <h2>¡Gracias por tu mensaje!</h2>
        <p>Me comunicaré contigo lo más pronto posible.</p>
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify-recaptcha="true"
      data-netlify="true"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="contact" />
      <fieldset>
        <div className="campo">
          <label htmlFor="name">Nombre:</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Tu nombre"
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="correo@correo.com"
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="message">Mensaje:</label>
          <textarea
            id="message"
            name="message"
            placeholder="Déjame tu mensaje..."
            required
          />
        </div>
        <button type="submit">Enviar</button>
      </fieldset>
    </form>
  );
}
