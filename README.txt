LA REDONDA ONLINE — SERVIDOR v4.0 (BASE INICIAL)

Este paquete agrega la base del servidor de salas. Incluye:
- Endpoint / y /health para comprobar que Render lo inició.
- Creación de salas con código de 6 caracteres.
- Unirse a una sala con código (hasta 10 jugadores).
- Actualización de nombre/equipo/estado listo.
- Chat de sala en tiempo real.

IMPORTANTE:
Esta es la primera base de infraestructura. Todavía NO sincroniza la física del partido (posiciones, pelota, goles ni festejos) y todavía no está conectada al index.html del juego. Esa será la siguiente integración, que debe hacerse sobre una copia de la beta v3.7 para conservar la versión publicada.

DESPLIEGUE EN RENDER:
- Runtime: Node
- Build Command: npm install
- Start Command: npm start
- Health Check Path (opcional): /health
