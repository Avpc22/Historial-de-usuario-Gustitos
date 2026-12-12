
    function toggleDetalle(fila) {
      const filaDetalle = fila.nextElementSibling;
      const estaAbierta = filaDetalle.classList.toggle('mostrar');
      fila.classList.toggle('activa', estaAbierta);
      fila.setAttribute('aria-expanded', estaAbierta ? 'true' : 'false');
    }

    function activarConTeclado(evento, fila) {
      if (evento.key === 'Enter' || evento.key === ' ') {
        evento.preventDefault();
        toggleDetalle(fila);
      }
    }