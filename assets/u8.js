/* Unidad 8 · Capítulo 7 (Desempleo) · TP 11 (sin solución oficial: resuelto con el método del capítulo 7) */
(function () {
  const T = String.raw;
  const { f, ft, pct, pt, pick, table } = App.h;

  /* ------------------------------------------------------------------ */
  /* TP 11 · Ejercicio 1 · desempleo de largo plazo                      */
  /* ------------------------------------------------------------------ */
  function tp11aBuild(p) {
    const { sg, ph, U0, sg2, ph2 } = p;
    const Us = sg / (sg + ph), rows = []; let U = U0;
    for (let t = 0; t <= 5; t++) { rows.push([String(t), pct(U, 2), pct(U - Us, 2)]); U = sg + (1 - sg - ph) * U; }
    const Ua = sg2 / (sg2 + ph), Ub = sg / (sg + ph2);
    const enun = T`<p>La fuerza laboral es constante y todos los que están en edad de trabajar participan. Por período se destruye una fracción $\sigma = ${pt(sg, 1)}$ de los empleos y consigue trabajo una fracción $\phi = ${pt(ph, 1)}$ de los desempleados. Hoy la tasa de desempleo es $U_0 = ${pt(U0, 1)}$.</p><ol><li>Encontrá la ecuación que relaciona $U_{t+1}$ con $U_t$ y la tasa de desempleo de estado estacionario.</li><li>Calculá los primeros períodos y mostrá gráficamente la convergencia.</li><li>¿Qué pasa con $U^*$ si σ sube a ${pct(sg2, 1)}? ¿Y si φ sube a ${pct(ph2, 1)} (con σ original)?</li></ol>`;
    const steps = [
      { t: 'Inciso 1 · La ecuación de movimiento', b: T`<p>Los desempleados cambian por los que pierden el trabajo menos los que lo consiguen: $\Delta D = \sigma E_t - \phi D_t$. Con $E = FL - D$ y dividiendo por FL (constante):</p>$$U_{t+1} = \sigma + (1 - \sigma - \phi)\,U_t = ${ft(sg, 3)} + ${ft(1 - sg - ph, 3)}\,U_t$$<p>En el estado estacionario $U_{t+1} = U_t = U^*$:</p>$$U^* = \frac{\sigma}{\sigma + \phi} = \frac{${ft(sg, 3)}}{${ft(sg + ph, 3)}} = ${pt(Us, 2)}$$<p>Y la tasa de empleo: $\frac{E^*}{FL} = \frac{\phi}{\sigma + \phi} = ${pt(1 - Us, 2)}$.</p>` },
      { t: 'Inciso 2 · Convergencia', b: table(['t', 'U_t', 'distancia a U*'], rows) + T`<p>Cada período la distancia a $U^*$ se multiplica por $1 - \sigma - \phi = ${ft(1 - sg - ph, 3)}$, que está entre 0 y 1: ${U0 > Us ? 'el desempleo <b>baja</b>' : 'el desempleo <b>sube</b>'} hacia $U^*$ sin pasarse. En el gráfico de $U_{t+1}$ contra $U_t$, la recta tiene pendiente menor que 1 y corta la de 45° en $U^*$: la «escalera» converge.</p><div data-w="desemp" data-o="s=${sg};p=${ph};u=${U0}"></div>` },
      { t: 'Inciso 3 · Estática comparada', b: T`$$\frac{\partial U^*}{\partial \sigma} = \frac{\phi}{(\sigma + \phi)^2} > 0\qquad \frac{\partial U^*}{\partial \phi} = -\frac{\sigma}{(\sigma + \phi)^2} < 0$$<p>Si σ sube a ${pct(sg2, 1)}: $U^* = ${pt(Ua, 2)}$ (<b>sube</b>). Si φ sube a ${pct(ph2, 1)}: $U^* = ${pt(Ub, 2)}$ (<b>baja</b>). Si σ y φ cambian <b>en la misma proporción</b>, $U^*$ no cambia (sólo depende del cociente).</p>` },
    ];
    return { enun, steps, arrows: { cols: ['U*'], rows: [['σ↑ (más destrucción)', '↑'], ['φ↑ (más creación)', '↓'], ['σ y φ suben 10 % los dos', '=']] } };
  }
  const tp11aFixed = [
    { sg: 0.01, ph: 0.15, U0: 0.1, sg2: 0.02, ph2: 0.2 },
    { sg: 0.02, ph: 0.18, U0: 0.05, sg2: 0.03, ph2: 0.25 },
    { sg: 0.03, ph: 0.27, U0: 0.2, sg2: 0.04, ph2: 0.3 },
    { sg: 0.05, ph: 0.45, U0: 0.02, sg2: 0.06, ph2: 0.55 },
    { sg: 0.015, ph: 0.1, U0: 0.25, sg2: 0.025, ph2: 0.15 },
  ];
  const tp11aRand = (R) => { const sg = pick(R, [0.01, 0.02, 0.03, 0.04, 0.05]), ph = pick(R, [0.1, 0.15, 0.2, 0.3, 0.4]); return { sg, ph, U0: pick(R, [0.02, 0.05, 0.15, 0.2, 0.3]), sg2: sg + pick(R, [0.01, 0.02]), ph2: ph + pick(R, [0.05, 0.1]) }; };

  /* ------------------------------------------------------------------ */
  /* TP 11 · Ejercicio 2 · rigideces                                     */
  /* ------------------------------------------------------------------ */
  function tp11bBuild(p) {
    const { A, a, K, P, Ls, wmin, Pe, Pr } = p;
    const om = (1 - a) * A * Math.pow(K / Ls, a), wstar = P * om;
    const Nd = (w, Pp) => K * Math.pow(((1 - a) * A * Pp) / w, 1 / a);
    const Y = (N) => A * Math.pow(K, a) * Math.pow(N, 1 - a);
    const bind = wmin > wstar, Nmin = bind ? Nd(wmin, P) : Ls;
    const wn = Pe * om, Nex = Nd(wn, Pr);
    const enun = T`<p>$Y = AK^{\alpha}N^{1-\alpha}$ con $A = ${ft(A)}$, $\alpha = ${ft(a)}$, $K = ${ft(K)}$, $P = ${ft(P)}$ y oferta de trabajo inelástica $L^s = ${ft(Ls)}$.</p><ol><li>Encontrá la demanda de trabajo.</li><li>¿Qué pasa si se fija un salario nominal mínimo $\underline{w} = ${ft(wmin)}$?</li><li>La firma decide cuánto contratar con anticipación, usando un precio esperado $P^e$. Encontrá la demanda en función de $w$ y $P^e$.</li><li>El salario nominal se pactó para que con $P^e = ${ft(Pe)}$ haya pleno empleo, pero el precio resulta $P = ${ft(Pr)}$. ¿Qué pasa en el mercado de trabajo?</li></ol>`;
    const steps = [
      { t: 'Inciso 1 · Demanda de trabajo', b: T`<p>La firma contrata hasta que la PML iguala el salario real:</p>$$(1-\alpha)AK^{\alpha}N^{-\alpha} = \frac{w}{P}\;\Rightarrow\; N^d = K\left(\frac{(1-\alpha)A\,P}{w}\right)^{\frac{1}{\alpha}}$$<p>Decrece con el salario real; sube con A y con K.</p>` },
      { t: 'Inciso 2 · Equilibrio y salario mínimo', b: T`<p>Sin mínimo, como la oferta es vertical en ${f(Ls)}: $\left(\frac{w}{P}\right)^* = (1-\alpha)A\left(\frac{K}{L^s}\right)^{\alpha} = ${ft(om, 4)}$, o sea $w^* = ${ft(wstar, 4)}$, con $N = ${ft(Ls)}$ e $Y = ${ft(Y(Ls), 2)}$.</p>` + (bind ? T`<p>$\underline{w} = ${ft(wmin)} > w^*$: el mínimo <b>es efectivo</b>. La firma contrata sobre su demanda:</p>$$N^d = ${ft(K)}\left(\frac{${ft((1 - a) * A)}\cdot ${ft(P)}}{${ft(wmin)}}\right)^{${ft(1 / a, 3)}} = ${ft(Nmin, 2)}$$<p>Desempleo: $L^s - N^d = ${ft(Ls - Nmin, 2)}$, una tasa de ${pt((Ls - Nmin) / Ls, 1)}. El producto cae a $Y = ${ft(Y(Nmin), 2)}$. Como todo precio mínimo por encima del equilibrio, genera <b>exceso de oferta</b> de trabajo.</p>` : T`<p>$\underline{w} = ${ft(wmin)} \le w^*$: el mínimo <b>no es efectivo</b>. El mercado sigue en $w^*$ con pleno empleo: no pasa nada.</p>`) + T`<div data-w="salmin" data-o="A=${A};a=${a};K=${K};L=${Ls};w=${wmin / P}"></div>` },
      { t: 'Inciso 3 · Demanda con precio esperado', b: T`<p>La firma no conoce P cuando contrata: usa $P^e$.</p>$$N^d = K\left(\frac{(1-\alpha)A\,P^e}{w}\right)^{\frac{1}{\alpha}}$$<p>Contrata según el salario real <b>esperado</b> $w/P^e$.</p>` },
      { t: 'Inciso 4 · Sorpresa deflacionaria (P < Pe)', b: T`<p>Con pleno empleo esperado, el salario nominal pactado es $w = P^e\cdot\left(\frac{w}{P}\right)^* = ${ft(wn, 4)}$. El precio resulta ${ft(Pr)} &lt; ${ft(Pe)}, así que el salario real efectivo es:</p>$$\frac{w}{P} = ${ft(wn / Pr, 4)} > \left(\frac{w}{P}\right)^* = ${ft(om, 4)}$$<p>El trabajo resultó <b>más caro de lo previsto</b>. Al salario real efectivo la firma sólo quiere</p>$$N^d = ${ft(K)}\left(\frac{${ft((1 - a) * A)}\cdot ${ft(Pr)}}{${ft(wn, 4)}}\right)^{${ft(1 / a, 3)}} = ${ft(Nex, 2)}$$<p>Si ya contrató con $P^e$, ese período paga salarios reales más altos y gana menos (contrató de más: su PML es menor que w/P); en cuanto puede ajustar, despide: <b>desempleo de ${ft(Ls - Nex, 2)}</b> (${pct((Ls - Nex) / Ls, 1)}). Es la idea del capítulo 7: con salarios nominales pactados según expectativas, $\frac{w}{P} = \frac{1+\pi^e}{1+\pi}\left(\frac{w}{P}\right)^{FE}$ y <mark>las sorpresas de deflación ($\pi < \pi^e$) generan desempleo</mark>.</p>` },
    ];
    return { enun, steps };
  }
  const tp11bFixed = [
    { A: 1, a: 0.5, K: 100, P: 1, Ls: 100, wmin: 1, Pe: 1, Pr: 0.8 },
    { A: 2, a: 0.5, K: 100, P: 1, Ls: 100, wmin: 1.5, Pe: 1.2, Pr: 1 },
    { A: 1, a: 0.5, K: 400, P: 2, Ls: 100, wmin: 1.5, Pe: 2, Pr: 1.6 },
    { A: 1, a: 0.3, K: 200, P: 1, Ls: 100, wmin: 1.2, Pe: 1.1, Pr: 1 },
    { A: 1.5, a: 0.4, K: 100, P: 1.5, Ls: 150, wmin: 1.5, Pe: 1.5, Pr: 1.2 },
  ];
  const tp11bRand = (R) => { const P = pick(R, [1, 1.5, 2]), Pe = pick(R, [1, 1.2, 1.5]); return { A: pick(R, [1, 1.5, 2]), a: pick(R, [0.3, 0.4, 0.5]), K: pick(R, [100, 200, 400]), P, Ls: pick(R, [100, 150, 200]), wmin: pick(R, [0.5, 1, 1.5, 2]) * P, Pe, Pr: Math.round(Pe * pick(R, [0.75, 0.8, 0.9]) * 100) / 100 }; };

  /* ------------------------------------------------------------------ */
  App.UNITS.push({
    id: 'u8', n: 8, title: 'Desempleo', caps: 'Cap. 7', tps: 'TP 11',
    order: { q: [1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 4], f: [1, 2, 2, 3, 3, 4, 4] },
    blurb: 'Definiciones, flujos de creación y destrucción, tasa natural, búsqueda de empleo y salarios rígidos.',
    lessons: [
      {
        id: 'u8l1', t: 'Definiciones y hechos', d: 'Quién es desempleado y cómo se mueve el desempleo.',
        cards: [
          { t: 'Las definiciones', b: T`<ul><li><b>Población en edad de trabajar (PE)</b>: 15 a 65 años.</li><li><b>Empleados (E)</b>: trabajan.</li><li><b>Desempleados (D)</b>: no trabajan y <b>buscan</b> trabajo.</li><li><b>Fuerza laboral</b>: $FL = D + E$. Los que ni trabajan ni buscan están <b>fuera de la fuerza laboral</b> (NFL): $PE = FL + NFL$.</li></ul>$$U = \frac{D}{FL} = \frac{D}{D + E}$$<p>En los modelos anteriores había <b>pleno empleo</b>: nadie que quisiera trabajar al salario de mercado se quedaba sin trabajo. En la realidad hay desempleo.</p>`, q: { k: 'mc', q: 'E = 900, D = 100, NFL = 500. ¿Tasa de desempleo?', o: ['10 %', '6,7 %', '11,1 %', '40 %'], a: 0, why: 'U = 100/(100 + 900). Los NFL no cuentan.' } },
          { t: 'Regularidades', b: T`<ul><li>El empleo y las horas trabajadas son <b>procíclicos</b>; el empleo sube menos que el PBI (incertidumbre sobre el boom y costo de entrenar).</li><li>La tasa de desempleo es <b>contracíclica</b>.</li><li>Más desempleo en <b>jóvenes</b> que en adultos y en <b>mujeres</b> que en hombres.</li><li>En Argentina las horas por trabajador se mueven más que el empleo (despedir es caro: se alargan los turnos).</li></ul>`, q: { k: 'vf', q: 'La tasa de desempleo es procíclica.', a: false, why: 'Baja en los booms: es contracíclica. El empleo sí es procíclico.' } },
        ],
      },
      {
        id: 'u8l2', t: 'Creación y destrucción de empleo', d: 'Flujos, tasa natural U* = σ/(σ + φ) y convergencia.',
        cards: [
          { t: 'Los flujos', b: T`<p>Supuestos: NFL = 0, FL constante. Cada período se destruye una fracción σ de los empleos y consigue trabajo una fracción φ de los desempleados:</p>$$\Delta E = \phi D_t - \sigma E_t\qquad \Delta D = \sigma E_t - \phi D_t$$<p>Reemplazando $E = FL - D$ y dividiendo por FL:</p>$$U_{t+1} = \sigma + (1 - \sigma - \phi)\,U_t$$` },
          { t: 'La tasa natural de desempleo', b: T`<p>En el estado estacionario $U_{t+1} = U_t$:</p>$$U^* = \frac{\sigma}{\sigma + \phi}\qquad \frac{E^*}{FL} = \frac{\phi}{\sigma + \phi}$$<div class="ex"><span class="lbl">ejemplo del capítulo</span>σ = 1 %, φ = 15 %: $U^* = \frac{1}{16} = 6{,}25\%$. Si arrancás con U = 10 %, el desempleo va bajando 9,4 %, 8,9 %… hacia 6,25 %.</div>`, w: 'desemp', q: { k: 'mc', q: 'σ = 2 % y φ = 18 %. ¿U*?', o: ['10 %', '11,1 %', '2 %', '20 %'], a: 0, why: '0,02/0,20 = 10 %.' } },
          { t: 'Estática comparada y gráfico', b: T`$$\frac{\partial U^*}{\partial \sigma} = \frac{\phi}{(\sigma+\phi)^2} > 0\qquad \frac{\partial U^*}{\partial \phi} = -\frac{\sigma}{(\sigma+\phi)^2} < 0$$<p>Más destrucción sube U*; más creación la baja; si las dos cambian en la misma proporción, U* no cambia.</p><p>Gráfico: $U_{t+1}$ contra $U_t$. La recta arranca en σ y tiene pendiente $1 - \sigma - \phi < 1$; corta la de 45° en U*. Desde cualquier $U_0$ la economía <b>converge</b>.</p><p>Determinantes de la tasa natural: seguro de desempleo, salario mínimo, sindicatos, educación, experiencia.</p>`, q: { k: 'vf', q: 'Si σ y φ se duplican, la tasa natural de desempleo se duplica.', a: false, why: 'U* = σ/(σ + φ) depende sólo del cociente: no cambia.' } },
        ],
      },
      {
        id: 'u8l3', t: 'Búsqueda de empleo', d: 'Salario de reserva, valor de esperar y duración del desempleo.',
        cards: [
          { t: 'Aceptar o seguir buscando', b: T`<p>Un desempleado cobra $w_U$ (seguro de desempleo más el valor de su tiempo) y recibe ofertas con salarios al azar. Si acepta, deja de buscar. Por eso <b>esperar tiene valor</b>: es una <b>opción</b> (el derecho, no la obligación, de aceptar algo mejor).</p><p>Acepta toda oferta mayor que su <b>salario de reserva</b> $\bar{w}$ (el que lo deja indiferente), con $\bar{w} \ge w_U$.</p>$$\text{valor de la opción de esperar} = \bar{w} - w_U$$` },
          { t: 'Duración del desempleo', b: T`<p>La probabilidad de recibir una oferta aceptable por período es la tasa de creación:</p>$$\phi = P(w > \bar{w}) = 1 - \int_0^{\bar{w}} p(w)\,dw\qquad t_D = \frac{1}{\phi}$$<ul><li>Más paciencia o más incertidumbre → $\bar{w}$ más alto → φ más bajo → <b>más duración</b>.</li><li>Jóvenes y mujeres: salario de reserva más alto → más desempleo.</li><li>Boom: la distribución de ofertas se corre a la derecha → φ sube → menos duración.</li></ul>`, q: { k: 'mc', q: 'φ = 25 % por mes. ¿Duración media del desempleo?', o: ['4 meses', '25 meses', '0,25 meses', '1 mes'], a: 0, why: 't_D = 1/φ = 4.' } },
          { t: 'Destrucción de empleo', b: T`<p>σ depende de la calidad del <i>match</i>, que se va revelando con el tiempo, y de shocks (a la demanda de la firma o al valor del tiempo del trabajador). Los jóvenes duran menos en el empleo: la firma sabe poco de ellos y ellos siguen buscando algo mejor.</p>`, q: { k: 'vf', q: 'Según el modelo de búsqueda, reducir la incertidumbre de la economía sube la tasa de creación de empleo.', a: true, why: 'Baja el valor de esperar: el salario de reserva baja y φ sube.' } },
        ],
      },
      {
        id: 'u8l4', t: 'Salarios rígidos', d: 'Salario mínimo, sindicatos, contratos y expectativas.',
        cards: [
          { t: 'Salario mínimo', b: T`<p>Si el salario real está fijo por encima del de equilibrio, a ese salario se ofrece más trabajo del que se demanda: <b>desempleo</b> = $L^s - L^d$. Como todo precio mínimo efectivo.</p>`, w: 'salmin' },
          { t: 'Insiders, outsiders y contratos', b: T`<ul><li><b>Insider–outsider</b>: el sindicato negocia el salario mirando sólo la oferta de sus miembros; ese salario queda por encima del de equilibrio y los de afuera no consiguen trabajo.</li><li><b>Contratos</b>: si el salario nominal está fijado por contrato y llega una recesión, no puede bajar: el ajuste se hace con <b>despidos</b>. Con mucho trabajo en negro, los salarios son más flexibles.</li></ul>` },
          { t: 'Expectativas de inflación', b: T`<p>El salario se negocia hoy para mañana con el precio esperado: $w_{t+1} = p^e_{t+1}\left(\frac{w}{p}\right)^{FE}$. El salario real efectivo es:</p>$$\frac{w_{t+1}}{p_{t+1}} = \frac{1 + \pi^e}{1 + \pi}\left(\frac{w}{p}\right)^{FE}$$<p>Si $\pi < \pi^e$ (sorpresa deflacionaria), el salario real queda <b>arriba</b> del de pleno empleo: <mark>desempleo</mark>. Si el gobierno quiere salarios reales más bajos, tiene que generar sorpresas inflacionarias.</p>`, q: { k: 'mc', q: 'Se esperaba 20 % de inflación y fue 10 %. ¿Qué pasa con el salario real y el empleo?', o: ['w/P↓, empleo↑', 'w/P↑, empleo↓', 'Nada', 'w/P↑, empleo↑'], a: 1, why: 'w/P = (1,2/1,1)·(w/P)^FE > (w/P)^FE: el trabajo resulta caro.' } },
        ],
      },
    ],
    quiz: [
      { k: 'vf', q: 'Una persona que no trabaja y no busca trabajo es desempleada.', a: false, why: 'Está fuera de la fuerza laboral.' },
      { k: 'mc', q: 'FL = 2000 y E = 1850. ¿U?', o: ['7,5 %', '8,1 %', '92,5 %', '15 %'], a: 0, why: 'D = 150; 150/2000.' },
      { k: 'vf', q: 'El empleo es procíclico.', a: true, why: 'Sube en los booms, aunque menos que el PBI.' },
      { k: 'mc', q: 'σ = 1 % y φ = 15 %. ¿U*?', o: ['6,25 %', '6,67 %', '1 %', '15 %'], a: 0, why: '1/16.' },
      { k: 'mc', q: 'Sube la tasa de destrucción de empleo σ. ¿U*?', o: ['Sube', 'Baja', 'Igual', 'Ambiguo'], a: 0, why: '∂U*/∂σ = φ/(σ + φ)² > 0.' },
      { k: 'mc', q: '¿Cuál es la pendiente de U_{t+1} como función de U_t?', o: ['σ', '1 − σ − φ', 'σ + φ', 'φ'], a: 1, why: 'U_{t+1} = σ + (1 − σ − φ)U_t.' },
      { k: 'vf', q: 'Si la economía arranca con U0 > U*, el desempleo baja período a período hacia U*.', a: true, why: 'La pendiente está entre 0 y 1: converge sin oscilar.' },
      { k: 'mc', q: 'En el modelo de búsqueda, el valor de la opción de esperar es:', o: ['w̄ − wU', 'wU', '1/φ', 'φ'], a: 0, why: 'La distancia entre el salario de reserva y lo que cobra desempleado.' },
      { k: 'mc', q: 'Un seguro de desempleo más generoso (sube wU):', o: ['baja la duración', 'sube el salario de reserva y la duración', 'no cambia nada', 'sube φ'], a: 1, why: 'Esperar cuesta menos.' },
      { k: 'vf', q: 'Un boom (ofertas salariales más altas) baja la duración del desempleo.', a: true, why: 'Sube la probabilidad de una oferta mayor que el salario de reserva.' },
      { k: 'mc', q: 'A = 1, α = 0,5, K = 100, P = 1, Ls = 100 y salario mínimo w = 1. ¿Empleo?', o: ['100', '25', '50', '75'], a: 1, why: 'N = 100·(0,5/1)² = 25: desempleo de 75.' },
      { k: 'vf', q: 'Un salario mínimo por debajo del de equilibrio genera desempleo.', a: false, why: 'No es efectivo: el mercado sigue en el equilibrio.' },
      { k: 'mc', q: 'Si la inflación resulta menor que la esperada, con salarios pactados:', o: ['Baja el salario real', 'Sube el salario real y hay desempleo', 'No pasa nada', 'Sube el empleo'], a: 1, why: 'w/P = (1 + πe)/(1 + π)·(w/P)^FE.' },
    ],
    formulas: [
      { n: 'Tasa de desempleo', tex: T`U = \frac{D}{FL} = \frac{D}{D + E},\quad PE = FL + NFL`, d: 'Los que no buscan no cuentan.' },
      { n: 'Dinámica del desempleo', tex: T`U_{t+1} = \sigma + (1 - \sigma - \phi)\,U_t`, d: 'σ destrucción, φ creación.' },
      { n: 'Tasa natural de desempleo', tex: T`U^* = \frac{\sigma}{\sigma + \phi},\quad \frac{E^*}{FL} = \frac{\phi}{\sigma + \phi}`, d: 'Sube con σ, baja con φ.' },
      { n: 'Búsqueda: creación y duración', tex: T`\phi = P(w > \bar{w}),\quad t_D = \frac{1}{\phi}`, d: 'Salario de reserva más alto: más duración.' },
      { n: 'Valor de esperar', tex: T`\bar{w} - w_U`, d: 'Opción real: crece con la incertidumbre y la paciencia.' },
      { n: 'Demanda de trabajo Cobb-Douglas', tex: T`N^d = K\left(\frac{(1-\alpha)A\,P}{w}\right)^{\frac{1}{\alpha}}`, d: 'Con P^e si la firma contrata por anticipado.' },
      { n: 'Salario real con expectativas', tex: T`\frac{w}{p} = \frac{1 + \pi^e}{1 + \pi}\left(\frac{w}{p}\right)^{FE}`, d: 'π < πe ⇒ salario real alto ⇒ desempleo.' },
    ],
    exercises: [
      {
        id: 'tp11e1', tp: 'TP 11', num: 1, title: 'Desempleo de largo plazo', sum: 'Tasa natural con creación y destrucción de empleo, convergencia y estática comparada.',
        consigna: T`<p>Considere una economía en la que la población económicamente activa se mantiene constante. σ es la tasa a la que se destruyen puestos de trabajo y φ la tasa a la que se crean.</p><ol><li>Determine la tasa de desempleo de estado estacionario.</li><li>Muestre gráficamente la dinámica de convergencia hacia dicha tasa.</li><li>¿Cómo responde la tasa de desempleo de estado estacionario a cambios en φ y σ?</li></ol><p class="fs-small">(En el PDF esta consigna figura como «Trabajo Práctico 9»; acá va como TP 11, en el orden de la carpeta.)</p>`,
        plan: T`<ol><li>Escribí los flujos: $\Delta D = \sigma E - \phi D$. Reemplazá $E = FL - D$.</li><li>Dividí por FL (constante) para pasar a tasas: $U_{t+1} = \sigma + (1-\sigma-\phi)U_t$.</li><li>Estado estacionario: $U_{t+1} = U_t$.</li><li>Gráfico: $U_{t+1}$ vs $U_t$ con la recta de 45° y la «escalera».</li><li>Derivá $U^*$ respecto de σ y φ.</li></ol><div class="note"><span class="lbl">sobre esta solución</span>El TP 11 no tiene solución publicada. Está resuelto con el método del capítulo 7 (modelo de creación y destrucción de empleo).</div>`,
        profe: [
          { t: 'Inciso 1 · Flujos y estado estacionario', b: T`<p>Con NFL = 0 y FL constante: $\Delta E = \phi D_t - \sigma E_t$ y $\Delta D = \sigma E_t - \phi D_t$. Usando $E_t = FL - D_t$:</p>$$D_{t+1} = \sigma FL + (1 - \sigma - \phi)D_t\;\Rightarrow\; U_{t+1} = \sigma + (1 - \sigma - \phi)U_t$$<p>Imponiendo $U_{t+1} = U_t = U^*$:</p>$$U^* = \sigma + (1-\sigma-\phi)U^*\;\Rightarrow\; U^* = \frac{\sigma}{\sigma + \phi}\qquad \frac{E^*}{FL} = \frac{\phi}{\sigma + \phi}$$` },
          { t: 'Inciso 2 · Gráfico de convergencia', b: T`<p>Graficá $U_{t+1}$ (vertical) contra $U_t$ (horizontal):</p><ul><li>la recta de 45° ($U_{t+1} = U_t$);</li><li>la recta $U_{t+1} = \sigma + (1-\sigma-\phi)U_t$: ordenada σ y pendiente $1 - \sigma - \phi \in (0, 1)$.</li></ul><p>Se cortan en $U^*$. Desde $U_0$ subís a la recta, vas horizontal a la de 45°, volvés a subir… La escalera <b>converge a U*</b> desde arriba o desde abajo.</p><div data-w="desemp"></div><p>Ejemplo del capítulo: σ = 1 %, φ = 15 %, U* = 6,25 %; desde U = 10 %: 9,4 %, 8,9 %, …</p>` },
          { t: 'Inciso 3 · Estática comparada', b: T`$$\frac{\partial U^*}{\partial \sigma} = \frac{(\sigma+\phi) - \sigma}{(\sigma+\phi)^2} = \frac{\phi}{(\sigma+\phi)^2} > 0\qquad \frac{\partial U^*}{\partial \phi} = -\frac{\sigma}{(\sigma+\phi)^2} < 0$$<p>Más destrucción de empleo sube la tasa natural; más creación la baja. Si σ y φ cambian en la misma proporción, U* no cambia. En el gráfico: σ↑ sube la ordenada (y baja la pendiente); φ↑ baja la pendiente.</p>` },
        ],
        errores: ['Dividir por la población total en vez de por la fuerza laboral.', 'Escribir U* = σ/φ: el denominador es σ + φ.', 'Dibujar la recta con pendiente mayor que 1: es 1 − σ − φ.'],
        practice: { fixed: tp11aFixed, random: tp11aRand, build: tp11aBuild },
      },
      {
        id: 'tp11e2', tp: 'TP 11', num: 2, title: 'Rigideces en el mercado de trabajo', sum: 'Demanda de trabajo Cobb-Douglas, salario mínimo nominal y precios esperados.',
        consigna: T`<p>El producto se obtiene con $Y_t = AK_t^{\alpha}N_t^{1-\alpha}$.</p><ol><li>Encuentre la demanda de trabajo.</li><li>Suponga $A = 1$, $\alpha = 0{,}5$, $K_t = 100$, $P_t = 1$ y oferta de trabajo completamente inelástica $L^s_t = 100$. ¿Qué sucede si se establece un salario nominal mínimo igual a 1?</li><li>La empresa decide la demanda de trabajo con anticipación en base a un nivel de precios estimado $P^e_t$ (que puede ser distinto del realizado). Encuentre la demanda de trabajo como función del salario nominal $w_t$ y de $P^e_t$.</li><li>¿Qué sucede en el mercado de trabajo si finalmente $P_t < P^e_t$? Explique.</li></ol>`,
        plan: T`<ol><li>PML = w/P y despejá N.</li><li>Calculá primero el equilibrio sin mínimo (oferta vertical en 100). Compará el mínimo con el salario de equilibrio: ¿es efectivo?</li><li>Misma demanda con $P^e$ en lugar de P.</li><li>Pensá qué salario real termina pagando la firma si los precios resultan más bajos que lo esperado.</li></ol><div class="note"><span class="lbl">sobre esta solución</span>El TP 11 no tiene solución publicada. Está resuelto con el capítulo 7 (salarios rígidos y expectativas) y la demanda de trabajo del capítulo 3.</div>`,
        profe: [
          { t: 'Inciso 1 · Demanda de trabajo', b: T`$$PML = (1-\alpha)AK^{\alpha}N^{-\alpha} = \frac{w}{P}\;\Rightarrow\; N^d = K\left(\frac{(1-\alpha)AP}{w}\right)^{\frac{1}{\alpha}}$$` },
          { t: 'Inciso 2 · Salario mínimo nominal = 1', b: T`<p>Sin mínimo: $N = 100$ ⇒ $\left(\frac{w}{P}\right)^* = 0{,}5\cdot\left(\frac{100}{100}\right)^{0{,}5} = 0{,}5$. Con P = 1, $w^* = 0{,}5$ e $Y = 100$.</p><p>El mínimo $\underline{w} = 1 > 0{,}5$ es efectivo:</p>$$N^d = 100\left(\frac{0{,}5\cdot 1}{1}\right)^2 = 25$$<p>Se ofrecen 100 y se demandan 25: <b>desempleo de 75</b> (75 %). El producto cae a $Y = 10\cdot 5 = 50$.</p><div data-w="salmin" data-o="A=1;a=0.5;K=100;L=100;w=1"></div>` },
          { t: 'Inciso 3 · Con precio esperado', b: T`$$N^d = K\left(\frac{(1-\alpha)A\,P^e}{w}\right)^{\frac{1}{\alpha}}\qquad\text{(con los datos: } N^d = 100\left(\frac{0{,}5P^e}{w}\right)^2\text{)}$$<p>La firma contrata mirando el salario real que espera pagar, $w/P^e$.</p>` },
          { t: 'Inciso 4 · Si P < Pe', b: T`<p>El salario nominal ya está fijado (por contrato o negociado con $P^e$). Si el precio resulta menor que el esperado, el <b>salario real efectivo $w/P$ es mayor que el que se esperaba</b> $w/P^e$: el trabajo es más caro de lo previsto.</p><ul><li>La firma contrató como si el trabajo costara $w/P^e$: ahora su PML es menor que $w/P$, contrató de más y sus ganancias caen.</li><li>En cuanto puede ajustar, reduce el empleo hasta $PML = w/P$: <b>aparece desempleo</b> (la oferta no cambió).</li></ul><p>Ejemplo: $w = 0{,}5$ pactado con $P^e = 1$ (pleno empleo esperado) y P resulta 0,8: $w/P = 0{,}625$ y $N^d = 100(0{,}5\cdot 0{,}8/0{,}5)^2 = 64$, desempleo de 36.</p><p>Es el resultado del capítulo 7: $\frac{w}{p} = \frac{1+\pi^e}{1+\pi}\left(\frac{w}{p}\right)^{FE}$, y <b>las sorpresas de deflación generan desempleo</b>.</p>` },
        ],
        errores: ['Decir que el salario mínimo genera desempleo sin comprobar que esté por encima del de equilibrio.', 'Confundir salario nominal y real: el mínimo es nominal, compará w/P con la PML.', 'En el inciso 4, decir que con P < Pe el salario real baja: sube.'],
        practice: { fixed: tp11bFixed, random: tp11bRand, build: tp11bBuild },
      },
    ],
  });
})();
