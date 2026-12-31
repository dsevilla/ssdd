// Ajusta cada palabra grande al ancho de su sección. Sin JavaScript se quedan más pequeñas.
{
  const ajusta = () => {
    for (const palabra of document.querySelectorAll('.palabra')) {
      const caja = palabra.closest('section, header'), estilo = getComputedStyle(caja)
      const ancho = caja.clientWidth - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight)
      palabra.style.fontSize = '100px'
      palabra.style.fontSize = `${100 * ancho / palabra.offsetWidth}px`
    }
  }
  ajusta()
  document.fonts.ready.then(ajusta)
  window.addEventListener('resize', ajusta)
}
