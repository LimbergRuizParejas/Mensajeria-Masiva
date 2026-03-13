/*
--------------------------------
FUNCIÓN DELAY
--------------------------------
Pausa la ejecución por una
cantidad de milisegundos.
*/

export function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

/*
--------------------------------
DELAY ALEATORIO (ANTI-BLOQUEO)
--------------------------------
Esto ayuda a que los envíos no
sean siempre exactamente iguales
en tiempo, lo que es más seguro.
*/

export function randomDelay(min = 2000, max = 5000) {
  const time = Math.floor(Math.random() * (max - min + 1)) + min

  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}