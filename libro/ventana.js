// Los textos legales se abren encima de la página. Si algo falla, se va a su página normal.
{
  const ventana = document.getElementById('ventana');
  const texto = ventana.querySelector('.texto');
  for (const enlace of document.querySelectorAll('[data-ventana]')) {
    enlace.addEventListener('click', async (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || !ventana.showModal) return;
      e.preventDefault();
      try {
        const r = await fetch(enlace.getAttribute('href'));
        const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
        const articulo = doc.querySelector('article');
        if (!r.ok || !articulo) throw new Error('sin texto');
        texto.replaceChildren(document.adoptNode(articulo));
        ventana.showModal();
        ventana.scrollTop = 0;
      } catch {
        location.href = enlace.href;
      }
    });
  }
  ventana.addEventListener('click', (e) => { if (e.target === ventana) ventana.close(); });
}
