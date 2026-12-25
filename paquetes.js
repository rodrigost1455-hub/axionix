/* AXIONIX · Paquetes: datos por giro, celular de ejemplo, tabletas, "arma el tuyo" y comparativa */
(function () {
  'use strict';
  var js = document.documentElement.classList.contains('js');
  var $ = function (id) { return document.getElementById(id); };
  var WA = 'https://wa.me/526183259452?text=';
  var IM = function (n) { return '<img src="' + (/^giro/.test(n) ? 'assets/inicio/' : 'assets/paquetes/m/') + n + '.webp" alt="" decoding="async">'; };
  var CK = '<svg class="x-ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  /* ---- paquetes: inc = [servicio, nombre, qué hace] ---- */
  var P = [
    { id: 'cafes', g: 'Cafés', n: 'Axionix Café', mini: 'Café', cls: 'b-cafe', wa: 'Axionix Café para mi cafetería',
      tag: 'Que tu café se vea, se pida y se recomiende solo.',
      inc: [['menu', 'Menú digital con tu marca', 'Fotos que antojan y precios que cambias en segundos, sin reimprimir.'],
        ['pick', 'Pedidos en línea para recoger', 'Ordenan desde tu web, te llega a tu panel o WhatsApp y pasan directo por su café, sin fila.'],
        ['qr', 'QR y NFC en mesas y barra', 'Tus clientes ven el menú al instante, sin esperar.'],
        ['pos', 'Punto de venta', 'Cobra rápido y sabe qué se vende más cada día.'],
        ['maps', 'Reseñas en Google Maps', 'Más gente te encuentra cuando busca “café cerca de mí”.'],
        ['web', 'Página web de tu café', 'Horarios, ubicación y menú en un solo lugar.']],
      opt: [['ai', 'agente de IA en WhatsApp'], ['inv', 'inventario']] },
    { id: 'desayunadores', g: 'Desayunadores', n: 'Axionix Desayunos', mini: 'Desayunos', cls: 'b-des', wa: 'Axionix Desayunos para mi desayunador',
      tag: 'Mañanas rápidas: pedidos claros y cocina sin errores.',
      inc: [['menu', 'Menú del día digital', 'Cambia el menú del día en un minuto, con fotos que abren el apetito.'],
        ['qr', 'QR y NFC en cada mesa', 'Ven el menú y piden sin esperar al mesero.'],
        ['ai', 'Agente de IA que toma pedidos', 'Atiende WhatsApp en plena hora pico, sin soltar la cocina.'],
        ['pos', 'Punto de venta ágil', 'La comanda llega clara a cocina y cobras en segundos.'],
        ['inv', 'Inventario con alertas', 'Te avisa antes de que se acaben las tortillas o el huevo.'],
        ['maps', 'Reseñas en Google Maps', 'Más estrellas, más clientes nuevos cada mañana.']],
      opt: [['web', 'página web de tu negocio']] },
    { id: 'barberias', g: 'Barberías', n: 'Axionix Barber', mini: 'Barber', cls: 'b-barber', wa: 'Axionix Barber para mi barbería',
      tag: 'Agenda llena sin contestar mensajes todo el día.',
      inc: [['rsv', 'Web con reservaciones', 'Tus clientes eligen servicio y horario solos, a cualquier hora.'],
        ['ai', 'Agente de IA que agenda citas', 'Contesta y agenda mientras tienes las tijeras en la mano.'],
        ['agenda', 'Agenda inteligente', 'Recordatorios automáticos para que nadie te deje plantado.'],
        ['pos', 'Cobros y venta de productos', 'Cobra el corte y vende tus productos en el mismo ticket.'],
        ['maps', 'Reseñas en Google Maps', 'Más estrellas, más clientes nuevos en tu silla.']],
      opt: [['inv', 'inventario de productos'], ['qr', 'QR a tu agenda']] },
    { id: 'consultorios', g: 'Consultorios', n: 'Axionix Consultorio', mini: 'Consultorio', cls: 'b-med', wa: 'Axionix Consultorio para mi consultorio',
      tag: 'Citas ordenadas y pacientes bien atendidos, sin saturar la recepción.',
      inc: [['web', 'Página web profesional', 'Te encuentran en Google y llegan confiando en ti, sea cual sea tu especialidad.'],
        ['rsv', 'Citas en línea', 'Tus pacientes agendan solos, a cualquier hora.'],
        ['ai', 'Agente de IA que responde y agenda', 'Responde y agenda aunque estés con un paciente.'],
        ['agenda', 'Agenda inteligente', 'Recordatorios automáticos: menos pacientes que no llegan.'],
        ['exp', 'Expediente digital', 'El historial de cada paciente en un clic.'],
        ['maps', 'Reseñas en Google Maps', 'Más estrellas, más pacientes nuevos que te eligen.']],
      opt: [['inv', 'inventario de insumos'], ['pos', 'punto de venta']] },
    { id: 'restaurantes', g: 'Restaurantes', n: 'Axionix Restaurante', mini: 'Restaurante', cls: 'b-rest', wa: 'Axionix Restaurante para mi restaurante',
      tag: 'Operación completa: de la reservación al corte de caja.',
      inc: [['rsv', 'Reservación de mesas', 'Tus clientes reservan solos, a cualquier hora, sin ocupar tu teléfono.'],
        ['menu', 'Menú digital con tu marca', 'Platillos con fotos que antojan y precios que cambias en segundos.'],
        ['pick', 'Pedidos para llevar y recoger', 'Ordenan en línea, la comanda te llega al instante y solo pasan a recogerla.'],
        ['qr', 'QR y NFC en cada mesa', 'Abren el menú con un escaneo o un toque, sin esperar al mesero.'],
        ['ai', 'Agente de IA para reservas y pedidos', 'Atiende WhatsApp en pleno servicio, aunque el salón esté lleno.'],
        ['pos', 'Punto de venta salón y barra', 'Cobra por mesa, divide cuentas y cierra caja sin cuadrar a mano.'],
        ['inv', 'Inventario con alertas y reportes', 'Te avisa antes de quedarte sin carne en pleno fin de semana.'],
        ['maps', 'Reseñas en Google Maps', 'Más estrellas, más mesas llenas cada noche.']],
      opt: [['web', 'sitio web empresarial']] }
  ];

  /* ---- datos de ejemplo de cada pantalla ---- */
  var D = {
    cafes: { biz: 'Café Aroma', url: 'cafearoma.mx',
      menu: ['Menú', ['Calientes', 'Fríos', 'Para comer'], [['cafe-latte', 'Latte', 'Arte latte en cada taza', '$55'], ['cafe-capuchino', 'Capuchino', 'Con un toque de canela', '$50'], ['cafe-americano', 'Americano', 'Grano de Veracruz', '$40'], ['cafe-croissant', 'Croissant', 'Jamón y queso', '$65']]],
      pick: ['8:15', [['cafe-latte', '2 × Latte', 'Leche de avena', '$110'], ['cafe-croissant', '1 × Croissant', 'Jamón y queso', '$65']], '$175'],
      pos: ['Mesa 4', [['2 × Latte', '$110'], ['1 × Croissant', '$65']], '$175', 'Cobrar'],
      maps: ['LM', 'Laura M.', 'Hace 2 semanas', 'Excelente café y muy buena atención. Pedí desde el QR de la mesa y llegó rapidísimo.', ['cafe-latte', 'cafe-croissant']],
      web: ['Café de especialidad en Durango', 'Abierto hoy, recoge sin fila', 'Ver menú'] },
    desayunadores: { biz: 'Tu desayunador', url: 'tudesayunador.mx',
      menu: ['Menú del día', ['Desayunos', 'Bebidas', 'Llevar'], [['des-chilaquiles', 'Chilaquiles', 'Rojos o verdes, con huevo', '$95'], ['des-omelette', 'Omelette', 'Espinaca y jitomate', '$90'], ['des-americano', 'Americano', 'Hot cakes, huevo y tocino', '$120'], ['des-avena', 'Avena con fruta', 'Frutos rojos y nuez', '$70']]],
      ai: ['¿Hay chilaquiles hoy?', '¡Sí! ¿Rojos o verdes? ¿Para llevar o aquí?', 'Verdes, para llevar', 'Listos en 15 minutos. Son $95'],
      pos: ['Mesa 2', [['1 × Chilaquiles verdes', '$95', 'Sin cebolla'], ['1 × Café de olla', '$30']], '$125', 'Enviar a cocina'],
      inv: [['Tortilla', 78], ['Huevo', 18], ['Salsa verde', 60], ['Café de olla', 82], ['Fruta', 47]],
      maps: ['JR', 'Jorge R.', 'Hace 1 semana', 'Los chilaquiles verdes, buenísimos. Pedí por WhatsApp y estaban listos al llegar.', ['des-chilaquiles', 'des-americano']] },
    barberias: { biz: 'Don Filo', url: 'donfilo.mx',
      rsv: ['Reserva tu corte', 'Servicio', [['Corte clásico', '$150'], ['Corte + barba', '$220'], ['Barba', '$100']], 'Mañana', ['16:00', '17:30', '19:00'], 'Confirmar'],
      ai: ['¿Tienes lugar mañana?', 'Tengo 4:00 o 5:30, ¿cuál te aparto?', '4:00 porfa', 'Listo, mañana a las 4:00'],
      agenda: [['10:00', 'Luis', 'Corte clásico'], ['11:00', 'Andrés', 'Corte + barba'], ['12:30', 'Memo', 'Barba']],
      pos: ['Silla 2, Luis', [['Corte clásico', '$150'], ['Barba', '$100'], ['Cera para cabello', '$180', 'Producto']], '$430', 'Cobrar'],
      maps: ['DA', 'Diego A.', 'Hace 3 días', 'Reservé en línea, llegué y me atendieron a la hora exacta. El fade quedó perfecto.', ['barber-rev1', 'barber-rev2']] },
    consultorios: { biz: 'Clínica Vida', url: 'clinicavida.mx',
      web: ['Tu salud en buenas manos', 'Medicina general, dermatología y odontología', 'Agendar cita'],
      rsv: ['Agenda tu cita', 'Especialidad', [['Medicina general', ''], ['Odontología', ''], ['Dermatología', '']], 'Mañana', ['10:30', '12:00', '13:30'], 'Confirmar'],
      ai: ['Hola, ¿tienen cita mañana?', '¡Claro! Tengo 10:30 o 12:00, ¿cuál te aparto?', '10:30 porfa', 'Listo, te esperamos mañana a las 10:30'],
      agenda: [['9:00', 'Ana L.', 'Consulta general'], ['10:30', 'Carlos R.', 'Limpieza dental'], ['12:00', 'María G.', 'Valoración de piel']],
      exp: ['AL', 'Ana López', '32 años', [['Alergias', 'Penicilina'], ['Última visita', '12 nov'], ['Tratamiento', 'Ortodoncia'], ['Próxima cita', 'Martes, 10:30']]],
      maps: ['SP', 'Sofía P.', 'Hace 1 semana', 'Agendé por WhatsApp en un minuto y me llegó recordatorio un día antes. La doctora, muy atenta.', []] },
    restaurantes: { biz: 'La Bodega', url: 'labodega.mx',
      rsv: ['Reserva tu mesa', 'Personas', ['2', '4', '6', '8+'], 'Hoy', ['19:00', '20:30', '21:00'], 'Confirmar'],
      menu: ['La carta', ['Entradas', 'Fuertes', 'Postres'], [['res-pizza-med', 'Pizza mediterránea', 'Cherry y aceituna', '$210'], ['res-pizza-casa', 'Pizza de la casa', 'Arúgula y parmesano', '$230'], ['res-pasta', 'Pasta gratinada', 'Cuatro quesos', '$180'], ['res-ribeye', 'Rib eye', '400 g a la parrilla', '$420']]],
      pick: ['20:30', [['res-pizza-casa', 'Pizza de la casa', 'Arúgula y parmesano', '$230'], ['res-pasta', 'Pasta gratinada', 'Cuatro quesos', '$180']], '$410'],
      ai: ['¿Hay mesa para 4 hoy?', 'Sí, a las 8:30 pm. ¿La aparto?', 'Sí, gracias', 'Listo: mesa para 4, 8:30 pm'],
      pos: ['Mesa 7', [['1 × Rib eye', '$420'], ['1 × Pasta gratinada', '$180'], ['2 × Limonada', '$90']], '$690', 'Cobrar'],
      inv: [['Carnes', 16], ['Verduras', 72], ['Bebidas', 58], ['Pastas', 84], ['Quesos', 41]],
      maps: ['VC', 'Valeria C.', 'Hace 5 días', 'Reservé por WhatsApp para 4 y la mesa ya estaba lista. La pizza y el rib eye, increíbles.', ['res-pizza-casa', 'res-pizza-med']] }
  };
  var row = function (im, a, b, c) { return '<div class="x-row">' + im + '<div><b>' + a + '</b>' + (b ? '<small>' + b + '</small>' : '') + '</div>' + (c ? '<b>' + c + '</b>' : '') + '</div>'; };
  var top = function (t, s) { return '<div class="x-top"><div class="x-t">' + t + '</div>' + (s ? '<small>' + s + '</small>' : '') + '</div>'; };
  var ops = function (a, i) { return '<div class="x-ops">' + a.map(function (t, n) { return '<span' + (n === i ? ' class="on"' : '') + '>' + t + '</span>'; }).join('') + '</div>'; };
  var S = {
    menu: function (d) { var m = d.menu; return ['x-menu', top(m[0], d.biz) + '<div class="x-tabs">' + m[1].map(function (t, i) { return '<span' + (i ? '' : ' class="on"') + '>' + t + '</span>'; }).join('') + '</div>' + m[2].map(function (r) { return row(IM(r[0]), r[1], r[2], r[3]); }).join('')]; },
    pick: function (d) { var k = d.pick; return ['', top('Tu pedido', 'Recoges en ' + d.biz + ' a las ' + k[0]) + k[1].map(function (r) { return row(IM(r[0]), r[1], r[2], r[3]); }).join('') + '<div class="x-sum"><span>Pagas al recoger</span><b>' + k[2] + '</b></div><div class="x-paso"><span>Recibido</span><span>Preparando</span><span>Listo</span></div><div class="x-go">Ya voy por él</div>']; },
    qr: function (d, p) { return ['x-nfc', IM('giro-' + p.id) + '<div class="x-hora">9:41</div><div class="x-avi"><svg viewBox="0 0 24 24"><path d="M6 8.5a6 6 0 0 1 0 7M10 5.5a10 10 0 0 1 0 13M14 2.5a14 14 0 0 1 0 19"/></svg><div><b>Menú de ' + d.biz.replace(/^Tu /, 'tu ') + '</b><small>Toca para abrir ' + d.url + '</small></div></div>']; },
    pos: function (d) { var k = d.pos; return ['', top(k[0], 'Cuenta abierta') + k[1].map(function (r) { return row('', r[0], r[2], r[1]); }).join('') + '<div class="x-sum"><span>Total</span><b>' + k[2] + '</b></div><div class="x-go">' + k[3] + '</div>']; },
    maps: function (d) { var k = d.maps, st = '<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.5l-6.4 3.7 1.6-7.1L1.8 9.3 9 8.6z"/></svg>'; return ['x-gm', top(d.biz, 'Reseñas de Google') + '<div class="x-row"><span class="x-av">' + k[0] + '</span><div><b>' + k[1] + '</b><small>' + k[2] + '</small></div></div><div class="x-est">' + st + st + st + st + st + '</div><p>' + k[3] + '</p>' + (k[4].length ? '<div class="x-fotos">' + k[4].map(IM).join('') + '</div>' : '') + '<div class="x-go">Escribir una reseña</div>']; },
    web: function (d, p) { var k = d.web; return ['x-web', '<div class="x-foto">' + IM('giro-' + p.id) + '</div><b>' + d.biz + '</b><div class="x-t">' + k[0] + '</div><span>' + k[1] + '</span><div class="x-go">' + k[2] + '</div>']; },
    rsv: function (d) {
      var k = d.rsv, two = typeof k[2][0] === 'string', o = two ? 0 : 1;
      var list = two ? ops(k[2], 1) : k[2].map(function (r, i) { return '<div class="x-row x-box' + (i === 1 ? ' on' : '') + '"><div><b>' + r[0] + '</b></div>' + (r[1] ? '<b>' + r[1] + '</b>' : '') + '</div>'; }).join('');
      return ['x-rsv', top(k[0], d.biz) + '<span class="x-lb">' + k[1] + '</span>' + list + '<span class="x-lb">' + k[3] + '</span>' + ops(k[4], 1) + (two ? '<span class="x-lb">Zona</span>' + ops(['Salón', 'Terraza'], 0) : '') + '<div class="x-go dos"><span>' + k[5] + '</span><span>' + k[3] + ', ' + k[4][1] + '</span></div>'];
    },
    agenda: function (d) { return ['', top('Hoy', '3 citas') + d.agenda.map(function (r) { return '<div class="x-row"><b>' + r[0] + '</b><div><b>' + r[1] + '</b><small>' + r[2] + '</small></div>' + CK + '</div>'; }).join('') + '<div class="x-box">Recordatorios enviados por WhatsApp</div>']; },
    exp: function (d) { var k = d.exp; return ['', top('Expediente', d.biz) + '<div class="x-row"><span class="x-av">' + k[0] + '</span><div><b>' + k[1] + '</b><small>' + k[2] + '</small></div></div>' + k[3].map(function (r) { return '<div class="x-row"><div><small>' + r[0] + '</small><b>' + r[1] + '</b></div></div>'; }).join('') + '<div class="x-go">Agregar nota</div>']; },
    inv: function (d) { return ['', top('Inventario', 'Hoy') + d.inv.map(function (r) { var lo = r[1] < 25; return '<div class="x-bar x-box' + (lo ? ' poco' : '') + '" style="--v:' + r[1] + '%"><div><b>' + r[0] + '</b><em>' + (lo ? 'Stock bajo' : 'Bien') + '</em></div><u><i></i></u></div>'; }).join('')]; },
    ai: function (d) { return ['x-chat', '<div class="chat-top"><b>' + d.biz + '</b></div><div class="chat-body">' + d.ai.map(function (t, i) { return i % 2 ? '<div class="m bot"><span>' + t + '</span></div>' : '<div class="m me">' + t + '</div>'; }).join('') + '</div><div class="x-esc">Mensaje</div>']; }
  };

  /* ---- cómo se cuenta cada paquete: titular, destacados y capítulos ----
     hi = [pantalla, frase] · ch = [etiqueta, titular, texto, equipos]
     equipos: pantalla del celular, o t:pos / t:board / t:agenda para la tableta */
  var C = {
    cafes: { h: 'Se ve, se pide y se recomienda solo.', set: ['web', 'menu', 'pick'],
      hi: [['menu', 'Fotos que antojan. Precios que cambias en segundos.'], ['pick', 'Ordenan antes de llegar y pasan directo por su café, sin fila.'], ['qr', 'Acercan el celular. Se abre tu menú.'], ['t:pos', 'Cobra rápido y sabe qué se vende más cada día.'], ['maps', 'Que te encuentren cuando buscan “café cerca de mí”.']],
      ch: [['Menú digital, QR y NFC', 'Tu menú, siempre recién hecho.', 'Cambias fotos y precios en segundos, <b>sin reimprimir</b>. Con QR y NFC en mesas y barra, tus clientes <b>lo ven al instante, sin esperar</b>.', ['qr', 'menu']],
        ['Pedidos en línea', 'Listo antes de que lleguen.', 'Ordenan desde tu web y <b>el pedido te llega a tu panel o a WhatsApp</b>. Ellos solo pasan <b>directo por su café, sin fila</b>.', ['t:board', 'pick']],
        ['Punto de venta', 'Cobra rápido. Conoce tu café.', 'Toca, cobra y sigue con el siguiente. Al final del día <b>sabes qué se vende más</b>.', ['t:pos']],
        ['Página web y reseñas', 'Te buscan. Te encuentran.', 'Horarios, ubicación y menú <b>en un solo lugar</b>. Y con tus reseñas en Google Maps, <b>más gente llega</b> cuando busca un café cerca.', ['web', 'maps']]],
      v: 'Seis servicios. Un solo paquete.' },
    desayunadores: { h: 'Mañanas rápidas. Cocina sin errores.', set: ['t:pos', 'menu', 'ai'],
      hi: [['ai', 'WhatsApp atendido en plena hora pico, sin soltar la cocina.'], ['menu', 'El menú del día, listo en un minuto.'], ['t:board', 'La comanda llega clara a cocina.'], ['inv', 'Te avisa antes de que se acabe el huevo.'], ['maps', 'Más estrellas. Más clientes nuevos cada mañana.']],
      ch: [['Menú del día, QR y NFC', 'Hoy hay chilaquiles. Que se enteren todos.', 'Cambias el menú del día <b>en un minuto, con fotos que abren el apetito</b>. Desde cada mesa lo ven y <b>piden sin esperar al mesero</b>.', ['qr', 'menu']],
        ['Agente de IA en WhatsApp', 'Contesta mientras tú cocinas.', 'El agente de IA <b>toma los pedidos por WhatsApp</b> en plena hora pico, para que nadie se quede esperando respuesta y <b>tú no sueltes la cocina</b>.', ['t:board', 'ai']],
        ['Punto de venta e inventario', 'Comanda clara. Cuenta rápida.', 'La comanda <b>llega clara a cocina y cobras en segundos</b>. Y el inventario te avisa <b>antes de que se acaben las tortillas o el huevo</b>.', ['t:pos', 'inv']]],
      v: 'Seis servicios. Un solo paquete.' },
    barberias: { h: 'Agenda llena. Manos libres.', set: ['web', 'rsv', 'agenda'],
      hi: [['rsv', 'Eligen servicio y horario solos, a cualquier hora.'], ['ai', 'Contesta y agenda mientras tienes las tijeras en la mano.'], ['t:agenda', 'Todas las sillas en una sola vista.'], ['pos', 'El corte y la cera, en el mismo ticket.'], ['maps', 'Más estrellas. Más clientes nuevos en tu silla.']],
      ch: [['Reservaciones y agente de IA', 'Reservan en lo que tú cortas.', 'Tus clientes eligen servicio y horario <b>desde tu web, a cualquier hora</b>. Y si prefieren WhatsApp, el agente de IA <b>contesta y agenda por ti</b>.', ['rsv', 'ai']],
        ['Agenda inteligente', 'Cada silla, a su hora.', 'Ves el día completo de un vistazo, con <b>recordatorios automáticos</b> para que <b>nadie te deje plantado</b>.', ['t:agenda', 'agenda']],
        ['Cobros y reseñas', 'Corte, barba y cera. Un solo ticket.', '<b>Cobra el corte y vende tus productos</b> en la misma cuenta. Y pide la reseña ahí mismo: <b>más estrellas, más clientes nuevos</b>.', ['pos', 'maps']]],
      v: 'Cinco servicios. Un solo paquete.' },
    consultorios: { h: 'Citas en orden. Pacientes bien atendidos.', set: ['web', 'rsv', 'exp'],
      hi: [['web', 'Te encuentran en Google y llegan confiando en ti.'], ['rsv', 'Tus pacientes agendan solos, a cualquier hora.'], ['ai', 'Responde y agenda aunque estés con un paciente.'], ['t:agenda', 'Recordatorios automáticos: menos pacientes que no llegan.'], ['exp', 'El historial de cada paciente, en un clic.']],
      ch: [['Citas en línea y agente de IA', 'Recepción tranquila. Agenda llena.', 'Tus pacientes <b>agendan solos, a cualquier hora</b>. Si escriben por WhatsApp, el agente de IA <b>responde y agenda aunque estés en consulta</b>.', ['rsv', 'ai']],
        ['Agenda y expediente digital', 'El día a la vista. El historial a la mano.', 'La agenda manda <b>recordatorios automáticos</b> para que menos pacientes falten. Y su expediente <b>se abre en un clic</b>.', ['t:agenda', 'exp']],
        ['Página web y reseñas', 'Primero te buscan. Luego te eligen.', 'Una página profesional para que <b>te encuentren en Google y lleguen confiando en ti</b>, sea cual sea tu especialidad. Las reseñas <b>hacen el resto</b>.', ['web', 'maps']]],
      v: 'Seis servicios. Un solo paquete.' },
    restaurantes: { h: 'Salón lleno. Todo en orden.', set: ['web', 'rsv', 'menu'],
      hi: [['rsv', 'Reservan solos, a cualquier hora, sin ocupar tu teléfono.'], ['menu', 'Platillos que antojan. Precios que cambias en segundos.'], ['ai', 'WhatsApp atendido en pleno servicio, aunque el salón esté lleno.'], ['t:pos', 'Cobra por mesa, divide cuentas y cierra caja.'], ['maps', 'Más estrellas. Más mesas llenas cada noche.']],
      ch: [['Reservaciones y agente de IA', 'Mesa para cuatro. Sin una sola llamada.', 'Tus clientes eligen personas, hora y zona <b>desde tu página, a cualquier hora</b>. Y si escriben por WhatsApp, el agente de IA <b>les aparta la mesa aunque el salón esté lleno</b>.', ['rsv', 'ai']],
        ['Menú, QR y pedidos', 'Primero se antoja. Luego se pide.', 'Acercan el celular a la mesa y <b>se abre tu menú, sin esperar al mesero</b>. Los pedidos para llevar entran en línea, la comanda te llega al instante y <b>solo pasan a recogerla</b>.', ['qr', 'menu', 'pick']],
        ['Punto de venta e inventario', 'Cobra la mesa. Cuida la cocina.', '<b>Cobra por mesa, divide cuentas y cierra caja</b> sin cuadrar a mano. El inventario te avisa <b>antes de quedarte sin carne</b> en pleno fin de semana.', ['t:pos', 'inv']]],
      v: 'Ocho servicios. Un solo paquete.' }
  };
  // tableta: pedidos y agenda de ejemplo
  var TB = {
    cafes: [['Nuevos', ['#218, 8:15', '2 × Latte, 1 × Croissant']], ['Preparando', ['#216, 8:05', '1 × Capuchino'], ['#217, 8:10', '2 × Americano']], ['Listos', ['#215, 8:00', '1 × Latte']]],
    desayunadores: [['Nuevos', ['Para llevar, 9:15', '1 × Chilaquiles verdes']], ['En cocina', ['Mesa 2', '1 × Omelette, 1 × Café de olla'], ['Mesa 5', '2 × Americano']], ['Listos', ['Mesa 1', '1 × Avena con fruta']]]
  };
  var TA = {
    barberias: [['Beto', 'Filo', 'Iván'], [[1, 1, 1, 'Luis', 'Corte clásico'], [1, 3, 2, 'Toño', 'Fade'], [2, 1, 2, 'Andrés', 'Corte + barba'], [2, 4, 1, 'Memo', 'Barba', 1], [3, 2, 1, 'Raúl', 'Corte clásico'], [3, 4, 2, 'Chuy', 'Corte + barba']]],
    consultorios: [['Medicina general', 'Odontología', 'Dermatología'], [[1, 1, 1, 'Ana L.', 'Consulta general'], [1, 3, 1, 'Pedro S.', 'Chequeo'], [2, 2, 2, 'Carlos R.', 'Limpieza dental'], [2, 5, 1, 'Sofía P.', 'Ortodoncia', 1], [3, 1, 2, 'María G.', 'Valoración de piel'], [3, 4, 1, 'Laura M.', 'Consulta']]]
  };
  var T = {
    pos: function (d, id) { var m = d.menu, k = d.pos; return '<div class="t-izq"><div class="x-top"><div class="x-t">' + d.biz + '</div></div><div class="x-tabs">' + m[1].map(function (t, i) { return '<span' + (i === (id === 'restaurantes' ? 1 : 0) ? ' class="on"' : '') + '>' + t + '</span>'; }).join('') + '</div><div class="t-gr">' + m[2].map(function (r) { return '<div>' + IM(r[0]) + '<b>' + r[1] + '</b><small>' + r[3] + '</small></div>'; }).join('') + '</div></div>' +
      '<div class="t-der"><div class="x-t">' + k[0] + '</div>' + k[1].map(function (r) { return row('', r[0], r[2], r[1]); }).join('') + '<div class="x-sum"><span>Total</span><b>' + k[2] + '</b></div>' + (id === 'restaurantes' ? '<div class="x-go gh">Dividir cuenta</div>' : '') + '<div class="x-go">' + k[3] + '</div></div>'; },
    board: function (d, id) { return '<div class="t-todo"><div class="x-t">Pedidos</div><div class="t-col">' + TB[id].map(function (c, i) { return '<div><span>' + c[0] + '</span>' + c.slice(1).map(function (o) { return '<div class="x-box' + (i ? '' : ' on') + '"><b>' + o[0] + '</b><div>' + o[1] + '</div></div>'; }).join('') + '</div>'; }).join('') + '</div></div>'; },
    agenda: function (d, id) { var a = TA[id]; return '<div class="t-todo"><div class="x-t">Hoy</div><div class="t-ag"><i></i>' + a[0].map(function (n) { return '<b>' + n + '</b>'; }).join('') + ['10:00', '11:00', '12:00', '13:00', '14:00'].map(function (h, i) { return '<small style="grid-row:' + (i + 2) + '">' + h + '</small><u style="grid-row:' + (i + 2) + '"></u>'; }).join('') + a[1].map(function (e) { return '<div class="x-box' + (e[5] ? ' on' : '') + '" style="grid-area:' + (e[1] + 1) + '/' + (e[0] + 1) + '/span ' + e[2] + '"><b>' + e[3] + '</b><div>' + e[4] + '</div></div>'; }).join('') + '</div></div>'; }
  };
  function br(t) { return t.replace(/\. /g, '.<br>'); }  // cada frase en su renglón
  function dev(k, p) {
    if (k.slice(0, 2) === 't:') return '<div class="tab"><div class="tsc ' + p.cls + '">' + T[k.slice(2)](D[p.id], p.id) + '</div></div>';
    var o = S[k](D[p.id], p); return '<div class="phone"><div class="screen"><div class="scr ' + p.cls + ' ' + o[0] + '">' + o[1] + '</div></div></div>';
  }

  /* ---- la página en grande ---- */
  var ic = { cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>', chk: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' };
  function BW(cls, url, inner) { return '<div class="bw ' + cls + '" aria-hidden="true"><div class="bw-bar"><i></i><i></i><i></i><span>' + url + '</span></div><div class="bw-in">' + inner + '</div></div>'; }
  function navi(b, a, c) { return '<div class="bw-nav"><span class="lg">' + b + '</span>' + a.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '<span class="xcta">' + c + '</span></div>'; }
  var W = {
    cafes: function () { return BW('b-cafe', 'cafearoma.mx', navi('Café Aroma', ['Menú', 'Nosotros', 'Ubicación'], 'Ordenar') +
      '<div class="xh"><div><h4 class="x-h">Tu café listo antes de llegar.</h4><p>Ordena en línea, te avisamos cuando esté listo y pasas directo a la barra.</p><div class="bt"><span class="x-btn">Ordenar ahora</span><span class="x-btn gh">Ver menú</span></div></div><div class="ph1">' + IM('giro-cafes') + '</div></div>' +
      '<div class="row"><b>Lo más pedido</b></div><div class="prs">' + D.cafes.menu[2].map(function (x) { return '<div class="pr">' + IM(x[0]) + '<div>' + x[1] + '<small>' + x[3] + '</small></div></div>'; }).join('') + '</div>'); },
    consultorios: function () { return BW('b-med', 'clinicavida.mx', navi('Clínica Vida', ['Especialidades', 'Doctores', 'Ubicación'], 'Agendar cita') +
      '<div class="xh"><div><h4 class="x-h">Agenda tu consulta en menos de un minuto.</h4><p>Elige especialista, día y hora. Te recordamos tu cita por WhatsApp.</p><div class="bt"><span class="x-btn">Agendar cita</span><span class="x-btn gh">Escríbenos</span></div></div><div class="ph1">' + IM('giro-consultorios') + '</div></div>' +
      '<div class="sps">' + [['con-general', 'Medicina general'], ['con-odonto', 'Odontología'], ['con-derma', 'Dermatología']].map(function (x) { return '<div class="sp">' + IM(x[0]) + '<div><b>' + x[1] + '</b><small>Ver horarios</small></div></div>'; }).join('') + '</div>'); },
    barberias: function () { return BW('b-barber', 'donfilo.mx', '<div class="bh">' + IM('giro-barberias') + '</div>' + navi('Don Filo', ['Servicios', 'Barberos', 'Ubicación'], 'Reservar') +
      '<div class="xh"><h4 class="x-h">Cortes con<br>carácter.</h4><p>Reserva en 30 segundos, llega a tu hora y siéntate. Sin esperas.</p><div class="bt"><span class="x-btn">Reservar cita</span><span class="x-btn gh">Ver precios</span></div></div>' +
      '<div class="pl">' + [['Corte clásico', '$150', '40 min'], ['Fade', '$180', '45 min'], ['Corte + barba', '$220', '60 min'], ['Barba', '$100', '25 min']].map(function (x) { return '<div>' + x[0] + '<small>' + x[1] + '</small><em>' + x[2] + '</em></div>'; }).join('') + '</div>'); },
    restaurantes: function () { return BW('b-rest', 'labodega.mx', navi('La Bodega', ['Carta', 'Reservar', 'Para llevar'], 'Reservar mesa') +
      '<div class="bh">' + IM('giro-restaurantes') + '<div class="xh"><div><h4 class="x-h">Ven a disfrutarla<br>o pásala a recoger.</h4></div><div class="bt"><span class="x-btn">Reservar mesa</span><span class="x-btn gh">Ordenar</span></div></div></div>' +
      '<div class="dsh">' + [['res-pizza-casa', 'Pizza de la casa', '$230'], ['res-pasta', 'Pasta gratinada', '$180'], ['res-ribeye', 'Rib eye 400 g', '$420']].map(function (x) { return '<div class="ds">' + IM(x[0]) + '<div>' + x[1] + '<b>' + x[2] + '</b></div></div>'; }).join('') + '</div>'); }
  };
  var FONT = { cafes: 'Fraunces:opsz,wght@9..144,500..600', desayunadores: 'Plus+Jakarta+Sans:wght@700..800', consultorios: 'Plus+Jakarta+Sans:wght@700..800', barberias: 'Oswald:wght@500..600', restaurantes: 'Playfair+Display:ital,wght@0,500..600;1,500..600' };
  var fonts = {};
  function font(f) { if (fonts[f]) return; fonts[f] = 1; var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + f + '&display=swap'; document.head.appendChild(l); }

  /* ---- elegir giro ---- */
  var pick = $('pick'), screen = $('screen'), feats = $('feats'), cards = $('cards'), dots = $('dots'), cur = null, wait = 0;
  var by = function (id) { return P.filter(function (x) { return x.id === id; })[0]; };
  var each = function (l, f) { [].forEach.call(l, f); };
  pick.innerHTML = P.map(function (p) { return '<a href="#' + p.id + '">' + p.g + '</a>'; }).join('') + '<i></i>';
  $('bar-m').innerHTML = P.map(function (p) { return '<a href="#' + p.id + '">' + p.g + '</a>'; }).join('');
  function line() {
    var a = pick.querySelector('[aria-current="true"]'); if (!a) return;
    pick.lastChild.style.transform = 'translateX(' + a.offsetLeft + 'px) scaleX(' + a.offsetWidth / 100 + ')';
  }
  function show(k, first) {
    var o = S[k](D[cur.id], cur), el = document.createElement('div'), old = [].slice.call(screen.children);
    el.className = 'scr ' + cur.cls + ' ' + o[0] + (first ? '' : ' nueva'); el.innerHTML = o[1];
    screen.appendChild(el);
    clearTimeout(wait);
    if (first) old.forEach(function (x) { x.remove(); });
    else { old.slice(0, -1).forEach(function (x) { x.remove(); }); wait = setTimeout(function () { while (screen.children.length > 1) screen.firstChild.remove(); }, 650); }
  }
  function render(id) {
    var p = by(id) || P[0]; if (cur === p) return;
    var start = !cur, c = C[p.id]; cur = p; font(FONT[p.id]);
    each(pick.querySelectorAll('a'), function (a, i) {
      if (P[i] !== p) return a.removeAttribute('aria-current');
      a.setAttribute('aria-current', 'true');
      pick.scrollTo({ left: a.offsetLeft - (pick.clientWidth - a.offsetWidth) / 2, behavior: start ? 'auto' : 'smooth' });
    });
    line();
    $('pk-n').textContent = $('bar-n').textContent = p.n; $('pk-t').innerHTML = br(c.h); $('pk-s').textContent = p.tag;
    each(document.querySelectorAll('[data-wa]'), function (a) { a.href = WA + encodeURIComponent('Hola, me interesa el paquete ' + p.wa); });
    $('pk-mod').href = '#arma=' + p.inc.map(function (x) { return x[0]; }).join(',');
    var ph = '<img class="fondo" src="assets/inicio/giro-' + p.id + '.webp" alt="">';
    $('set').innerHTML = ph + '<div class="grp">' + (c.set[0] === 'web' && W[p.id] ? '<div class="shot">' + W[p.id]() + '</div>' : dev(c.set[0], p)) + dev(c.set[1], p) + dev(c.set[2], p) + '</div>';
    cards.innerHTML = c.hi.map(function (x) { return '<li' + (x[0][1] === ':' ? ' class="ct"' : '') + '><p>' + x[1] + '</p><div aria-hidden="true">' + dev(x[0], p) + '</div></li>'; }).join('');
    dots.innerHTML = c.hi.map(function (x, i) { return '<button type="button" aria-label="Destacado ' + (i + 1) + ' de ' + c.hi.length + '"></button>'; }).join('');
    cards.scrollLeft = 0; mark();
    $('caps').innerHTML = c.ch.map(function (x) { return '<section class="capi"><div class="wrap"><p class="eti">' + x[0] + '</p><h2>' + br(x[1]) + '</h2></div><div class="eq n' + x[3].length + (x[3][0][1] === ':' ? ' con-t' : '') + '" aria-hidden="true">' + x[3].map(function (k) { return dev(k, p); }).join('') + '</div><p class="wrap cuerpo">' + x[2] + '</p></section>'; }).join('');
    $('ver-h').innerHTML = br(c.v);
    feats.innerHTML = p.inc.map(function (x, i) { return '<li' + (i ? '' : ' class="on"') + '><button type="button" data-k="' + x[0] + '" aria-expanded="' + !i + '" aria-controls="f' + i + '"><i></i>' + x[1] + '</button><div class="fold" id="f' + i + '"><p><b>' + x[1] + '.</b> ' + x[2] + '</p></div></li>'; }).join('');
    $('vt').textContent = p.inc[0][2]; feats.scrollLeft = 0;
    $('opt').textContent = 'Puedes agregar ' + p.opt.map(function (x) { return x[1]; }).join(' o ') + '.';
    show(p.inc[0][0], true);
    document.title = p.n + ' para ' + p.g.toLowerCase() + ' — Axionix';
  }
  feats.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.getAttribute('aria-expanded') === 'true') return;
    each(feats.children, function (li, i) { var on = li.contains(b); li.classList.toggle('on', on); li.firstChild.setAttribute('aria-expanded', on); if (on) $('vt').textContent = cur.inc[i][2]; });
    if (feats.scrollWidth > feats.clientWidth) feats.scrollTo({ left: b.offsetLeft - 22, behavior: js ? 'smooth' : 'auto' });
    show(b.dataset.k);
  });

  /* ---- lo más destacado: se desliza con el dedo, los puntos o las flechas ---- */
  function at() { var w = cards.children[1].offsetLeft - cards.children[0].offsetLeft, end = cards.scrollLeft + cards.clientWidth >= cards.scrollWidth - 4; return end ? cards.children.length - 1 : Math.round(cards.scrollLeft / w); }
  function mark() { var n = at(); if (!cards.scrollLeft) n = 0; each(dots.children, function (d, i) { i === n ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'); }); $('prev').disabled = !n; $('next').disabled = n === cards.children.length - 1; }
  function go(n) { var c = cards.children[Math.max(0, Math.min(cards.children.length - 1, n))]; cards.scrollTo({ left: c.offsetLeft - cards.children[0].offsetLeft, behavior: js ? 'smooth' : 'auto' }); }
  cards.addEventListener('scroll', mark, { passive: true });
  $('prev').addEventListener('click', function () { go(at() - 1); });
  $('next').addEventListener('click', function () { go(at() + 1); });
  dots.addEventListener('click', function (e) { var i = [].indexOf.call(dots.children, e.target); if (i > -1) go(i); });

  /* ---- barra del paquete: aparece al pasar la portada ---- */
  var bar = $('bar'), port = document.querySelector('.port h1');
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { var on = !e[0].isIntersecting; bar.classList.toggle('in', on); if (!on) pop(false); }).observe(port); else bar.classList.add('in');
  var bx = $('bar-x'), bm = $('bar-m');
  function pop(o) { bm.hidden = !o; bx.setAttribute('aria-expanded', o); }
  bx.addEventListener('click', function () { pop(bm.hidden); });
  bm.addEventListener('click', function (e) { if (e.target.closest('a')) { pop(false); scrollTo({ top: 0, behavior: 'auto' }); } });
  document.addEventListener('click', function (e) { if (!e.target.closest('#bar')) pop(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !bm.hidden) { pop(false); bx.focus(); } });

  /* ---- arma el tuyo ---- */
  var SVC = [['web', 'Página web'], ['rsv', 'Reservaciones en línea'], ['ai', 'Agente de IA en WhatsApp'], ['agenda', 'Agenda inteligente'], ['exp', 'Expediente digital'], ['menu', 'Menú digital'], ['pick', 'Pedidos para recoger'], ['qr', 'QR y NFC'], ['pos', 'Punto de venta'], ['inv', 'Inventario en la nube'], ['maps', 'Reseñas en Google Maps']];
  var pills = $('pills'), send = $('send'), sel = [], base = null;
  pills.innerHTML = SVC.map(function (x) { return '<button type="button" data-k="' + x[0] + '" aria-pressed="false">' + x[1] + '</button>'; }).join('');
  function sync() {
    var got = SVC.filter(function (x) { return sel.indexOf(x[0]) > -1; }), n = got.length;
    [].forEach.call(pills.children, function (b) { b.setAttribute('aria-pressed', sel.indexOf(b.dataset.k) > -1); });
    send.textContent = n ? 'Cotizar ' + n + (n > 1 ? ' servicios' : ' servicio') : 'Elige al menos un servicio';
    if (n) send.href = WA + encodeURIComponent('Hola, quiero armar mi paquete en Axionix.\nServicios que me interesan:\n' + got.map(function (x) { return '- ' + x[1]; }).join('\n') + (base ? '\n(Partí del paquete ' + base.n + ')' : ''));
    else send.removeAttribute('href');
    return got.map(function (x) { return x[0]; }).join(',');
  }
  pills.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var i = sel.indexOf(b.dataset.k); if (i > -1) sel.splice(i, 1); else sel.push(b.dataset.k);
    var s = sync(); history.replaceState(null, '', '#arma' + (s ? '=' + s : ''));
  });
  $('pk-mod').addEventListener('click', function (e) { e.preventDefault(); base = cur; history.pushState(null, '', this.getAttribute('href')); route(true); });

  /* ---- comparativa ---- */
  var has = function (a, k) { return a.some(function (x) { return x[0] === k; }); };
  $('tbl').innerHTML = '<thead><tr><th scope="col"><span class="sr">Servicio</span></th>' + P.map(function (p) { return '<th scope="col">' + p.mini + '</th>'; }).join('') + '</tr></thead><tbody>' + SVC.map(function (r) {
    return '<tr><th scope="row">' + r[1] + '</th>' + P.map(function (p) { return '<td>' + (has(p.inc, r[0]) ? '<svg viewBox="0 0 24 24" role="img" aria-label="Incluido"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : has(p.opt, r[0]) ? 'Opcional' : '<span class="sr">No incluido</span>') + '</td>'; }).join('') + '</tr>';
  }).join('') + '</tbody>';

  /* ---- enlaces: #cafes · #arma=menu,qr · #asi-se-ve=cafe (enlaces viejos) ---- */
  var OLD = { cafe: 'cafes', consultorio: 'consultorios', barberia: 'barberias', restaurante: 'restaurantes' };
  function route(user) {
    var h = location.hash.slice(1), m = /^arma(?:=(.*))?$/.exec(h), v = /^asi-se-ve(?:=(.*))?$/.exec(h);
    if (m) {
      if (!cur) render();
      if (m[1] !== undefined) sel = m[1].split(',').filter(function (k) { return has(SVC, k); });
      if (!user) base = null;
      $('arma').scrollIntoView({ behavior: user && js ? 'smooth' : 'auto' });
    } else if (v) render(OLD[v[1]] || (cur && cur.id));
    else if (by(h) || !h || !cur) render(h);
    sync();
  }
  addEventListener('hashchange', function () { route(true); });
  route(false);
  addEventListener('resize', line);
  if (document.fonts) document.fonts.ready.then(line);
})();
