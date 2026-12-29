// Fondo de la portada: un panal de nodos que se reparten fragmentos de datos. Cada color es un
// fragmento: cada nodo conserva el suyo un buen rato y su brillo cambia poco a poco. Aquí y allá,
// alguno pasa a un vecino libre, como al reequilibrar la carga, y unos pocos viajan más lejos.
//
// Gasta poco: solo se repintan los nodos que están cambiando y nada con la pestaña oculta. Con
// movimiento reducido se queda en una imagen fija.
(() => {
  const lienzo = document.createElement('canvas')
  lienzo.className = 'fondo-red'
  lienzo.setAttribute('aria-hidden', 'true')
  document.body.prepend(lienzo)
  const c = lienzo.getContext('2d')
  if (!c) return lienzo.remove()

  const PASO = 21, ALTO = PASO * 0.866 // px entre nodos y entre filas
  const RADIO = 8.6
  const PASADA = 100 // ms
  const OCUPADOS = 0.4 // parte de los nodos que guarda algo
  // Cuánto cambia: en cada pasada, qué parte de los nodos varía de brillo y cuál cede su fragmento
  // a un vecino; y cuántos, como mucho, están de viaje a la vez
  const VARIAN = 1 / 110, CEDEN = 1 / 1500, VIAJAN = 1 / 450
  const VACIO = 0.05 // brillo de un nodo sin nada
  const TONOS = ['#5fd6cc', '#6f9fee', '#a07cf5', '#f07fa8', '#f5b65c', '#8fd67a']
  const { random, floor } = Math
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)')
  let nodos = [], columnas = 0, filas = 0, reloj = 0, viajes = []
  const cambian = new Set()

  // Casi todos tenues y unos pocos más vivos
  const brillo = () => 0.12 + 0.43 * random() ** 1.8
  const cualquiera = () => floor(random() * nodos.length)

  function pinta(i) {
    const n = nodos[i], f = floor(i / columnas)
    const x = (i % columnas + (f % 2) / 2) * PASO, y = f * ALTO
    c.beginPath()
    for (let k = 0; k < 6; k++) c.lineTo(x + RADIO * Math.sin(k * Math.PI / 3), y - RADIO * Math.cos(k * Math.PI / 3))
    c.closePath()
    // Primero se borra: el hexágono vecino empieza más allá de este borde
    c.globalCompositeOperation = 'destination-out'
    c.globalAlpha = 1
    c.lineWidth = 1.5
    c.fill()
    c.stroke()
    c.globalCompositeOperation = 'source-over'
    c.globalAlpha = n.luz
    c.fillStyle = n.tono < 0 ? '#8fa6c4' : TONOS[n.tono]
    c.fill()
  }

  /** El vecino en la dirección `rumbo` (de 0 a 5, en el sentido de las agujas del reloj desde la
   * derecha) o en las de al lado, si está libre */
  function vecinoLibre(i, rumbo) {
    const f = floor(i / columnas), k = i % columnas, d = f % 2 // filas alternas, a tresbolillo
    const vecinos = [[f, k + 1], [f + 1, k + d], [f + 1, k - 1 + d], [f, k - 1], [f - 1, k - 1 + d], [f - 1, k + d]]
    const lado = random() < 0.5 ? 1 : 5
    for (const giro of [0, lado, 6 - lado]) {
      const [y, x] = vecinos[(rumbo + giro) % 6], v = y * columnas + x
      if (y >= 0 && y < filas && x >= 0 && x < columnas && nodos[v].tono < 0) return v
    }
  }

  /** Pasa el fragmento de `i` a un vecino, que se enciende con `luz`; devuelve cuál */
  function cede(i, rumbo, luz) {
    const v = nodos[i].tono < 0 || nodos[i].sale ? undefined : vecinoLibre(i, rumbo)
    if (v === undefined) return
    Object.assign(nodos[v], { tono: nodos[i].tono, luz: Math.max(luz, VACIO), meta: brillo() })
    Object.assign(nodos[i], { meta: VACIO, sale: true })
    cambian.add(i).add(v)
    return v
  }

  function pasada() {
    for (let n = nodos.length * VARIAN; n > random(); n--) {
      const i = cualquiera()
      if (nodos[i].tono < 0 || nodos[i].sale) continue
      nodos[i].meta = brillo()
      cambian.add(i)
    }
    for (let n = nodos.length * CEDEN; n > random(); n--) cede(cualquiera(), floor(random() * 6), 0)
    // Los que viajan: varios saltos seguidos, casi en línea recta, con una estela que se apaga
    for (let n = 0; n < 2 && viajes.length < nodos.length * VIAJAN; n++) {
      viajes.push({ i: cualquiera(), rumbo: floor(random() * 6), saltos: 6 + floor(random() * 14) })
    }
    viajes = viajes.filter(viaje => {
      viaje.i = cede(viaje.i, viaje.rumbo, 0.6)
      return viaje.i !== undefined && --viaje.saltos > 0
    })
    for (const i of cambian) {
      const n = nodos[i]
      if (n.sale) n.meta = VACIO
      n.luz += (n.meta - n.luz) * 0.1
      if (Math.abs(n.meta - n.luz) < 0.006) {
        n.luz = n.meta
        if (n.sale) Object.assign(n, { tono: -1, sale: false })
        cambian.delete(i)
      }
      pinta(i)
    }
  }

  function prepara() {
    const escala = Math.min(window.devicePixelRatio || 1, 2), ancho = window.innerWidth, alto = window.innerHeight
    lienzo.width = ancho * escala
    lienzo.height = alto * escala
    c.setTransform(escala, 0, 0, escala, 0, 0)
    columnas = Math.ceil(ancho / PASO) + 1
    filas = Math.ceil(alto / ALTO) + 1
    cambian.clear()
    viajes = []
    nodos = Array.from({ length: columnas * filas }, () => {
      const ocupado = random() < OCUPADOS, luz = ocupado ? brillo() : VACIO
      return { tono: ocupado ? floor(random() * TONOS.length) : -1, luz, meta: luz, sale: false }
    })
    nodos.forEach((_, i) => pinta(i))
  }

  function decide() {
    clearInterval(reloj)
    if (!document.hidden && !quieto.matches) reloj = setInterval(pasada, PASADA)
  }

  let espera = 0
  window.addEventListener('resize', () => {
    clearTimeout(espera)
    espera = setTimeout(prepara, 200)
  })
  document.addEventListener('visibilitychange', decide)
  quieto.addEventListener('change', decide)
  prepara()
  decide()
})()
