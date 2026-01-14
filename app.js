function calcular() {
  const delayHoras = Number(document.getElementById("delayHoras").value) || 0;
  const durMin = Number(document.getElementById("programa").value);

  const ahora = new Date();

  const totalMinutos = delayHoras * 60 + durMin;

  const fin = new Date(ahora.getTime() + totalMinutos * 60000);

  const horaFin = fin.toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit'
  });

  document.getElementById("resultado").innerText =
    `La ropa termina a las ${horaFin}`;
}