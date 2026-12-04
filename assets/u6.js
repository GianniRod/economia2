/* Unidad 6 · Capítulos 10 y 11 · TP 9 (Dinero) — con la solución oficial del TP 9 */
(function () {
  const T = String.raw;
  const { f, ft, pct, pt, pick, table } = App.h;

  /* ------------------------------------------------------------------ */
  /* TP 9 · Ejercicio 1 · oferta de dinero y multiplicador               */
  /* ------------------------------------------------------------------ */
  function tp9aBuild(p) {
    const { M0, cu, q, cu2 } = p;
    const m = (1 + cu) / (cu + q), M1 = m * M0;
    const m2 = (1 + cu2) / (cu2 + q), M1b = m2 * M0;
    const M0n = M1 / m2; // base que mantiene M1
    const qn = (1 + cu2) / m - cu2; // encaje que mantiene m
    const ratio = (1 - q) / (1 + cu);
    const rows = []; let X = M0;
    for (let i = 1; i <= 4; i++) {
      const C = (cu / (1 + cu)) * X, D = X / (1 + cu), R = q * D, L = (1 - q) * D;
      rows.push([String(i), f(X, 2), f(C, 2), f(D, 2), f(R, 2), f(L, 2)]);
      X = L;
    }
    const C = (cu / (1 + cu)) * M1, D = M1 / (1 + cu), R = q * D;
    const enun = T`<p>El Banco Central emite $M_0 = ${ft(M0)}$ (compra dólares y paga con pesos nuevos). El público mantiene circulante en proporción $cu = ${ft(cu)}$ de sus depósitos y el encaje obligatorio es $q = ${ft(q)}$ (sin reservas voluntarias).</p><ol><li>Describí las primeras rondas de creación secundaria.</li><li>Calculá el multiplicador $m$, la oferta de dinero $M_1$ y cómo se reparte entre circulante, depósitos y reservas.</li><li>Si el público sube su preferencia por circulante a $cu' = ${ft(cu2)}$, ¿qué pasa con $m$ y $M_1$?</li><li>¿Qué tendría que hacer el Banco Central para mantener $M_1$ constante? Calculá las dos alternativas.</li></ol>`;
    const steps = [
      { t: 'Inciso 1 · Las rondas', b: T`<p>Cada peso nuevo que entra se reparte: una parte queda como circulante ($\frac{cu}{1+cu}$) y el resto se deposita ($\frac{1}{1+cu}$). El banco encaja $q$ de cada depósito y presta el resto, que vuelve a entrar como pesos nuevos en la ronda siguiente.</p>` + table(['Ronda', 'Pesos nuevos', 'Circulante', 'Depósito', 'Reserva', 'Préstamo'], rows) + T`<p>Cada ronda es $\frac{1-q}{1+cu} = ${ft(ratio, 4)}$ veces la anterior: es una serie geométrica que converge.</p>` },
      { t: 'Inciso 2 · Multiplicador y M1', b: T`$$m = \frac{1 + cu}{cu + q} = \frac{1 + ${ft(cu)}}{${ft(cu)} + ${ft(q)}} = ${ft(m, 4)}$$$$M_1 = m\,M_0 = ${ft(m, 4)}\cdot ${ft(M0)} = ${ft(M1, 2)}$$<p>Reparto: $D = \frac{M_1}{1+cu} = ${ft(D, 2)}$, $C = cu\cdot D = ${ft(C, 2)}$, $R = q\cdot D = ${ft(R, 2)}$. Control: $C + R = ${ft(C + R, 2)} = M_0$ ✓ y $C + D = ${ft(C + D, 2)} = M_1$ ✓.</p>` },
      { t: 'Inciso 3 · Sube cu', b: T`$$m' = \frac{1 + ${ft(cu2)}}{${ft(cu2)} + ${ft(q)}} = ${ft(m2, 4)} < m\qquad M_1' = ${ft(m2, 4)}\cdot ${ft(M0)} = ${ft(M1b, 2)}$$<p>Numerador y denominador suben lo mismo, pero como $q < 1$ el denominador es más chico y la suba pesa más ahí: <b>m baja</b>. Intuición: queda más plata fuera de los bancos y alimenta menos rondas de préstamos. <b>M1 cae</b> ${f(M1 - M1b, 2)}.</p>` },
      { t: 'Inciso 4 · Qué puede hacer el Banco Central', b: T`<p><b>Opción 1: subir la base.</b> Necesita $m'M_0' = mM_0$:</p>$$M_0' = \frac{m}{m'}M_0 = \frac{${ft(m, 4)}}{${ft(m2, 4)}}\cdot ${ft(M0)} = ${ft(M0n, 2)}$$<p>Emite ${f(M0n - M0, 2)} más (comprando activos: dólares, bonos o redescuentos).</p>` + (qn > 0 ? T`<p><b>Opción 2: bajar el encaje</b> para que el multiplicador vuelva a ser $m$: $\frac{1 + cu'}{cu' + q'} = m \Rightarrow q' = \frac{1 + cu'}{m} - cu' = ${ft(qn, 4)}$.</p>` : T`<p><b>Opción 2: bajar el encaje.</b> Acá no alcanza: haría falta un $q'$ negativo (${f(qn, 3)}). El BC no tiene margen y tiene que usar la base.</p>`) },
    ];
    return { enun, steps, arrows: { cols: ['m', 'M1'], rows: [[`cu sube a ${f(cu2)}`, '↓', '↓']] } };
  }
  const tp9aFixed = [
    { M0: 100, cu: 0, q: 0.5, cu2: 0.25 },
    { M0: 200, cu: 0.2, q: 0.1, cu2: 0.4 },
    { M0: 500, cu: 0.5, q: 0.2, cu2: 0.8 },
    { M0: 1000, cu: 0.1, q: 0.25, cu2: 0.3 },
    { M0: 300, cu: 0.3, q: 0.15, cu2: 0.6 },
  ];
  const tp9aRand = (R) => {
    const cu = pick(R, [0, 0.1, 0.2, 0.25, 0.4, 0.5]);
    return { M0: pick(R, [100, 200, 400, 500, 1000]), cu, q: pick(R, [0.1, 0.2, 0.25, 0.3, 0.5]), cu2: cu + pick(R, [0.1, 0.2, 0.3]) };
  };

  /* ------------------------------------------------------------------ */
  /* TP 9 · Ejercicio 2 · teoría cuantitativa                            */
  /* ------------------------------------------------------------------ */
  function tp9bBuild(p) {
    const { k, Y, M, caida, emis } = p;
    const P0 = M / (k * Y), Y1 = Y * (1 - caida), P1 = M / (k * Y1), M2 = M * (1 + emis), P2 = M2 / (k * Y1), Mneed = k * P0 * Y1;
    const enun = T`<p>La demanda de dinero es $M^d = kPY$ con $k = ${ft(k)}$. El producto es $Y = ${ft(Y)}$ y la oferta de dinero $M^s = ${ft(M)}$. Los precios son flexibles y el producto lo determinan los factores reales.</p><ol><li>Calculá el nivel de precios de equilibrio.</li><li>Cae el stock de capital y el producto baja ${pct(caida, 0)}. ¿Qué pasa con P?</li><li>El gobierno intenta suavizar la caída del producto subiendo la oferta de dinero ${pct(emis, 0)}. ¿Qué pasa con Y y con P?</li><li>¿Qué oferta de dinero habría mantenido los precios constantes después de la caída del capital?</li></ol>`;
    const steps = [
      { t: 'Equilibrio inicial', b: T`<p>En equilibrio $M^s = M^d = kPY$, así que:</p>$$P^* = \frac{M^s}{kY} = \frac{${ft(M)}}{${ft(k)}\cdot ${ft(Y)}} = ${ft(P0, 4)}$$` },
      { t: 'Cae el capital', b: T`<p>Con menos K y la misma tecnología y trabajo, el producto cae: $Y' = ${ft(Y1, 2)}$. A cada P se demanda menos dinero (en el gráfico P–M, la recta $P = M/(kY)$ se vuelve <b>más empinada</b>). Con la misma oferta:</p>$$P^{*\prime} = \frac{${ft(M)}}{${ft(k)}\cdot ${ft(Y1, 2)}} = ${ft(P1, 4)} > P^*$$<p>Resultado: <b>Y↓, P↑</b> (sube ${pct(P1 / P0 - 1, 1)}).</p>` },
      { t: 'La emisión no repone el capital', b: T`<p>El dinero es <b>neutral</b>: el producto lo fijan K, L y A, y la emisión no los cambia. Sigue $Y' = ${ft(Y1, 2)}$. La oferta sube a $M^{s\prime} = ${ft(M2, 2)}$:</p>$$P^{*\prime\prime} = \frac{${ft(M2, 2)}}{${ft(k)}\cdot ${ft(Y1, 2)}} = ${ft(P2, 4)}$$<p>Resultado: <b>Y no cambia, P sube todavía más</b> ($P^{*\prime\prime} > P^{*\prime} > P^*$).</p><div data-w="dinero"></div>` },
      { t: 'Dinero que mantiene P', b: T`<p>Para que P quede en ${f(P0, 4)} con el producto nuevo, hay que <b>bajar</b> la oferta:</p>$$M = kP^*Y' = ${ft(k)}\cdot ${ft(P0, 4)}\cdot ${ft(Y1, 2)} = ${ft(Mneed, 2)}$$<p>Moraleja: si cae el producto, emitir agrava la suba de precios; para sostenerlos hay que contraer el dinero en la misma proporción que cayó Y.</p>` },
    ];
    return { enun, steps, arrows: { cols: ['Y', 'P'], rows: [['Cae el capital', '↓', '↑'], ['Después, más emisión', '=', '↑']] } };
  }
  const tp9bFixed = [
    { k: 0.25, Y: 100, M: 100, caida: 0.2, emis: 0.25 },
    { k: 0.2, Y: 500, M: 400, caida: 0.1, emis: 0.2 },
    { k: 0.5, Y: 200, M: 300, caida: 0.25, emis: 0.1 },
    { k: 0.1, Y: 1000, M: 250, caida: 0.15, emis: 0.3 },
    { k: 0.4, Y: 250, M: 500, caida: 0.2, emis: 0.5 },
  ];
  const tp9bRand = (R) => ({ k: pick(R, [0.1, 0.2, 0.25, 0.4, 0.5]), Y: pick(R, [100, 200, 400, 500, 1000]), M: pick(R, [100, 200, 300, 500, 800]), caida: pick(R, [0.1, 0.15, 0.2, 0.25]), emis: pick(R, [0.1, 0.2, 0.25, 0.5]) });

  /* ------------------------------------------------------------------ */
  App.UNITS.push({
    id: 'u6', n: 6, title: 'Dinero, bancos y precios', caps: 'Cap. 10 y 11', tps: 'TP 9',
    order: { q: [1, 1, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5], f: [1, 3, 3, 3, 4, 4, 4, 5, 5] },
    blurb: 'Base monetaria, creación secundaria, multiplicador, corridas, teoría cuantitativa, inflación y la demanda de dinero de Tobin y Baumol-Tobin.',
    lessons: [
      {
        id: 'u6l1', t: 'El dinero y el Banco Central', d: 'Para qué sirve el dinero y cómo se crea la base monetaria.',
        cards: [
          { t: 'Para qué hay dinero', b: T`<p>Hasta ahora la economía era de <b>trueque</b>: cocos por cocos. El dinero <b>parte el trueque en dos</b>: vendés lo tuyo por dinero y con el dinero comprás lo que querés. Así no hace falta la <b>doble coincidencia de deseos</b> (el que tiene gallinas no necesita encontrar un médico que quiera huevos).</p><ul><li><b>Medio de cambio</b>: facilita las transacciones.</li><li><b>Unidad de cuenta</b>: mide las variables nominales.</li></ul><p>El dinero <b>no es un bien</b>: no está en la función de utilidad. Se demanda sólo para comprar cosas. Vale porque todos confían en que otros lo van a aceptar: es <b>dinero fiduciario</b>.</p>`, q: { k: 'vf', q: 'En el modelo, el dinero da utilidad directamente al consumidor.', a: false, why: 'No está en la función de utilidad: sólo sirve para acceder a los bienes.' } },
          { t: 'El balance del Banco Central', b: T`<table><tr><th>Activo</th><th>Pasivo</th></tr><tr><td>Reservas internacionales (dólares, oro, euros)</td><td rowspan="2"><b>Base monetaria</b> = circulante + reservas de los bancos</td></tr><tr><td>Crédito interno (redescuentos a bancos, bonos del gobierno)</td></tr></table><p>El BC no regala los billetes: los <b>cambia por activos</b>. La base monetaria ($M_0$, «dinero de alto poder», <i>outside money</i>) es su pasivo.</p>$$M_0 = BM = CU + RES$$` },
          { t: 'Creación primaria de dinero', b: T`<p>La base <b>sube</b> cuando el BC compra activos (operaciones de mercado abierto):</p><ul><li>compra dólares u oro (sube Reservas internacionales);</li><li>presta al gobierno (compra bonos);</li><li>presta a bancos (redescuentos).</li></ul><p>Eso es <b>creación de base</b> o creación primaria. Si esos activos caen (por ejemplo, vende dólares), el BC «quema billetes»: <b>destrucción de base</b>.</p>`, q: { k: 'mc', q: 'El Banco Central le compra USD 10 millones a un exportador. ¿Qué pasa con la base monetaria?', o: ['Sube', 'Baja', 'No cambia', 'Depende de cu'], a: 0, why: 'Paga con pesos nuevos: sube el activo (reservas) y sube el pasivo (base).' } },
        ],
      },
      {
        id: 'u6l2', t: 'Bancos y creación secundaria', d: 'Cómo los bancos multiplican la base prestando.',
        cards: [
          { t: 'El balance de un banco comercial', b: T`<table><tr><th>Activo</th><th>Pasivo</th></tr><tr><td>Reservas o encajes</td><td rowspan="3">Depósitos</td></tr><tr><td>Préstamos</td></tr><tr><td>Bonos (más líquidos que los préstamos)</td></tr></table><p>Los depósitos son un pasivo del banco. Con ellos presta y cobra intereses. Las <b>reservas</b> son billetes que guarda para los retiros: una parte es <b>legal</b> (la exige el BC) y otra puede ser <b>voluntaria</b>.</p>$$q = res = \frac{\text{Reservas}}{\text{Depósitos}}$$` },
          { t: 'Inside money: dinero que no son billetes', b: T`<p>Cuando pagás con débito, la plata pasa de una cuenta a otra <b>sin salir del sistema bancario</b>: son asientos contables. Ese dinero creado dentro de los bancos es el <b>dinero interno</b> (<i>inside money</i>). La creación secundaria <b>no imprime billetes</b>.</p><p>Por eso la definición de dinero del curso es:</p>$$M_1 = CU + DEP$$<p>Circulante en manos del público más depósitos en cuenta corriente. (M2, M3… suman activos menos líquidos, como plazos fijos.)</p>`, q: { k: 'vf', q: 'Los bancos comerciales crean dinero imprimiendo billetes.', a: false, why: 'Crean dinero prestando: son depósitos, asientos contables. Sólo el BC emite billetes.' } },
          { t: 'Ronda por ronda (el ejemplo del TP 9)', b: T`<p>Con $cu = 0$ y $q = \tfrac12$: el BC emite 100, se depositan en el banco 1, que encaja 50 y presta 50; esos 50 se pagan como sueldos y se depositan en el banco 2, que encaja 25 y presta 25…</p>$$M_1 = 100 + 50 + 25 + 12{,}5 + \dots = 100\cdot\frac{1}{1 - 0{,}5} = 200$$<p>Usamos $1 + x + x^2 + \dots = \frac{1}{1-x}$ si $x < 1$. La base sigue siendo 100: <b>el sistema bancario duplicó el dinero</b>.</p>`, w: 'multi', b2: T`<p>Mové cu y q: con más encaje o más preferencia por circulante, cada ronda es más chica y M1 converge a menos.</p>` },
        ],
      },
      {
        id: 'u6l3', t: 'El multiplicador monetario', d: 'm = (1 + cu)/(cu + q), quién controla M1 y las corridas.',
        cards: [
          { t: 'Deducir el multiplicador', b: T`<p>Definimos $cu = \frac{CU}{DEP}$ (lo elige el público) y $q = \frac{RES}{DEP}$ (encaje). Dividimos arriba y abajo por DEP:</p>$$m = \frac{M_1}{M_0} = \frac{CU + DEP}{CU + RES} = \frac{CU/DEP + 1}{CU/DEP + RES/DEP} = \frac{1 + cu}{cu + q}$$$$M_1 = m\cdot M_0$$<p>Con $q < 1$ (reservas fraccionarias), <b>m &gt; 1</b>.</p>`, q: { k: 'mc', q: 'cu = 0,2 y q = 0,1. ¿Cuánto vale m?', o: ['4', '6', '2', '12'], a: 0, why: '(1 + 0,2)/(0,2 + 0,1) = 1,2/0,3 = 4.' } },
          { t: 'Qué mueve el multiplicador', b: T`<table><tr><th>Cambio</th><th>Por qué</th><th>m</th><th>M1</th></tr><tr><td>q↑</td><td>más reserva por depósito, se presta menos</td><td>↓</td><td>↓</td></tr><tr><td>cu↑</td><td>queda más plata fuera de los bancos</td><td>↓</td><td>↓</td></tr></table><p>Con cu, ojo: sube numerador y denominador <b>en lo mismo</b>, pero como $q < 1$ el denominador es más chico y la suba pesa más ahí: el cociente baja.</p><div class="note"><span class="lbl">el BC no controla M1 del todo</span>Controla $M_0$ y $q$, pero <b>cu lo elige el público</b>. Si cu sube, para mantener $M_1$ puede (1) subir la base: $M_0' = \frac{m}{m'}M_0$, o (2) bajar el encaje q.</div>`, q: { k: 'mc', q: 'El público quiere más efectivo y el BC quiere mantener M1. ¿Qué puede hacer?', o: ['Subir el encaje', 'Bajar la base', 'Subir la base o bajar el encaje', 'Nada'], a: 2, why: 'Tiene que compensar la caída de m: más base o un multiplicador más alto (menos encaje).' } },
          { t: 'Corridas bancarias', b: T`<p>El sistema es de reservas fraccionarias: si <b>todos</b> los depositantes van a retirar a la vez, sólo cobran los primeros. Una corrida se ve como una suba fuerte de <b>cu</b>.</p><ul><li><b>Corrida justificada</b>: el banco prestó mal (insolvente). El BC no debería rescatarlo.</li><li><b>Corrida sin fundamento</b>: el banco es solvente pero ilíquido (prestó a plazos largos). Puede quebrar igual.</li></ul>` },
          { t: 'Prestamista de última instancia', b: T`<p>Ante una corrida a un banco <b>solvente</b>, el BC le presta los billetes que necesita para devolver los depósitos; la corrida se frena y el banco devuelve el préstamo. Esa es la función de <b>prestamista de última instancia</b>.</p><p>En 2001 el BCRA no pudo hacerlo por la <b>convertibilidad</b>: cada peso emitido tenía que estar respaldado por un dólar. Había respaldo para la base, pero <b>no para los depósitos</b> (M1 = m·M0 &gt; M0).</p>`, q: { k: 'vf', q: 'Con la convertibilidad, el BCRA podía emitir para frenar una corrida a un banco solvente.', a: false, why: 'Sólo podía emitir contra dólares: no podía ser prestamista de última instancia.' } },
        ],
      },
      {
        id: 'u6l4', t: 'Teoría cuantitativa e inflación', d: 'Md = kPY, el nivel de precios y π ≈ μ − g.',
        cards: [
          { t: 'La demanda de dinero', b: T`<p>Se demanda dinero para hacer transacciones, y las transacciones dependen del ingreso nominal:</p>$$M^d = kP_tY_t$$<p>$k$ es un número entre 0 y 1 que se supone constante. Es la inversa de la <b>velocidad de circulación</b> $v$ (cuántas veces se usa cada billete por período):</p>$$M\,v = PY\qquad v = \frac{PY}{M} = \frac{1}{k}$$<div class="ex"><span class="lbl">con números</span>PBI nominal 1000 y M = 250: $v = 4$, $k = 0{,}25$. Cada billete se usa 4 veces al año.</div>`, q: { k: 'mc', q: 'PBI nominal = 800 y M = 200. ¿k?', o: ['4', '0,25', '0,4', '1'], a: 1, why: 'v = 800/200 = 4, k = 1/v = 0,25.' } },
          { t: 'El nivel de precios de equilibrio', b: T`<p>La oferta la fija el BC; en equilibrio $M^s = kPY$, así que:</p>$$P^* = \frac{M^s}{kY}$$<p>En un gráfico con M en el eje horizontal y P en el vertical, la demanda es una recta por el origen con pendiente $\frac{1}{kY}$ y la oferta es vertical.</p><ul><li><b>M↑</b>: la oferta se corre a la derecha → <b>P sube</b> en la misma proporción.</li><li><b>Y↑</b>: la demanda se aplana → <b>P baja</b>. <b>Y↓</b> (cae K): la demanda se empina → <b>P sube</b>.</li></ul>`, w: 'dinero' },
          { t: 'Neutralidad del dinero', b: T`<p>Y lo determinan K, L y A (todo lo que vimos antes). El dinero <b>no cambia ninguna variable real</b>: sólo el nivel de precios. Eso es la <b>neutralidad</b>.</p><p>Por eso en el TP 9, si cae el capital y el gobierno emite para «suavizar la caída del producto», <mark>el producto no se recupera y los precios suben todavía más</mark>.</p>`, q: { k: 'mc', q: 'Con la teoría cuantitativa, el BC duplica M. ¿Qué pasa?', o: ['Y se duplica', 'P se duplica, Y igual', 'P y Y suben a la mitad cada uno', 'Nada'], a: 1, why: 'Dinero neutral: P = M/(kY) se duplica y Y no cambia.' } },
          { t: 'Inflación = dinero que crece más que el producto', b: T`<p>Escribimos el equilibrio en t y en t + 1 y dividimos (k se cancela):</p>$$\frac{M_{t+1}}{M_t} = \frac{P_{t+1}Y_{t+1}}{P_tY_t}\;\Rightarrow\; 1 + \mu = (1 + \pi)(1 + g)$$$$\pi \approx \mu - g$$<p>$\mu$: crecimiento del dinero, $g$: crecimiento del producto real (lo da Solow). Hay inflación cuando el BC emite más rápido que lo que crece la economía. Por eso muchos BC trabajan con <b>metas de inflación</b>.</p><div class="ex"><span class="lbl">con números</span>El dinero crece 30 % y el producto 3 %: exacto $1{,}3/1{,}03 - 1 = 26{,}2\%$; aproximado $30 - 3 = 27\%$.</div>`, q: { k: 'mc', q: 'μ = 10 % y g = 4 %. Inflación aproximada:', o: ['14 %', '6 %', '2,5 %', '10 %'], a: 1, why: 'π ≈ μ − g = 6 %.' } },
        ],
      },
      {
        id: 'u6l5', t: 'Demanda de dinero con tasa de interés', d: 'Tobin, Baumol-Tobin, dinero en la restricción y salarios rígidos.',
        cards: [
          { t: 'Tobin: la tasa nominal importa', b: T`$$M^d = P_t\,L(Y_t, R_t)$$<p>L crece con Y (pero <b>menos que proporcional</b>: los ricos diversifican en otros activos) y cae con R (tener efectivo te hace perder la tasa nominal). Con las elasticidades $\eta_Y \le 1$ y $\eta_R < 0$:</p>$$\pi \approx \mu - \eta_Y\,g\quad(\text{ignorando el término de R})$$<p>Como $\eta_Y < 1$, para que los precios no se muevan alcanza con que el dinero crezca <b>menos</b> que el producto.</p>` },
          { t: 'Baumol-Tobin: el costo de ir al banco', b: T`<p>Gastás tu ingreso a ritmo constante. Cada visita al banco cuesta $Pb$ y el efectivo no rinde la tasa R. Si retirás M* por visita, vas $\frac{PY}{M^*}$ veces y tenés en promedio $\frac{M^*}{2}$:</p>$$CT = Pb\,\frac{PY}{M^*} + R\,\frac{M^*}{2}\;\Rightarrow\; M^* = P\sqrt{\frac{2Yb}{R}}\qquad M^d = \frac{M^*}{2}$$$$v = \sqrt{\frac{2YR}{b}}$$<p>La demanda real sube con Y (menos que proporcional) y con b; baja con R. La velocidad sube con Y y R y baja con b.</p>`, q: { k: 'mc', q: 'En Baumol-Tobin, si sube la tasa nominal R:', o: ['Se tiene más efectivo', 'Se va más seguido al banco y baja Md', 'No cambia nada', 'Sube b'], a: 1, why: 'Tener efectivo es más caro: se retira menos cada vez, se va más veces y v sube.' } },
          { t: 'El dinero en la restricción del consumidor', b: T`<p>Si el consumidor guarda dinero de un período al otro, pierde la tasa nominal. La restricción intertemporal queda:</p>$$c_1 + \frac{c_2}{1+r} = Y_1 - T_1 + \frac{Y_2 - T_2}{1+r} - \frac{R}{1+r}\,\frac{M_1}{p_2}$$<p>Los bonos y el ahorro rinden y desaparecen de la RPI; el dinero no rinde y su <b>costo de oportunidad</b> achica la restricción: queda siempre por debajo de la de sin dinero.</p>` },
          { t: 'Emisión y mercado de trabajo', b: T`<table><tr><th>Caso</th><th>Qué pasa si sube M</th></tr><tr><td>Chica, capital libre, salarios flexibles</td><td>Sube P y sube w nominal en la misma proporción: $P\cdot PML$ y la oferta se mueven y <b>L* no cambia</b>. Todo va a precios: neutral.</td></tr><tr><td>Salario nominal rígido</td><td>Sube P, baja w/P, la firma contrata más: <b>Y sube</b>. Sube la demanda de dinero, así que <b>P sube menos</b>.</td></tr><tr><td>Control de capitales</td><td>La gente compra bonos, cae R, sube la demanda de dinero: <b>P sube menos</b> que en el caso neutral.</td></tr></table>`, q: { k: 'vf', q: 'Con salario nominal rígido, una emisión puede subir el producto.', a: true, why: 'Al subir P baja el salario real y se contrata más trabajo.' } },
        ],
      },
    ],
    quiz: [
      { k: 'vf', q: 'El dinero resuelve el problema de la doble coincidencia de deseos.', a: true, why: 'Parte el trueque en dos transacciones.' },
      { k: 'mc', q: '¿Qué es la base monetaria?', o: ['Circulante + depósitos', 'Circulante + reservas de los bancos', 'Depósitos + reservas', 'Las reservas internacionales'], a: 1, why: 'M0 = CU + RES; M1 = CU + DEP.' },
      { k: 'vf', q: 'Un préstamo del banco comercial a una empresa aumenta M1.', a: true, why: 'Se convierte en depósitos de otros: es creación secundaria.' },
      { k: 'mc', q: 'cu = 0 y q = 0,25. ¿m?', o: ['4', '1,25', '0,25', '5'], a: 0, why: '(1 + 0)/(0 + 0,25) = 4.' },
      { k: 'mc', q: 'Sube el encaje obligatorio q. ¿Qué pasa con m y M1 (M0 fijo)?', o: ['m↑, M1↑', 'm↓, M1↓', 'm↓, M1 igual', 'm igual'], a: 1, why: 'Se presta menos de cada depósito.' },
      { k: 'vf', q: 'Si cu sube, el multiplicador sube porque sube el numerador.', a: false, why: 'Sube igual el denominador, y como q < 1 pesa más: m baja.' },
      { k: 'mc', q: 'cu = 0,25, q = 0,25, M0 = 100. ¿M1?', o: ['250', '200', '125', '400'], a: 0, why: 'm = 1,25/0,5 = 2,5 → M1 = 250.' },
      { k: 'mc', q: 'Md = kPY con k = 0,2, Y = 500 y M = 300. ¿P?', o: ['3', '0,3', '30', '1,5'], a: 0, why: 'P = 300/(0,2·500) = 3.' },
      { k: 'mc', q: 'Cae el stock de capital (precios flexibles, M fijo). ¿Qué pasa con P?', o: ['Sube', 'Baja', 'Igual', 'Ambiguo'], a: 0, why: 'Cae Y, cae la demanda de dinero, P = M/(kY) sube.' },
      { k: 'vf', q: 'En la teoría cuantitativa, emitir para compensar la caída del producto la recupera.', a: false, why: 'El dinero es neutral: sólo suben los precios.' },
      { k: 'mc', q: 'El dinero crece 25 % y el producto 5 %. Inflación exacta:', o: ['20 %', '19,05 %', '30 %', '25 %'], a: 1, why: '1,25/1,05 − 1 = 19,05 %. La aproximación da 20 %.' },
      { k: 'vf', q: 'Suponer k constante es suponer que la velocidad del dinero es constante.', a: true, why: 'k = 1/v.' },
      { k: 'mc', q: 'En Baumol-Tobin, si baja el costo de ir al banco b (más cajeros):', o: ['Sube la demanda de dinero', 'Baja la demanda de dinero y sube v', 'No cambia', 'Baja v'], a: 1, why: 'Conviene ir más seguido y tener menos efectivo: v = √(2YR/b) sube.' },
      { k: 'mc', q: 'En el modelo de Tobin, la demanda real de dinero:', o: ['Sube con R', 'Sube con Y menos que proporcionalmente y baja con R', 'No depende de Y', 'Es kY'], a: 1, why: 'L(Y, R) creciente y cóncava en Y, decreciente en R.' },
    ],
    formulas: [
      { n: 'Base monetaria y dinero', tex: T`M_0 = CU + RES,\quad M_1 = CU + DEP`, d: 'Base: billetes del BC. M1: lo que el público usa para pagar.' },
      { n: 'Multiplicador monetario', tex: T`m = \frac{M_1}{M_0} = \frac{1 + cu}{cu + q}`, d: 'cu = CU/DEP, q = RES/DEP.' },
      { n: 'Oferta de dinero', tex: T`M_1 = m\,M_0`, d: 'Base por multiplicador.' },
      { n: 'Base que mantiene M1', tex: T`M_0' = \frac{m}{m'}\,M_0`, d: 'TP 9, inciso 4.' },
      { n: 'Teoría cuantitativa', tex: T`M^d = kPY,\quad Mv = PY,\quad v = \tfrac{1}{k}`, d: 'Demanda de dinero por transacciones.' },
      { n: 'Nivel de precios de equilibrio', tex: T`P^* = \frac{M^s}{kY}`, d: 'Dinero neutral: M↑ ⇒ P↑; Y↓ ⇒ P↑.' },
      { n: 'Inflación y dinero', tex: T`1 + \mu = (1 + \pi)(1 + g),\quad \pi \approx \mu - g`, d: 'Inflación = crecimiento del dinero − del producto.' },
      { n: 'Demanda de Tobin', tex: T`M^d = P\,L(Y, R),\quad \pi \approx \mu - \eta_Y\,g`, d: 'L crece con Y (menos que proporcional) y cae con R.' },
      { n: 'Baumol-Tobin', tex: T`M^* = P\sqrt{\frac{2Yb}{R}},\quad M^d = \frac{M^*}{2},\quad v = \sqrt{\frac{2YR}{b}}`, d: 'Costo de ir al banco vs. interés perdido.' },
    ],
    exercises: [
      {
        id: 'tp9e1', tp: 'TP 9', num: 1, title: 'Oferta de dinero y multiplicador', sum: 'Creación secundaria, deducir m = (1 + cu)/(cu + q), efectos de cu y q y cómo responde el BC.',
        consigna: T`<p>Economía con base monetaria $M_0$; todos eligen la misma fracción de su dinero como circulante y los bancos mantienen sólo reservas obligatorias.</p><ol><li>Describa el proceso de creación secundaria de dinero.</li><li>Muestre que si todos mantienen el mismo cociente circulante/depósitos, $m = \frac{C + D}{C + R} = \frac{cu + 1}{cu + q}$.</li><li>Explique qué sucede con la creación secundaria ante cambios en cu y q. ¿Cómo cambia m?</li><li>Los individuos aumentan la fracción que mantienen como circulante. Si el objetivo es mantener la cantidad de dinero constante, ¿qué podría hacer la autoridad monetaria?</li></ol>`,
        plan: T`<ol><li>Inciso 1: contalo con un ejemplo (el profe usa cu = 0, q = ½ y 100 pesos nuevos) y armá la tabla de rondas: depósito, reserva, préstamo.</li><li>Inciso 2: dividí numerador y denominador por D y reemplazá C/D = cu y R/D = q.</li><li>Inciso 3: q↑ sube sólo el denominador; cu↑ sube los dos lo mismo, pero el denominador es más chico.</li><li>Inciso 4: dos herramientas: base (M0) y encaje (q).</li></ol>`,
        profe: [
          { t: 'Inciso 1 · Notación y supuestos', b: T`$$M_0 = C + R\qquad M_1 = C + D\qquad cu = \frac{C}{D}\qquad q = \frac{R}{D}$$<p>Ejemplo: $cu = 0$ (los trabajadores depositan todo lo que cobran) y $q = \tfrac12$ (el BC exige encajar la mitad). Sin encaje, los bancos prestarían todo (las reservas no rinden).</p>` },
          { t: 'Inciso 1 · Las rondas', b: T`<p>El BC compra dólares a la empresa 0 y paga con 100 pesos nuevos. La empresa paga sueldos, los trabajadores depositan los 100 en el banco 1: $M_0 = 100$, $M_1 = 100$.</p>` + table(['Banco', 'Nuevo depósito', 'Reserva obligatoria', 'Nuevo préstamo', 'M1 acumulado'], [['1', '100', '50', '50', '100'], ['2', '50', '25', '25', '150'], ['3', '25', '12,50', '12,50', '175'], ['4', '12,50', '6,25', '6,25', '187,50'], ['…', '…', '…', '…', '→ 200']]) + T`<p>El préstamo de cada banco se paga como sueldo y se deposita en el siguiente. Los depósitos anteriores siguen existiendo: M1 crece mientras la base sigue en 100.</p>` },
          { t: 'Inciso 2 · Deducción', b: T`$$m = \frac{C + D}{C + R}\cdot\frac{1/D}{1/D} = \frac{C/D + D/D}{C/D + R/D} = \frac{cu + 1}{cu + q}\;\Rightarrow\; M_1 = \frac{cu + 1}{cu + q}M_0$$<p>En el ejemplo: $m = \frac{1 + 0}{0 + 1/2} = 2$ y $M_1 = 200$: el límite de las rondas.</p><p>La resolución también lo escribe con $c = \frac{C}{C + D}$ (fracción en circulante, $cu = \frac{c}{1-c}$): $m = \frac{1}{1 - (1-q)(1-c)}$.</p>` },
          { t: 'Inciso 3 · Cambios en cu y q', b: T`<p><b>q↑</b>: hay que retener más por cada depósito, se presta menos, las rondas son menores. El numerador no cambia y el denominador sube: <b>m↓, M1↓</b>.</p><p><b>cu↑</b>: más dinero queda fuera de los bancos, menos depósitos alimentan las rondas. Numerador y denominador suben lo mismo, pero como $0 < q < 1$ el denominador es menor y la suba pesa más ahí: <b>m↓, M1↓</b>.</p>` + table(['Cambio', 'Creación secundaria', 'm', 'M1'], [['q↑', 'más reservas por depósito, menos préstamos', '↓', '↓'], ['cu↑', 'menos fondos vuelven al sistema bancario', '↓', '↓']]) + T`<p>Una baja de q o de cu da el efecto inverso.</p>` },
          { t: 'Inciso 4 · Reacción del Banco Central', b: T`<p>Con M0 y q fijos: cu↑ ⇒ m↓ ⇒ $M_1 = mM_0$↓. Para compensar:</p><ul><li><b>Aumentar la base</b>: de $m'M_0' = mM_0$ sale $M_0' = \frac{m}{m'}M_0 > M_0$. El BC compra activos y emite pesos.</li><li><b>Reducir el encaje</b>: q↓ ⇒ m↑, si tiene margen para hacerlo.</li></ul>` },
        ],
        errores: ['Confundir M0 (circulante + reservas) con M1 (circulante + depósitos).', 'Decir que cu↑ sube m «porque sube el numerador»: sube también el denominador y pesa más.', 'En el inciso 4 proponer subir el encaje: eso baja más todavía el multiplicador.'],
        practice: { fixed: tp9aFixed, random: tp9aRand, build: tp9aBuild },
      },
      {
        id: 'tp9e2', tp: 'TP 9', num: 2, title: 'Equilibrio en el mercado de dinero', sum: 'Con Md = kPY: qué pasa con P si cae el capital y si después el gobierno emite.',
        consigna: T`<p>Considere una economía donde la demanda de dinero es $M^d = kPY$.</p><ol><li>¿Cuál es el efecto sobre el nivel de precios de una caída en el stock de capital?</li><li>Suponga que el gobierno intenta suavizar la caída del producto mediante un aumento en la oferta de dinero. ¿Cuál sería el efecto sobre el producto? ¿Qué pasaría con el nivel de precios?</li></ol>`,
        plan: T`<ol><li>Escribí el equilibrio: $M^s = kP^*Y \Rightarrow P^* = \frac{M^s}{kY}$. Supuestos: k constante, precios flexibles, Y lo fijan los factores reales.</li><li>Dibujá P en el eje vertical y M en el horizontal: oferta vertical, demanda $P = M/(kY)$ (recta por el origen).</li><li>Caída de K: ¿qué le pasa a Y? ¿Y a la pendiente de la demanda?</li><li>Emisión: ¿cambia Y? (no: el dinero es neutral). Corré la oferta.</li></ol>`,
        profe: [
          { t: 'Equilibrio inicial', b: T`<p>k constante, precios flexibles, el producto lo determinan los factores reales. En equilibrio:</p>$$M^s = kP^*Y\;\Rightarrow\; P^* = \frac{M^s}{kY}$$<div data-w="dinero"></div>` },
          { t: 'Inciso 1 · Cae el stock de capital', b: T`<ol><li>Con la tecnología y el trabajo dados, menos capital reduce el producto: $K\downarrow$, $Y' < Y$.</li><li>A cada nivel de precios cae la demanda de dinero: $kPY' < kPY$. Como $P = \frac{M^d}{kY}$, la curva se vuelve <b>más empinada</b>.</li><li>Con la oferta constante sube el precio: $P^{*\prime} = \frac{M^s}{kY'} > \frac{M^s}{kY} = P^*$.</li></ol><p>Resultado: <b>Y↓, P↑</b>. La oferta de dinero no cambia.</p>` },
          { t: 'Inciso 2 · Más oferta de dinero', b: T`<ol><li>La expansión <b>no repone el capital perdido</b>: el producto sigue en $Y'$.</li><li>La oferta se corre a la derecha: $M^{s\prime} > M^s$.</li><li>$P^{*\prime\prime} = \frac{M^{s\prime}}{kY'} > \frac{M^s}{kY'} = P^{*\prime}$.</li></ol>` + table(['Situación', 'Oferta', 'Producto', 'Precios'], [['Inicial', 'Ms', 'Y', 'P* = Ms/(kY)'], ['Cae el capital', 'Ms', "Y' < Y", "P*' = Ms/(kY')"], ['Expansión posterior', "Ms' > Ms", "Y'", "P*'' = Ms'/(kY')"]]) + T`<p><b>Conclusión</b>: la caída del capital baja el producto y sube los precios; la emisión posterior sube aún más los precios sin recuperar el producto.</p>` },
        ],
        errores: ['Decir que la emisión sube el producto: en este modelo el dinero es neutral.', 'Mover la oferta de dinero cuando cae el capital: lo que cambia es la demanda (Y).', 'Dibujar la demanda con pendiente negativa: con P en el eje vertical, P = M/(kY) es una recta creciente por el origen.'],
        practice: { fixed: tp9bFixed, random: tp9bRand, build: tp9bBuild },
      },
    ],
  });
})();
