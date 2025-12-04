export default function handler(req, res) {
  const { message } = req.body;

  // Respuesta simple de prueba (luego agregamos la API real)
  res.status(200).json({
    reply: "Recibí tu mensaje: " + message
  });
}
