/* Plan maestro de estudio: 7 días hasta el examen del viernes 11 de diciembre de 2026.
   Cada tarea: id (único, se guarda en Store.d.plan), t (texto), h (links a la app), imp (clave para llegar al 64 %),
   manual (no se tilda sola aunque los links estén completos). La vista está en app.js (viewPlan).
   Links que se tildan solos: uN-lM (lección), uN-quiz (Practicar ≥ 70 %), tpXeY (una variante bien),
   fin-uN (preguntas de final de la unidad ≥ 60 %), final-<id> (final hecho en modo examen), final-sim (simulacro). */
(function () {
  const T = String.raw;
  const task = (id, t, h, imp, manual) => ({ id, t, h: h || [], imp: imp !== false, manual: !!manual });

  App.PLAN = {
    // plan personal: sólo se muestra a quien inicia sesión con esta cuenta (huella SHA-256 del email en minúsculas, no el email)
    soloPara: 'af6e786b2c44131ab27602845cc330f4772f49e3ff63b8ab4a9081410a5d9118',
    examen: '2026-12-11',
    examenTxt: 'viernes 11 de diciembre',
    meta: 0.64,
    // cuántas preguntas de cada unidad aparecen en los finales 2014–2025 (pesa el termómetro)
    pesos: { 1: 14, 2: 15, 3: 18, 4: 25, 5: 17, 6: 33, 7: 16, 8: 17 },
    intro: 'Las 8 unidades en una semana, apuntando al formato real: 15 preguntas de opción múltiple en 2 horas, +4 la correcta y −1 la incorrecta. Para el 64 % hacen falta 39 de 60 (por ejemplo, 10 bien y 1 mal). Cada día tiene unos 6 bloques de 50 minutos: teoría, TPs en papel y preguntas de finales reales del tema que cerraste. Las tareas <b>clave</b> son el mínimo; las demás suman si te da el tiempo.',
    metodo: T`<h4>Qué toma el final</h4><p>Los finales de diciembre de 2014 a 2023 son todos iguales: <b>15 preguntas de opción múltiple</b>, casi todas conceptuales (qué se mueve, hacia dónde y por qué) y algunas cuentas cortas (multiplicador, U*, deflactor, estado estacionario de Solow). Dinero y política fiscal son más de un tercio. El de julio de 2025 fue a desarrollar: por las dudas, practicá también justificar.</p>
<h4>La estrategia: 64 % no es saber todo perfecto</h4><p>Necesitás unas <b>10 u 11 preguntas bien de 15</b>. Los TPs te dan los mecanismos; las <b>preguntas de finales</b> te entrenan el formato y las trampas (opciones casi iguales, «es FALSA», «(a) y (c) son correctas»). Por eso cada unidad termina con sus preguntas de finales reales.</p>
<h4>Un bloque = 50 minutos de foco</h4><p>Dos pomodoros del timer de arriba (25 + 5 + 25) y 10 minutos de pausa de verdad: parate, tomá agua, sin celular. El celular, en otra habitación.</p>
<h4>Teoría: recuerdo activo, no relectura</h4><ol><li>Leé una tarjeta y mové el gráfico.</li><li>Tapá la pantalla y explicá en voz alta qué dice. Si te trabás, volvé sólo a esa parte.</li><li>Contestá la pregunta de la tarjeta <b>antes</b> de mirar las opciones.</li></ol>
<h4>TPs: el método de las 3 pasadas</h4><ol><li><b>Intentá por tu cuenta 10 minutos</b> con la consigna y el «Antes de arrancar».</li><li><b>Mirá el paso a paso del profe</b> de a un paso: antes de abrir el siguiente, adiviná qué viene.</li><li><b>Hacé 2 variantes en papel</b> sin mirar. Marcá «Me salió bien» sólo si te salió entera sin espiar.</li></ol>
<h4>Preguntas de final: descartá en voz alta</h4><p>Antes de elegir, decí por qué cada opción está mal («esta dice que sube r, pero en economía chica r está fija»). Así se entrena lo que el examen pide de verdad. Leé la explicación también cuando acertás: a veces acertaste por la razón equivocada.</p>
<h4>Repaso espaciado y cuaderno de errores</h4><p>Cada mañana arranca con 15 minutos de lo del día anterior. Cada vez que fallás algo, anotá en una línea <i>qué hiciste mal y cuál es la regla correcta</i>. El jueves lo releés entero: es tu mejor resumen.</p>
<h4>Dormir es parte del plan</h4><p>Lo que estudiás se consolida durmiendo: 7 a 8 horas todas las noches.</p>`,
    triage: T`<p>Si un día no llegás, <b>no corras todo el plan</b>: pasá las tareas clave que faltaron al último bloque del día siguiente (el de «si te da el tiempo») y salteá las que no son clave.</p><ul><li><b>Se puede recortar:</b> la segunda variante de cada TP, el modo Scroll, Solow con gobierno (7.5), los incisos 4 y 5 del TP 8 ej. 2, el TP 7.5 y los ejercicios a desarrollar.</li><li><b>No recortes:</b> las preguntas de finales de cada unidad y los dos simulacros del jueves (son lo más parecido al examen); tampoco los shocks con flechas (TP 6 ej. 2, TP 7 ej. 2, TP 8 ej. 1), el multiplicador y la teoría cuantitativa (TP 9), Baumol-Tobin (sale en casi todos los finales), el estado estacionario y la regla de oro (TP 10), U* = σ/(σ + φ) y la búsqueda de empleo (TP 11).</li></ul>`,
    examenDia: T`<ul><li><b>Jueves a la noche:</b> nada nuevo después de las 21. Prepará lapicera y calculadora, cená y dormí 8 horas.</li><li><b>Mañana del examen:</b> 20 minutos con la hoja de fórmulas y el cuaderno de errores. Nada de temas nuevos.</li><li><b>Primera pasada (60 min):</b> respondé todas las que sabés seguro. Las dudosas, marcalas y seguí.</li><li><b>Segunda pasada (40 min):</b> volvé a las dudosas. Si podés descartar aunque sea una opción, respondé: en promedio suma. En blanco sólo lo que no entendés para nada.</li><li><b>Trampas típicas:</b> «¿cuál es FALSA?», opciones «(a) y (c)», economía chica (r fija) contra cerrada (r se mueve), acreedor contra deudor, salario nominal contra real.</li><li><b>Últimos 15 min:</b> pasá las respuestas a la planilla con lapicera y revisá que estén las 15 en el casillero correcto. Sólo se corrige la planilla.</li></ul>`,
    days: [
      {
        date: '2026-12-04', dia: 'Viernes 4', titulo: 'Arranque: conocer el examen y empezar', horas: '2–3 bloques', meta: 'Ver cómo es un final real, saber dónde estás parado y arrancar con la Unidad 1.',
        blocks: [
          { hora: '18:00', t: 'Conocer el examen', tasks: [
            task('d0a', 'Leé «Cómo vas a estudiar» (arriba) y la página de Finales: formato, puntaje y cuántas necesitás bien. Prepará una hoja para el cuaderno de errores.', ['finales'], true, true),
            task('d0b2', 'Diagnóstico: el final de diciembre 2023 en modo examen, 40 minutos, sin estudiar. Respondé sólo lo que sepas, entregá y leé la corrección entera. No importa el puntaje.', ['final-2s2023']),
          ] },
          { hora: '19:00', t: 'U1 · Flujos, stocks y tasas de crecimiento', tasks: [
            task('d0d', 'Lecciones 1.1 a 1.3 con recuerdo activo.', ['u1-l1', 'u1-l2', 'u1-l3']),
            task('d0c', 'Recorré la hoja de fórmulas 10 minutos sólo para ubicarte.', ['formulas'], false, true),
          ] },
        ],
        cierre: 'Escribí de memoria 3 cosas que aprendiste hoy y 1 trampa del final que te sorprendió.',
      },
      {
        date: '2026-12-05', dia: 'Sábado 5', titulo: 'Unidad 1 completa y teoría del mercado de trabajo', horas: '6 bloques', meta: 'Cerrar la U1 (TP 1 y 2 y sus preguntas de final) y entender consumo–ocio y la demanda de trabajo.',
        blocks: [
          { hora: '9:00', t: 'Repaso en frío y PBI', tasks: [
            task('d1a', 'Sin mirar: escribí la fórmula de tasa de crecimiento, la de deflactor y la de IPC. Después chequeá.', ['formulas'], true, true),
            task('d1b', 'Lecciones 1.4 y 1.5 (PBI y nominal contra real).', ['u1-l4', 'u1-l5']),
          ] },
          { hora: '10:00', t: 'TP 1 y TP 2 en papel', tasks: [
            task('d1c', 'TP 1 ej. 1 y ej. 2: intento solo, paso a paso del profe y 1 variante.', ['tp1e1', 'tp1e2']),
            task('d1e', 'TP 2 ej. 1 (métodos del PBI).', ['tp2e1']),
          ] },
          { hora: '11:00', t: 'Índices y cierre de U1', tasks: [
            task('d1f', 'TP 2 ej. 2 (índices, deflactor, real y nominal).', ['tp2e2']),
            task('d1g', 'Practicar U1 hasta 70 % o más.', ['u1-quiz']),
          ] },
          { hora: '14:30', t: 'Finales de U1 y preferencias', tasks: [
            task('d1fin', 'Preguntas de finales de la U1 (IPC, deflactor, cambio de base, valor agregado) hasta 60 % o más.', ['fin-u1']),
            task('d1h', 'Lección 2.1 (preferencias y elección óptima).', ['u2-l1']),
          ] },
          { hora: '15:30', t: 'Oferta de trabajo', tasks: [
            task('d1i', 'Lección 2.2: probá cada caso del gráfico consumo–ocio y explicá en voz alta el efecto sustitución y el ingreso. Sale en casi todos los finales.', ['u2-l2']),
          ] },
          { hora: '16:30', t: 'Demanda de trabajo y equilibrio', tasks: [
            task('d1j', 'Lecciones 2.3 y 2.4.', ['u2-l3', 'u2-l4']),
          ] },
          { hora: '17:30', t: 'Si te da el tiempo', tasks: [
            task('d1k', 'Una variante «Nueva al azar» del TP 2 ej. 2.', ['tp2e2'], false, true),
          ] },
        ],
        cierre: 'Antes de dormir, 10 minutos: resumí en 3 líneas cuándo un shock tiene sólo efecto ingreso (transferencia, más horas disponibles, menos beneficios).',
      },
      {
        date: '2026-12-06', dia: 'Domingo 6', titulo: 'Mercado de trabajo en papel y arranca ahorro', horas: '6 bloques', meta: 'Resolver los TP 3 y 4, cerrar la U2 con sus preguntas de final y aprender la elección intertemporal (TP 5).',
        blocks: [
          { hora: '9:00', t: 'Repaso y TP 3', tasks: [
            task('d2a', 'Repaso: Practicar U1, «Repetir las que fallé» (15 minutos).', ['u1-quiz'], true, true),
            task('d2b', 'TP 3 ej. 1 (efectos sustitución e ingreso con flechas).', ['tp3e1']),
          ] },
          { hora: '10:00', t: 'Demanda y equilibrio en papel', tasks: [
            task('d2c', 'TP 3 ej. 2 (demanda de trabajo de una firma).', ['tp3e2']),
            task('d2d', 'TP 4 ej. 1 (equilibrio analítico).', ['tp4e1']),
          ] },
          { hora: '11:00', t: 'Cierre de U2', tasks: [
            task('d2e', 'TP 4 ej. 2.', ['tp4e2']),
            task('d2f', 'Practicar U2 hasta 70 % o más.', ['u2-quiz']),
            task('d2fin', 'Preguntas de finales de la U2 hasta 60 % o más.', ['fin-u2']),
          ] },
          { hora: '14:30', t: 'Dos períodos', tasks: [
            task('d2g', 'Lecciones 3.1 y 3.2 (restricción intertemporal, deudores y acreedores).', ['u3-l1', 'u3-l2']),
          ] },
          { hora: '15:30', t: 'Crédito y TP 5', tasks: [
            task('d2h', 'Lección 3.3 (restricciones al crédito y tasas distintas). Ojo: las restricciones al crédito aparecen en todos los finales.', ['u3-l3']),
            task('d2i', 'TP 5 ej. 1.', ['tp5e1']),
          ] },
          { hora: '16:30', t: 'Óptimo del consumidor', tasks: [
            task('d2j', 'TP 5 ej. 2.', ['tp5e2']),
            task('d2k', 'TP 5 ej. 3 (oferta de ahorro analítica).', ['tp5e3']),
          ] },
          { hora: '17:30', t: 'Si te da el tiempo', tasks: [
            task('d2l', 'Una variante al azar del TP 4 ej. 1 y otra del TP 3 ej. 1.', ['tp4e1', 'tp3e1'], false, true),
          ] },
        ],
        cierre: 'Escribí la tabla: sube r → ¿qué pasa con el ahorro del deudor, del acreedor y del que no es ninguno de los dos? Después chequeá con la lección 3.2.',
      },
      {
        date: '2026-12-07', dia: 'Lunes 7', titulo: 'Inversión, equilibrio general y política fiscal', horas: '6–7 bloques', meta: 'Cerrar la U3 (TP 6 y finales) y aprender cómo el gobierno cambia el ahorro (TP 7).',
        blocks: [
          { hora: '9:00', t: 'Repaso e inversión', tasks: [
            task('d3a', 'Repaso: Practicar U2, «Repetir las que fallé».', ['u2-quiz'], true, true),
            task('d3b', 'Lecciones 3.4 y 3.5 (inversión y shocks en equilibrio general).', ['u3-l4', 'u3-l5']),
          ] },
          { hora: '10:00', t: 'TP 6 · mercado de fondos', tasks: [
            task('d3c', 'TP 6 ej. 1.', ['tp6e1']),
          ] },
          { hora: '11:00', t: 'TP 6 · shocks (de lo más importante del curso)', tasks: [
            task('d3d', 'TP 6 ej. 2: hacé 2 variantes con flechas. Siempre: qué curva se mueve, hacia dónde y por qué.', ['tp6e2']),
          ] },
          { hora: '14:30', t: 'Cierre U3', tasks: [
            task('d3e', 'Practicar U3 hasta 70 % o más.', ['u3-quiz']),
            task('d3fin', 'Preguntas de finales de la U3 hasta 60 % o más.', ['fin-u3']),
          ] },
          { hora: '15:30', t: 'El gobierno, impuestos y Ricardo', tasks: [
            task('d3f', 'Lecciones 4.1 a 4.5. La equivalencia ricardiana y cuándo NO vale (restricciones al crédito, riesgo país) es lo que más preguntan de la U4.', ['u4-l1', 'u4-l2', 'u4-l3', 'u4-l4', 'u4-l5']),
          ] },
          { hora: '16:30', t: 'TP 7', tasks: [
            task('d3h', 'TP 7 ej. 1 (consumo intertemporal con gobierno).', ['tp7e1']),
          ] },
          { hora: '17:30', t: 'Si te da el tiempo', tasks: [
            task('d3i', 'Adelantá el TP 7 ej. 2 (mañana es clave).', ['tp7e2'], false),
          ] },
        ],
        cierre: 'Explicá en voz alta, sin mirar: baja T₁ sin cambiar el gasto. ¿Qué pasa con el ahorro total si nadie tiene restricciones? ¿Y si algunos sí?',
      },
      {
        date: '2026-12-08', dia: 'Martes 8', titulo: 'Fiscal, economía abierta y dinero', horas: '7 bloques', meta: 'Cerrar U4 y U5 con sus finales y aprender dinero (TP 9). La economía abierta es la U3 con la tasa fija: va rápido.',
        blocks: [
          { hora: '9:00', t: 'Repaso y shocks fiscales', tasks: [
            task('d4a', 'Repaso: Practicar U3, «Repetir las que fallé».', ['u3-quiz'], true, true),
            task('d4b', 'TP 7 ej. 2 (shocks con gobierno).', ['tp7e2']),
          ] },
          { hora: '10:00', t: 'Cierre U4', tasks: [
            task('d4d', 'Practicar U4 hasta 70 % o más.', ['u4-quiz']),
            task('d4fin', 'Preguntas de finales de la U4 hasta 60 % o más (es la segunda unidad que más sale).', ['fin-u4']),
          ] },
          { hora: '11:00', t: 'Economía abierta', tasks: [
            task('d4e', 'Lecciones 5.1 a 5.4. Clave: tasa de autarquía mayor o menor que rw, riesgo país y shocks en el país grande.', ['u5-l1', 'u5-l2', 'u5-l3', 'u5-l4']),
          ] },
          { hora: '14:30', t: 'TP 8 y finales de U5', tasks: [
            task('d4f', 'TP 8 ej. 1 (shocks con r = rw) y ej. 2 incisos 1 a 3.', ['tp8e1', 'tp8e2']),
            task('d4fin5', 'Preguntas de finales de la U5 hasta 60 % o más.', ['fin-u5']),
          ] },
          { hora: '15:30', t: 'Dinero y bancos', tasks: [
            task('d4h', 'Lecciones 6.1 a 6.4 (base, multiplicador, teoría cuantitativa).', ['u6-l1', 'u6-l2', 'u6-l3', 'u6-l4']),
          ] },
          { hora: '16:30', t: 'TP 9', tasks: [
            task('d4i', 'TP 9 ej. 1 (multiplicador) y ej. 2 (P = M/kY).', ['tp9e1', 'tp9e2']),
          ] },
          { hora: '17:30', t: 'Baumol-Tobin (sale en casi todos los finales)', tasks: [
            task('d4k', 'Lección 6.5: Tobin y Baumol-Tobin. Aprendé qué pasa con M*, la tenencia y las visitas al banco si suben R, b o Y.', ['u6-l5']),
          ] },
        ],
        cierre: 'Escribí de memoria m = (1 + cu)/(cu + q), P = Mv/Y, π ≈ μ − g y M* = √(2bY/R).',
      },
      {
        date: '2026-12-09', dia: 'Miércoles 9', titulo: 'Finales de dinero, Solow y desempleo', horas: '7 bloques', meta: 'Dominar dinero con preguntas de final (es la unidad que más sale) y cerrar U7 y U8.',
        blocks: [
          { hora: '9:00', t: 'Dinero en formato final', tasks: [
            task('d5b', 'Practicar U6 hasta 70 % o más.', ['u6-quiz']),
            task('d5fin6', 'Preguntas de finales de la U6 hasta 60 % o más (33 preguntas: son más de un quinto del examen).', ['fin-u6']),
          ] },
          { hora: '10:00', t: 'Solow', tasks: [
            task('d5c', 'Lecciones 7.1 a 7.4: jugá con el gráfico de Solow hasta poder predecir qué pasa antes de mover el control. La regla de oro sale casi siempre.', ['u7-l1', 'u7-l2', 'u7-l3', 'u7-l4']),
          ] },
          { hora: '11:00', t: 'TP 10', tasks: [
            task('d5d', 'TP 10 ej. 1 (estado estacionario, estática comparada, transición).', ['tp10e1']),
            task('d5f', 'Lección 7.5 (progreso técnico: qué crece a n + g, a g y a 0) y TP 10 ej. 2.', ['u7-l5', 'tp10e2']),
          ] },
          { hora: '14:30', t: 'Desempleo', tasks: [
            task('d5g', 'Lecciones 8.1 a 8.3 (incluida búsqueda de empleo: sale en muchos finales).', ['u8-l1', 'u8-l2', 'u8-l3']),
            task('d5h', 'TP 11 ej. 1 (U* = σ/(σ + φ) y convergencia).', ['tp11e1']),
          ] },
          { hora: '15:30', t: 'Salarios rígidos', tasks: [
            task('d5i', 'Lección 8.4 y TP 11 ej. 2 (salario mínimo y precios esperados).', ['u8-l4', 'tp11e2']),
          ] },
          { hora: '16:30', t: 'Finales de U7 y U8', tasks: [
            task('d5fin7', 'Preguntas de finales de la U7 hasta 60 % o más.', ['fin-u7']),
            task('d5fin8', 'Preguntas de finales de la U8 hasta 60 % o más.', ['fin-u8']),
          ] },
          { hora: '17:30', t: 'Si te da el tiempo', tasks: [
            task('d5k', 'Ejercicio a desarrollar de Solow o de dinero (formato julio 2025), 30 minutos en papel.', ['desarrollo'], false, true),
            task('d5l', 'Practicar U5 y U7, «Repetir las que fallé».', ['u5-quiz', 'u7-quiz'], false, true),
          ] },
        ],
        cierre: 'Escribí de memoria k*, y*, c*, la regla de oro (PMgK = n + δ, s = α) y U*.',
      },
      {
        date: '2026-12-10', dia: 'Jueves 10', titulo: 'Dos finales cronometrados y cerrar huecos', horas: '6 bloques, cortar a las 21', meta: 'Rendir dos veces como el viernes, corregir y reforzar los temas más flojos.',
        blocks: [
          { hora: '9:00', t: 'Simulacro de final 1 (2 horas)', nota: 'Reloj de 2 horas, sin mirar apuntes, papel y calculadora. Probá la táctica de las dos pasadas.', tasks: [
            task('d6a', 'Simulacro de final: 15 preguntas mezcladas. Apuntá a 39 o más.', ['final-sim']),
          ] },
          { hora: '11:00', t: 'Corrección', tasks: [
            task('d6b', 'Leé la corrección entera, pasá cada error al cuaderno y hacé «Practicar las que fallé».', [], true, true),
          ] },
          { hora: '14:30', t: 'Final completo 2 (otro año)', tasks: [
            task('d6c', 'Final de diciembre 2022 completo en modo examen (o 2019 si ya lo hiciste).', ['final-2s2022']),
          ] },
          { hora: '16:30', t: 'Huecos', tasks: [
            task('d6d', 'Mirá en Finales la columna de tu resultado por tema: repetí las preguntas de las 2 unidades más flojas y releé sus lecciones clave.', ['finales'], true, true),
          ] },
          { hora: '17:30', t: 'Cierre', tasks: [
            task('d6e', 'Escribí la hoja de fórmulas de memoria en una hoja en blanco y compará con la web.', ['formulas'], true, true),
            task('d6f', 'Leé el cuaderno de errores entero.', [], true, true),
            task('d6g', 'Si querés un tercero: el final de diciembre 2019.', ['final-2s2019'], false),
          ] },
        ],
        cierre: 'Nada nuevo después de las 21. Dormí 8 horas: mañana rendís con lo que ya sabés.',
      },
      {
        date: '2026-12-11', dia: 'Viernes 11', titulo: 'Examen', horas: '30 minutos antes', meta: 'Entrar en calor sin cansarte.',
        blocks: [
          { hora: 'Mañana', t: 'Calentamiento', tasks: [
            task('d7a', '20 minutos de hoja de fórmulas: leé, tapá y decila de memoria.', ['formulas'], true, true),
            task('d7b', 'Releé el cuaderno de errores y la lista de trampas típicas (abajo). Nada nuevo.', [], true, true),
            task('d7c', '5 preguntas de final fáciles para entrar en calor (U1 o U8).', ['fin-u1', 'fin-u8'], false, true),
          ] },
        ],
      },
    ],
  };
})();
