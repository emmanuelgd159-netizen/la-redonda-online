LA REDONDA v3.7

- Se eliminaron los relatos de audio «Atención que ahí va», «Goooool» y «Barovero», junto con sus archivos.
- Se redujo el tamaño de los postes de los arcos.
- La ficha del goleador ahora aparece abajo, con un marco horizontal inspirado en las tarjetas de Rocket League.
- El selector de festejos es más pequeño y está arriba a la izquierda. El festejo 1 se activa con la tecla 1 durante la celebración o tocando su casilla.
- Al seleccionar «Un besito», la casilla se ilumina, se reproduce la animación del brazo y el emoji 💋 aparece sobre el jugador con sonido de beso.
- El botón de pelota se movió a la izquierda y ahora dice «CAMBIAR DE BOCHA».


- Se ajustó el recorte del relato de gol para comenzar directamente en «GOOOL», evitando la sílaba previa.
- Se corrigió la capa y la actualización del contador FPS para que aparezca en pantalla al activar «Mostrar FPS».
- Se agregaron cinco estadios seleccionables en CANCHAS: potrero con reja, barro y charco; arena azul con tribunas; cemento urbano; potrero de tierra colorada; y futsal techado.
- Los cinco estilos llenan el fondo visible y mantienen los límites, áreas y arcos de juego en proporciones tipo HaxBall.
- Se modificó la IA: ya no realiza pases constantes; se distribuye en posiciones distintas y puede patear ocasionalmente.
- Se agregó selector de nacionalidad con 30 países y banderas, Argentina por defecto. La bandera aparece junto al nombre en la sala y sobre los jugadores.
- Se muestra latencia local de 0 ms en esta versión de salas de prueba. No representa ping de internet; el ping real requiere salas online conectadas.
- Las confirmaciones para salir de la sala ahora aparecen dentro del juego, sin usar ventanas del navegador.

Nota: las salas siguen siendo locales/de prueba; por eso el indicador de latencia es local y no una medición de red real.


Versión 2.4: selector de país accesible, selector de posición (GK/DFC/MC/DEL), tipografía de identidad y dorsales más legibles, arcos reforzados en las cinco canchas y jugadores capaces de entrar al área de gol sin atravesar el fondo del arco. Interfaz de sala más compacta para móviles.


Versión 2.6: arcos simétricos abiertos hacia el campo y sin duplicación; ambientes de estadio continuos por cancha, lluvia y ambiente de tribuna para Potrero de barrio; control pequeño de silencio global y volumen de ambiente. Se eliminó el golpe de sonido de hinchada al iniciar el partido.


Cambios v2.7: salida de sala al listado corregida; restricciones de saque en mitad y círculo central; audio se detiene al pausar/finalizar; posición abreviada junto al ping; formación inicial por posición y control de un GK por equipo; audio de Barovero corregido para atajadas del arquero.


Cambios v2.8: se restauró la sigla DEL junto al emoji de diana; la confirmación para salir de una sala ahora está fuera de las pantallas individuales y aparece siempre; se reemplazó el aviso de pase por seis frases animadas que avanzan con cada pedido triple (veni, si, toca, me viste, solo, si rey); la tecla T abre y enfoca el chat; el relato de gol reproduce desde «atención que ahí vaaa» hasta «goooool» y continúa durante el saque; el audio de Barovero salta el silencio inicial para comenzar directamente con «Barovero».

Cambios v3.0: selección de salas con resaltado luminoso y doble toque/clic para entrar (PC y móvil); corrección de disparo temprano del aviso «atención que ahí vaaa», el fragmento se deja terminar y se convierte en relato completo si hay gol; detección reforzada de atajadas del GK y recorte de silencio inicial de Barovero; pantalla final con mantener ESPACIO durante 1,5 segundos para omitir en PC o tocar para omitir en móvil, regresando al menú de la sala.


NOVEDADES v3.0
- Relatos separados en tres archivos: ahi_va.mp3, gool.mp3 y barovero.mp3. El aviso se reproduce al viajar la pelota hacia el arco y el grito de gol solo cuando se convierte.
- Barovero se activa únicamente cuando el jugador local es arquero y despeja una pelota dentro de su propia área de arco.
- Los pedidos de pase solo se activan cuando la pelota está a más de aproximadamente un metro del jugador.
- Redes de arco con deformación elástica visual al convertir y sonido de impacto de red CC0 reproducido desde SFXMint (requiere conexión a internet).
- Selector compacto de cinco pelotas: modelo actual, clásica blanco/negro, amarilla brillante, negra con rastro violeta y una pelota grande.
Fuente del efecto de red: SFXMint, “Goal Net Soccer Ball Kick 09”, licencia CC0 1.0: https://sfxmint.com/sounds/soccer-ball-kick-09


NOVEDADES v3.1
- Se amplió la detección del relato «Atención que ahí vaaa»: ahora reconoce la trayectoria de la pelota hacia el arco rival desde más lejos y en cualquiera de las dos mitades.
- Se reforzó la detección de atajadas: Barovero se activa al contacto real entre el arquero controlado por el usuario y una pelota que llega dentro del área del arco propio.
- Cada modelo de pelota tiene un timbre de golpe distinto generado por audio.
- Al convertir un gol, la cámara acerca el plano al goleador y agrega un temblor breve; se muestra su dorsal, color de equipo, nombre, posición, nacionalidad y festejo estadístico individual.
- La hinchada suena más fuerte.
- El goleador controlado por el usuario puede abrir el festejo 1 «Un besito»: brazo animado, emoji 💋 y efecto de beso. Los festejos 2 a 8 quedan reservados.

IMPORTANTE: las salas de esta versión siguen siendo locales/de prueba y no tienen sincronización online real. La escena y los festejos se muestran en la instancia local; para que todos los jugadores y espectadores conectados los vean simultáneamente hace falta implementar un servidor/multijugador online y replicar los eventos.


VERSION 3.3
- Correccion de congelamiento durante la escena de gol: se pausa la simulacion durante la celebracion y se mantiene el renderizado.
- Boton Cambiar de bocha desplazado a la derecha para no tapar Configuracion.
- Mantener para omitir marcador: 0,80 segundos.
- Eliminado el apartado MAPAS del menu de sala.
- Chat abierto por defecto en PC con barra arrastrable para expandir o plegar.


VERSION 3.4
- Corregido el inicio del juego: al retirar el panel de mapas también se eliminó su listener de archivo, que provocaba un error JavaScript antes de iniciar el bucle de dibujo.


VERSION 3.6
- Se corrigio el ciclo de animacion para que un error de dibujo no detenga permanentemente el partido.
- El beso ahora se dibuja desde la posicion del jugador que festeja y se desplaza hacia arriba; se elimino el beso fijo en el centro de la pantalla.
- Al terminar la pausa de gol se limpian las referencias de camara y festejo antes de reanudar.


CAMBIOS v3.6
- Durante el festejo se congelan los jugadores y la pelota; se anulan las velocidades para que el goleador festeje quieto.
- La cámara sigue al goleador durante toda la pausa y vuelve al seguimiento normal cuando se reanuda el saque.
- Leve temblor de cámara al convertir y aumento temporal del volumen de la hinchada.
- Selector de festejos más grande, abajo a la derecha.
- Cancha de 5v5 ampliada.


CAMBIOS v3.7
- El partido sigue en movimiento normalmente durante los 3 segundos posteriores al gol: jugadores, goleador y pelota mantienen su física; el festejo visual acompaña al jugador.
- La cámara sigue al goleador durante la celebración y vuelve al saque al terminar ese período.
- Se agregaron límites físicos laterales en la boca/profundidad de los arcos para que no se pueda salir por los costados.
- Tamaños de cancha diferenciados por formato: 1v1 760x520, 2v2 900x590, 3v3 1040x660, 4v4 1180x730 y 5v5 1400x840.
- Actualizada la versión visible del menú de bienvenida a 3.7.
