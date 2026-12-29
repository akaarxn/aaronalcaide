// Newsletter: guarda el correo en la misma lista que aaronalcaide.me/suscribirse.
// La clave es la pública (publishable). Nunca pongas aquí una clave secreta.
{
  const LISTA = 'https://uwpaqnmznkflzrwvqvig.supabase.co/rest/v1/newsletter_subscribers';
  const CLAVE = 'sb_publishable_gM53mn5NapTopn08TT4h1A_YdRRbBSz';
  const form = document.getElementById('boletin');
  const correo = document.getElementById('boletin-correo');
  const aviso = document.getElementById('boletin-aviso');
  const nota = document.getElementById('boletin-nota');
  const boton = form.querySelector('button');

  const inicio = performance.now();

  const avisar = (texto, clase) => { aviso.className = 'aviso ' + clase; aviso.textContent = texto; };
  const terminar = (texto) => { form.reset(); form.hidden = true; nota.hidden = true; avisar(texto, 'hecho'); };
  const fallo = () => {
    avisar('No se ha podido guardar. Prueba en ', 'error');
    const a = document.createElement('a');
    a.href = 'https://aaronalcaide.me/suscribirse';
    a.textContent = 'aaronalcaide.me/suscribirse';
    aviso.append(a, '.');
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.elements.website.value) return; // antibots
    const email = correo.value.trim().toLowerCase();
    if (!email || !correo.checkValidity()) {
      avisar('Escribe un correo válido.', 'error');
      correo.focus();
      return;
    }
    if (performance.now() - inicio < 2000) { // un robot lo envía al instante
      avisar('Espera un segundo y vuelve a pulsar.', 'error');
      return;
    }
    boton.disabled = true;
    avisar('', '');
    try {
      const r = await fetch(LISTA, {
        method: 'POST',
        headers: { apikey: CLAVE, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ email }),
      });
      if (r.ok) terminar('Gracias. Ya estás en la lista.');
      else if ((await r.json()).code === '23505') terminar('Ya estabas en la lista.');
      else fallo();
    } catch {
      fallo();
    } finally {
      boton.disabled = false;
    }
  });
}
