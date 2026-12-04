/* Unidad 7 · Capítulo 6 (Modelo de Solow) · TP 10 — con la solución oficial del TP 10 */
(function () {
  const T = String.raw;
  const { f, ft, pct, pt, pick, table } = App.h;

  /* ------------------------------------------------------------------ */
  /* TP 10 · Ejercicio 1 · Solow básico                                  */
  /* ------------------------------------------------------------------ */
  function ss(p) {
    const { a, s, d, n, A } = p;
    const k = Math.pow((s * A) / (n + d), 1 / (1 - a)), y = A * Math.pow(k, a);
    return { k, y, c: (1 - s) * y, i: (n + d) * k };
  }
  function tp10aBuild(p) {
    const { a, s, d, n, A, k0 } = p;
    const e = ss(p), base = (s * A) / (n + d);
    const path = []; let k = k0;
    for (let t = 0; t <= 4; t++) {
      const y = A * Math.pow(k, a), k1 = ((1 - d) * k + s * y) / (1 + n);
      const y1 = A * Math.pow(k1, a);
      path.push([String(t), f(k, 4), f(y, 4), f((1 - s) * y, 4), f(s * y, 4), f((n + d) * k, 4), pct((1 + n) * (y1 / y) - 1, 3)]);
      k = k1;
    }
    const up = k0 < e.k;
    const gold = ss({ a, s: a, d, n, A });
    const enun = T`<p>Modelo de Solow básico: $Y_t = C_t + I_t$, $Y_t = AK_t^{\alpha}N_t^{1-\alpha}$, $K_{t+1} = (1-\delta)K_t + I_t$, $N_{t+1} = (1+n)N_t$, $S_t = sY_t$. Datos: $\alpha = ${ft(a)}$, $s = ${ft(s)}$, $\delta = ${ft(d)}$, $n = ${ft(n)}$, $A = ${ft(A)}$.</p><ol><li>Escribí el modelo per cápita.</li><li>Calculá $k^*$, $y^*$, $c^*$ e $i^*$.</li><li>Completá la tabla de estática comparada (efecto de subir cada parámetro).</li><li>Si $k_0 = ${ft(k0)}$, explicá la transición y a qué tasa crecen las variables agregadas.</li><li>¿Qué tasa de ahorro maximiza el consumo de estado estacionario? ¿Esta economía ahorra mucho o poco?</li></ol>`;
    const steps = [
      { t: 'Inciso 1 · Modelo per cápita', b: T`<p>Dividimos todo por $N_t$ ($k = K/N$, $y = Y/N$…):</p>$$y_t = c_t + i_t\qquad y_t = Ak_t^{\alpha}\qquad c_t = (1-s)y_t\qquad i_t = sy_t$$$$(1+n)k_{t+1} = (1-\delta)k_t + i_t$$<p>El $(1+n)$ aparece porque $\frac{K_{t+1}}{N_t} = \frac{K_{t+1}}{N_{t+1}}\frac{N_{t+1}}{N_t} = k_{t+1}(1+n)$.</p>` },
      { t: 'Inciso 2 · Estado estacionario', b: T`<p>Con $k_{t+1} = k_t = k^*$: $(1+n)k^* = (1-\delta)k^* + i^* \Rightarrow i^* = (n+\delta)k^*$. Igualando con $i^* = sA(k^*)^{\alpha}$:</p>$$k^* = \left(\frac{sA}{n+\delta}\right)^{\frac{1}{1-\alpha}} = \left(${ft(base, 4)}\right)^{${ft(1 / (1 - a), 4)}} = ${ft(e.k, 4)}$$$$y^* = A(k^*)^{\alpha} = ${ft(e.y, 4)}\qquad c^* = (1-s)y^* = ${ft(e.c, 4)}\qquad i^* = (n+\delta)k^* = ${ft(e.i, 4)}$$<p>Control: $i^* = sy^* = ${ft(s * e.y, 4)}$ ✓.</p>` },
      { t: 'Inciso 3 · Estática comparada', b: table(['Sube…', 'k*', 'y*', 'i*', 'c*', 'Por qué'], [['A', '↑', '↑', '↑', '↑', 'más producto por cada k: más ahorro'], ['s', '↑', '↑', '↑', '?', 'c* = (1 − s)y*: y* sube pero se consume una fracción menor. Sube si s &lt; α, baja si s &gt; α'], ['δ (o n)', '↓', '↓', '↓', '↓', 'hay que reponer más capital por persona'], ['α', '↑', '↑', '↑', '↑', T`sólo si $\frac{sA}{n+\delta} > 1$ (base mayor que 1, exponente mayor)`]]) + T`<p>Acá $\frac{sA}{n+\delta} = ${ft(base, 4)}$ ${base > 1 ? '&gt; 1: vale la flecha de α' : '&lt; 1: con estos datos un α mayor <b>bajaría</b> k*'}.</p>` },
      { t: 'Inciso 4 · Transición', b: T`<p>$k_0 = ${ft(k0)}$ ${up ? '&lt;' : '&gt;'} $k^* = ${ft(e.k, 4)}$: ${up ? 'el ahorro $sAk^{\\alpha}$ supera la inversión necesaria $(n+\\delta)k$, así que <b>k sube</b> hacia k* (y con él y, c e i).' : 'el ahorro no alcanza para reponer $(n+\\delta)k$, así que <b>k baja</b> hacia k*.'}</p>` + table(['t', 'k', 'y', 'c', 'i = sy', '(n+δ)k', 'crec. de Y'], path) + T`<p>Como $Y_t = y_tN_t$, $1 + g_Y = (1+n)\frac{y_{t+1}}{y_t}$. ${up ? 'Mientras y sube, <b>Y crece más que n</b>' : 'Mientras y baja, <b>Y crece menos que n</b>'}; en el estado estacionario $y$ queda fijo y <b>Y crece a n</b> = ${pct(n, 1)}.</p><div data-w="solow" data-o="s=${s};A=${A};a=${a};n=${n};d=${d};k0=${k0}"></div>` },
      { t: 'Inciso 5 · Regla de oro', b: T`<p>$c^*(s) = (1-s)A\left(\frac{sA}{n+\delta}\right)^{\frac{\alpha}{1-\alpha}}$ es máximo en <b>$s^G = \alpha = ${ft(a)}$</b>, con $c^G = ${ft(gold.c, 4)}$. Acá $s = ${ft(s)}$ ${s < a ? '&lt; α: ahorra <b>poco</b>; subir s subiría c* a largo plazo.' : s > a ? '&gt; α: ahorra <b>de más</b> (ineficiencia dinámica): bajar s sube el consumo hoy y también el de largo plazo.' : '= α: está en la regla de oro.'}</p><p>Condición equivalente: en $k^G$ la pendiente de la producción es igual a la de la depreciación: $\alpha A(k^G)^{\alpha-1} = n + \delta$.</p>` },
    ];
    return { enun, steps, arrows: { title: 'Estática comparada', cols: ['k*', 'y*', 'i*'], rows: [['A↑', '↑', '↑', '↑'], ['s↑', '↑', '↑', '↑'], ['δ↑', '↓', '↓', '↓'], ['n↑', '↓', '↓', '↓']] } };
  }
  const tp10aFixed = [
    { a: 0.5, s: 0.2, d: 0.05, n: 0.05, A: 1, k0: 3.98 },
    { a: 0.5, s: 0.3, d: 0.1, n: 0.05, A: 1, k0: 1 },
    { a: 0.5, s: 0.6, d: 0.05, n: 0.05, A: 1, k0: 50 },
    { a: 0.3, s: 0.25, d: 0.08, n: 0.02, A: 2, k0: 5 },
    { a: 0.4, s: 0.15, d: 0.1, n: 0.02, A: 1.5, k0: 2 },
  ];
  const tp10aRand = (R) => {
    const p = { a: pick(R, [0.3, 0.4, 0.5]), s: pick(R, [0.1, 0.2, 0.3, 0.6]), d: pick(R, [0.04, 0.05, 0.08, 0.1]), n: pick(R, [0.01, 0.02, 0.05]), A: pick(R, [1, 1.5, 2]) };
    const k = ss(Object.assign({ k0: 1 }, p)).k;
    p.k0 = Math.round(k * pick(R, [0.4, 0.7, 1.5]) * 100) / 100;
    return p;
  };

  /* ------------------------------------------------------------------ */
  /* TP 10 · Ejercicio 2 · progreso técnico                              */
  /* ------------------------------------------------------------------ */
  function tp10bBuild(p) {
    const { a, s, d, n, g, A } = p;
    const exact = (1 + n) * (1 + g) - 1, appr = n + g;
    const kh = Math.pow((s * A) / (n + g + d), 1 / (1 - a)), yh = A * Math.pow(kh, a);
    const khx = Math.pow((s * A) / (n + g + n * g + d), 1 / (1 - a));
    const enun = T`<p>Ahora $Y_t = AK_t^{\alpha}(X_tN_t)^{1-\alpha}$ con $X_{t+1} = (1+g)X_t$ (tecnología que aumenta el trabajo); el resto del modelo no cambia. Datos: $\alpha = ${ft(a)}$, $s = ${ft(s)}$, $\delta = ${ft(d)}$, $n = ${ft(n)}$, $g = ${ft(g)}$, $A = ${ft(A)}$.</p><ol><li>Con $H_t = N_tX_t$ (unidades efectivas de trabajo), ¿a qué tasa crece H?</li><li>Reescribí el modelo por unidad efectiva ($\hat{c}_t = C_t/H_t$, etc.).</li><li>Escribí y resolvé el estado estacionario. ¿En qué difiere del básico?</li><li>¿A qué tasa crecen las variables agregadas y las per cápita en el estado estacionario?</li></ol>`;
    const steps = [
      { t: 'Inciso 1 · Crecimiento de H', b: T`$$H_{t+1} = N_{t+1}X_{t+1} = (1+n)(1+g)H_t$$<p>Tasa exacta: $n + g + ng = ${ft(exact * 100, 3)}\%$. Aproximada ($ng \approx 0$): $n + g = ${ft(appr * 100, 2)}\%$.</p>` },
      { t: 'Inciso 2 · Modelo por unidad efectiva', b: T`<p>Dividimos por $H_t$:</p>$$\hat{y}_t = \hat{c}_t + \hat{i}_t\qquad \hat{y}_t = A\hat{k}_t^{\alpha}\qquad \hat{c}_t = (1-s)\hat{y}_t\qquad \hat{i}_t = s\hat{y}_t$$$$(1+n)(1+g)\hat{k}_{t+1} = (1-\delta)\hat{k}_t + \hat{i}_t$$<p>La única diferencia con el básico es el factor $(1+g)$.</p>` },
      { t: 'Inciso 3 · Estado estacionario', b: T`<p>Exacto: $\hat{i}^* = (\delta + n + g + ng)\hat{k}^*$. Con $ng \approx 0$:</p>$$\hat{k}^* \approx \left(\frac{sA}{n+g+\delta}\right)^{\frac{1}{1-\alpha}} = ${ft(kh, 4)}\qquad \hat{y}^* = A(\hat{k}^*)^{\alpha} = ${ft(yh, 4)}$$$$\hat{c}^* = (1-s)\hat{y}^* = ${ft((1 - s) * yh, 4)}\qquad \hat{i}^* = s\hat{y}^* = ${ft(s * yh, 4)}$$<p>(Con el término cruzado: $\hat{k}^* = ${ft(khx, 4)}$, casi igual.) La acumulación ahora tiene que cubrir también el crecimiento de la tecnología: es como si la «depreciación» fuera $n + g + \delta$.</p>` },
      { t: 'Inciso 4 · Tasas de crecimiento', b: T`<p>$\hat{y} = \frac{Y}{NX} = \frac{y}{X}$. Si $\hat{y}$ es constante, <b>las per cápita crecen a g</b> = ${pct(g, 1)} (como X). Como $Y = yN$, <b>las agregadas crecen a n + g</b> ≈ ${pct(appr, 1)}. Lo mismo vale para K, C e I.</p>` + table(['Variable', 'Crece a'], [['por unidad efectiva (k̂, ŷ, ĉ, î)', '0'], ['per cápita (k, y, c, i)', 'g'], ['agregada (K, Y, C, I)', 'n + g']]) + T`<p>Moraleja: en Solow <b>el único motor del crecimiento per cápita sostenido es la tecnología</b>.</p>` },
    ];
    return { enun, steps };
  }
  const tp10bFixed = [
    { a: 0.5, s: 0.2, d: 0.05, n: 0.03, g: 0.02, A: 1 },
    { a: 0.3, s: 0.25, d: 0.06, n: 0.01, g: 0.03, A: 1 },
    { a: 0.5, s: 0.3, d: 0.1, n: 0.02, g: 0.03, A: 2 },
    { a: 0.4, s: 0.2, d: 0.04, n: 0.02, g: 0.02, A: 1 },
    { a: 0.5, s: 0.15, d: 0.05, n: 0.01, g: 0.04, A: 1.5 },
  ];
  const tp10bRand = (R) => ({ a: pick(R, [0.3, 0.4, 0.5]), s: pick(R, [0.15, 0.2, 0.25, 0.3]), d: pick(R, [0.04, 0.05, 0.08]), n: pick(R, [0.01, 0.02, 0.03]), g: pick(R, [0.01, 0.02, 0.03, 0.04]), A: pick(R, [1, 1.5, 2]) });

  /* ------------------------------------------------------------------ */
  App.UNITS.push({
    id: 'u7', n: 7, title: 'Crecimiento: modelo de Solow', caps: 'Cap. 6 (Solow)', tps: 'TP 10',
    order: { q: [1, 1, 2, 2, 3, 3, 3, 3, 4, 4, 5, 5, 5, 5], f: [1, 2, 3, 3, 4, 5, 5, 5] },
    blurb: 'Contabilidad del crecimiento, el modelo per cápita, estado estacionario, transición, regla de oro, gobierno y progreso técnico.',
    lessons: [
      {
        id: 'u7l1', t: 'Contabilidad del crecimiento', d: 'De dónde sale el crecimiento: A, K y N.',
        cards: [
          { t: 'Las tres fuentes', b: T`<p>Con $Y = A\cdot F(K, N)$, el producto puede crecer porque mejora la tecnología, porque hay más capital o porque hay más trabajo. Cambiando una cosa por vez y sumando:</p>$$\frac{\Delta Y}{Y} = \frac{\Delta A}{A} + a_K\frac{\Delta K}{K} + a_N\frac{\Delta N}{N}$$<p>$a_K$ y $a_N$ son las <b>elasticidades</b> del producto respecto de K y N. Con Cobb-Douglas $AK^{\alpha}N^{1-\alpha}$: $a_K = \alpha$ y $a_N = 1 - \alpha$.</p>` },
          { t: 'El residuo de Solow', b: T`<p>A no se observa, pero Y, K y N sí. Despejando:</p>$$\frac{\Delta A}{A} = \frac{\Delta Y}{Y} - a_K\frac{\Delta K}{K} - a_N\frac{\Delta N}{N}$$<p>Las elasticidades se estiman con las participaciones en el ingreso: $a_N = \frac{wN}{Y}$, $a_K = \frac{rK}{Y}$.</p><div class="ex"><span class="lbl">con números</span>Y crece 5 %, K 4 %, N 2 % y α = 0,3: $\frac{\Delta A}{A} = 5 - 0{,}3\cdot 4 - 0{,}7\cdot 2 = 2{,}4\%$.</div>`, q: { k: 'mc', q: 'Y crece 4 %, K 5 %, N 1 %, α = 0,4. ¿Crecimiento de A?', o: ['1,4 %', '2 %', '0,6 %', '3 %'], a: 0, why: '4 − 0,4·5 − 0,6·1 = 4 − 2 − 0,6 = 1,4 %.' } },
        ],
      },
      {
        id: 'u7l2', t: 'El modelo per cápita', d: 'Supuestos de Solow y la ley de movimiento de k.',
        cards: [
          { t: 'Los supuestos', b: T`$$Y_t = AK_t^{\alpha}N_t^{1-\alpha}\quad K_{t+1} = (1-\delta)K_t + I_t\quad N_{t+1} = (1+n)N_t\quad Y_t = C_t + I_t$$<p>El supuesto clave de Solow: se consume una <b>fracción fija</b> del ingreso, $C_t = (1-s)Y_t$, así que $I_t = S_t = sY_t$. La familia es productora y consumidora: <b>el ahorro es la inversión</b>.</p><p>Como N crece para siempre, Y también: no hay estado estacionario en niveles. Por eso trabajamos <b>per cápita</b>.</p>` },
          { t: 'Dividir por N', b: T`<p>Rendimientos constantes a escala: $y_t = \frac{Y_t}{N_t} = A\left(\frac{K_t}{N_t}\right)^{\alpha} = Ak_t^{\alpha}$. Además $c_t = (1-s)y_t$, $i_t = sy_t$ y:</p>$$(1+n)k_{t+1} = (1-\delta)k_t + i_t\;\approx\; k_{t+1} = (1-\delta-n)k_t + i_t$$<p>La población <b>actúa como depreciación</b>: aunque ninguna máquina se rompa, si nace gente y no invertís, cada uno tiene menos capital.</p>`, q: { k: 'vf', q: 'Con δ = 0 y n > 0, si no hay inversión el capital per cápita no cambia.', a: false, why: 'Las mismas máquinas se reparten entre más gente: k cae.' } },
          { t: 'Cuándo sube k', b: T`$$\Delta k_t = k_{t+1} - k_t = \underbrace{sAk_t^{\alpha}}_{\text{inversión}} - \underbrace{(n+\delta)k_t}_{\text{inversión de reposición}}$$<p>Si se invierte más de lo necesario para reponer, k sube; si menos, baja. Con k₀ conocido, se puede calcular todo período por período.</p>`, q: { k: 'mc', q: 's = 0,2, A = 1, α = 0,5, n + δ = 0,1 y k = 9. ¿Qué pasa con k?', o: ['Sube', 'Baja', 'No cambia', 'No se puede saber'], a: 1, why: 'Inversión: 0,2·√9 = 0,6. Reposición: 0,1·9 = 0,9. La inversión no alcanza: k baja hacia k* = 4.' } },
        ],
      },
      {
        id: 'u7l3', t: 'Estado estacionario y transición', d: 'k*, y*, c*, i*, el gráfico y la estática comparada.',
        cards: [
          { t: 'El estado estacionario', b: T`<p>Con $k_{t+1} = k_t = k^*$: $i^* = (n+\delta)k^*$ y $i^* = sA(k^*)^{\alpha}$. Despejando:</p>$$k^* = \left(\frac{sA}{n+\delta}\right)^{\frac{1}{1-\alpha}}$$$$y^* = A\left(\frac{sA}{n+\delta}\right)^{\frac{\alpha}{1-\alpha}}\qquad c^* = (1-s)y^*\qquad i^* = (n+\delta)k^*$$<div class="ex"><span class="lbl">TP 10</span>$\alpha = 0{,}5$, $s = 0{,}2$, $\delta = n = 0{,}05$, $A = 1$: $k^* = (0{,}2/0{,}1)^2 = 4$, $y^* = 2$, $c^* = 1{,}6$, $i^* = 0{,}4$.</div>`, q: { k: 'mc', q: 'α = 0,5, s = 0,3, A = 1, n + δ = 0,1. ¿k*?', o: ['9', '3', '30', '0,9'], a: 0, why: '(0,3/0,1)² = 9.' } },
          { t: 'El gráfico de Solow', b: T`<p>Tres curvas: la producción $Ak^{\alpha}$, el ahorro $sAk^{\alpha}$ (misma forma, más abajo) y la recta $(n+\delta)k$. Donde se cortan las dos últimas está $k^*$. La distancia entre producción y ahorro es el consumo.</p><ul><li>Si $k_0 < k^*$: inversión &gt; reposición → k sube hasta k*.</li><li>Si $k_0 > k^*$: k baja hasta k*.</li></ul><p>(k = 0 también es estacionario, pero sólo si arrancás sin capital.)</p>`, w: 'solow' },
          { t: 'Estática comparada', b: T`<table><tr><th>Sube</th><th>k*</th><th>y*</th><th>i*</th><th>c*</th></tr><tr><td>s</td><td>↑</td><td>↑</td><td>↑</td><td>? (↑ si s &lt; α)</td></tr><tr><td>A</td><td>↑</td><td>↑</td><td>↑</td><td>↑</td></tr><tr><td>δ o n</td><td>↓</td><td>↓</td><td>↓</td><td>↓</td></tr><tr><td>α (si sA/(n+δ) &gt; 1)</td><td>↑</td><td>↑</td><td>↑</td><td>↑</td></tr></table><p>Con c* y s hay dos fuerzas: más producto pero se consume una fracción menor.</p>`, q: { k: 'mc', q: 'Sube la tasa de crecimiento de la población n. ¿y*?', o: ['Sube', 'Baja', 'No cambia', 'Ambiguo'], a: 1, why: 'n funciona como depreciación del capital per cápita: k* e y* caen.' } },
          { t: 'Crecer en la transición', b: T`<p>En el estado estacionario $y$ está fijo, así que <b>Y crece a n</b> (como la población). En la transición desde $k_0 < k^*$, $y$ sube: <b>Y crece más que n</b>.</p>$$1 + g_Y = (1+n)\frac{y_{t+1}}{y_t}$$<p>Un aumento de A de una vez y para siempre sube k*: la economía transita hacia el nuevo k* con crecimiento per cápita positivo, pero <b>cuando llega se frena</b>.</p>`, q: { k: 'vf', q: 'En el Solow básico, en estado estacionario el producto per cápita crece a la tasa n.', a: false, why: 'El per cápita está fijo; el agregado crece a n.' } },
        ],
      },
      {
        id: 'u7l4', t: 'La regla de oro', d: 'La tasa de ahorro que maximiza el consumo de largo plazo.',
        cards: [
          { t: 's = α', b: T`<p>Derivando $c^*(s) = (1-s)A\left(\frac{sA}{n+\delta}\right)^{\frac{\alpha}{1-\alpha}}$ e igualando a cero sale:</p>$$s^G = \alpha$$<p>Gráficamente, en $k^G$ la curva de producción es <b>paralela</b> a la recta de reposición: $f'(k^G) = \alpha A(k^G)^{\alpha-1} = n + \delta$.</p>`, w: 'oro' },
          { t: 'Se puede ahorrar demasiado', b: T`<p>Si $s > \alpha$, la economía ahorra de más: si baja s, consume más durante <b>toda</b> la transición y también en el nuevo estado estacionario. Es una <b>ineficiencia dinámica</b>.</p><p>Si $s < \alpha$, subir s sube c* a largo plazo, pero cuesta consumo hoy.</p><p>En Solow s es exógeno: el modelo no dice que la gente elija s = α.</p>`, q: { k: 'mc', q: 'α = 0,3 y s = 0,45. ¿Qué conviene para el consumo de largo plazo?', o: ['Subir s', 'Bajar s', 'Nada', 'Subir n'], a: 1, why: 's > α: ahorra de más.' } },
        ],
      },
      {
        id: 'u7l5', t: 'Gobierno y progreso técnico', d: 'Impuesto al ingreso y crecimiento sostenido.',
        cards: [
          { t: 'Solow con gobierno', b: T`<p>El gobierno gasta $G_t = \tau Y_t$ financiado con un impuesto al ingreso. Se consume e invierte sobre el ingreso disponible: $i_t = s(1-\tau)y_t$.</p>$$k^* = \left(\frac{s(1-\tau)A}{n+\delta}\right)^{\frac{1}{1-\alpha}}$$<p>Subir τ es como bajar A: <b>caen todas</b> las variables de estado estacionario. La regla de oro sigue siendo $s = \alpha$, y el impuesto que maximiza el gasto de largo plazo es $\tau^* = 1 - \alpha$.</p>`, q: { k: 'mc', q: 'En Solow con gobierno, el τ que maximiza el gasto de estado estacionario es:', o: ['α', '1 − α', 's', '0,5'], a: 1, why: 'Misma estructura que la regla de oro.' } },
          { t: 'Si la tecnología crece siempre', b: T`<p>Con un aumento continuo de la tecnología, k* se corre todo el tiempo: no hay estado estacionario per cápita. Escribimos $Y = AK^{\alpha}(XN)^{1-\alpha}$ con $X_{t+1} = (1+g)X_t$ y definimos las <b>unidades efectivas de trabajo</b> $H = XN$, que crecen a $(1+n)(1+g) - 1 \approx n + g$.</p>$$(1+n)(1+g)\hat{k}_{t+1} = (1-\delta)\hat{k}_t + \hat{i}_t$$$$\hat{k}^* \approx \left(\frac{sA}{n+g+\delta}\right)^{\frac{1}{1-\alpha}}$$<p>(El capítulo usa ρ para la tasa de X y define $A = X^{1-\alpha}$; es lo mismo.)</p>` },
          { t: 'Quién crece a qué tasa', b: T`<table><tr><th>Variables</th><th>En estado estacionario crecen a</th></tr><tr><td>por unidad efectiva ($\hat{k}, \hat{y}$…)</td><td>0</td></tr><tr><td>per cápita ($k, y, c$…)</td><td>g</td></tr><tr><td>agregadas ($K, Y, C$…)</td><td>n + g</td></tr></table><p>El crecimiento per cápita sostenido sólo puede venir de la <b>tecnología</b>. Ahorrar más sube el nivel, no la tasa de largo plazo.</p>`, q: { k: 'mc', q: 'n = 1 % y g = 2 %. En estado estacionario, ¿a qué tasa crece el PBI per cápita?', o: ['1 %', '2 %', '3 %', '0 %'], a: 1, why: 'Per cápita crece a g; el agregado a n + g = 3 %.' } },
        ],
      },
    ],
    quiz: [
      { k: 'mc', q: 'En la contabilidad del crecimiento con Cobb-Douglas, la elasticidad del producto respecto del capital es:', o: ['α', '1 − α', 'A', 'r'], a: 0, why: 'aK = α = rK/Y.' },
      { k: 'vf', q: 'El residuo de Solow mide el crecimiento de la productividad total de los factores.', a: true, why: 'Es lo que no explican K y N.' },
      { k: 'vf', q: 'En Solow, el ahorro per cápita es igual a la inversión per cápita.', a: true, why: 'Economía cerrada sin gobierno: i = sy.' },
      { k: 'mc', q: '¿Qué término aparece en la depreciación del capital per cápita además de δ?', o: ['s', 'n', 'α', 'A'], a: 1, why: 'El crecimiento de la población diluye el capital.' },
      { k: 'mc', q: 'α = 0,5, s = 0,2, A = 1, n = δ = 0,05. ¿c*?', o: ['1,6', '2', '0,4', '4'], a: 0, why: 'k* = 4, y* = 2, c* = 0,8·2 = 1,6.' },
      { k: 'mc', q: 'k0 < k*. ¿Qué pasa en la transición?', o: ['k baja', 'k sube porque sy > (n + δ)k', 'k sube porque sy < (n + δ)k', 'No hay transición'], a: 1, why: 'La inversión supera a la reposición.' },
      { k: 'mc', q: 'Sube δ. ¿Efecto sobre k*, y*, c*?', o: ['Todos suben', 'Todos bajan', 'k* baja, c* sube', 'Ambiguo'], a: 1, why: 'Más reposición necesaria: menos capital en estado estacionario.' },
      { k: 'vf', q: 'Un aumento de s siempre sube el consumo de estado estacionario.', a: false, why: 'Sólo si s < α.' },
      { k: 'mc', q: 'La tasa de ahorro de la regla de oro es:', o: ['1 − α', 'α', 'n + δ', '0,5'], a: 1, why: 'Maximiza c*.' },
      { k: 'vf', q: 'En la regla de oro, la PMK per cápita es igual a n + δ.', a: true, why: 'Pendientes paralelas: αAk^(α−1) = n + δ.' },
      { k: 'mc', q: 'En Solow con gobierno, subir τ es equivalente a:', o: ['Subir A', 'Bajar A', 'Subir s', 'Bajar n'], a: 1, why: 'Aparece s(1 − τ)A: como una A más baja.' },
      { k: 'mc', q: 'Con progreso técnico, ¿a qué tasa crecen las unidades efectivas de trabajo H = XN (exacta)?', o: ['n + g', 'n + g + ng', 'ng', 'g'], a: 1, why: '(1 + n)(1 + g) − 1.' },
      { k: 'mc', q: 'En el Solow con progreso técnico, en estado estacionario el PBI agregado crece a:', o: ['n', 'g', 'n + g', '0'], a: 2, why: 'Per cápita a g, población a n.' },
      { k: 'vf', q: 'En Solow, una tasa de ahorro más alta genera crecimiento per cápita permanente.', a: false, why: 'Sube el nivel de k* e y*; el crecimiento sostenido sólo viene de g.' },
    ],
    formulas: [
      { n: 'Contabilidad del crecimiento', tex: T`\frac{\Delta Y}{Y} = \frac{\Delta A}{A} + \alpha\frac{\Delta K}{K} + (1-\alpha)\frac{\Delta N}{N}`, d: 'Despejando ΔA/A: residuo de Solow.' },
      { n: 'Capital per cápita', tex: T`(1+n)k_{t+1} = (1-\delta)k_t + sAk_t^{\alpha}`, d: '≈ Δk = sAk^α − (n + δ)k.' },
      { n: 'Capital de estado estacionario', tex: T`k^* = \left(\frac{sA}{n+\delta}\right)^{\frac{1}{1-\alpha}}`, d: 'Inversión = reposición.' },
      { n: 'Producto, consumo e inversión de EE', tex: T`y^* = A(k^*)^{\alpha},\; c^* = (1-s)y^*,\; i^* = (n+\delta)k^*`, d: 'Todo sale de k*.' },
      { n: 'Regla de oro', tex: T`s^G = \alpha,\quad \alpha A(k^G)^{\alpha-1} = n + \delta`, d: 'Maximiza c*.' },
      { n: 'Solow con gobierno', tex: T`k^* = \left(\frac{s(1-\tau)A}{n+\delta}\right)^{\frac{1}{1-\alpha}},\quad \tau^* = 1-\alpha`, d: 'τ actúa como una caída de A.' },
      { n: 'Unidades efectivas', tex: T`H_{t+1} = (1+n)(1+g)H_t,\quad \hat{k}^* \approx \left(\frac{sA}{n+g+\delta}\right)^{\frac{1}{1-\alpha}}`, d: 'TP 10, ejercicio 2.' },
      { n: 'Crecimiento en EE con progreso técnico', tex: T`g_{\hat{y}} = 0,\quad g_y = g,\quad g_Y \approx n + g`, d: 'Por unidad efectiva, per cápita y agregado.' },
    ],
    exercises: [
      {
        id: 'tp10e1', tp: 'TP 10', num: 1, title: 'Modelo de Solow', sum: 'Modelo per cápita, estado estacionario, estática comparada y transición desde k0 = 3,98.',
        consigna: T`<p>Modelo de Solow básico: $Y_t = C_t + I_t$, $Y_t = AK_t^{\alpha}N_t^{1-\alpha}$, $K_{t+1} = (1-\delta)K_t + I_t$, $N_{t+1} = (1+n)N_t$, $C_t + S_t = Y_t$, $S_t = sY_t$, con $K_0$ y $N_0$ dados. (La consigna imprime $1 - n$ en la población; la resolución usa $1 + n$.)</p><ol><li>Reescriba el modelo en términos per cápita (letras minúsculas).</li><li>Encuentre expresiones para el capital, el consumo, la inversión y el producto per cápita en estado estacionario.</li><li>Discuta la estática comparada respecto de α, δ, A y s.</li><li>Con $\alpha = 0{,}5$, $s = 0{,}2$, $\delta = 0{,}05$, $n = 0{,}05$ y $A = 1$, explique cómo transitan las variables per cápita si $k_0 = 3{,}98$. ¿A qué tasa crecen las variables agregadas durante la transición?</li></ol>`,
        plan: T`<ol><li>Dividí cada ecuación por $N_t$. En la del capital, multiplicá y dividí por $N_{t+1}$ para que aparezca $(1+n)$.</li><li>Estado estacionario: $k_{t+1} = k_t$ ⇒ $i^* = (n+\delta)k^*$; igualá con $sA(k^*)^{\alpha}$ y despejá.</li><li>Estática comparada: mirá dónde está cada parámetro en $k^*$ (numerador, denominador, exponente). Ojo con c* y s, y con α (depende de si la base es mayor que 1).</li><li>Transición: calculá k*, compará con k₀ y usá el gráfico de Solow. Agregadas: $Y = yN$.</li></ol>`,
        profe: [
          { t: 'Inciso 1 · Per cápita', b: T`<p>$k_t = K_t/N_t$, $y_t = Y_t/N_t$, $c_t$, $i_t$, $s_t$ igual. Dividiendo por $N_t$:</p>$$y_t = c_t + i_t,\qquad c_t + s_t = y_t,\qquad y_t = \frac{AK_t^{\alpha}N_t^{1-\alpha}}{N_t} = AK_t^{\alpha}N_t^{-\alpha} = Ak_t^{\alpha}$$$$\frac{K_{t+1}}{N_{t+1}}\cdot\frac{N_{t+1}}{N_t} = (1-\delta)k_t + i_t\;\Rightarrow\;(1+n)k_{t+1} = (1-\delta)k_t + i_t$$<p>De $S = sY$: $s_t = sy_t$, $c_t = (1-s)y_t$ e $i_t = sy_t$.</p>` },
          { t: 'Inciso 2 · Estado estacionario', b: T`<p>$k_{t+1} = k_t = k^*$: $(1+n)k^* = (1-\delta)k^* + i^* \Rightarrow i^* = (n+\delta)k^*$. La inversión cubre la depreciación y el capital para la población nueva.</p>$$sA(k^*)^{\alpha} = (n+\delta)k^*\;\Rightarrow\;(k^*)^{1-\alpha} = \frac{sA}{n+\delta}$$$$k^* = \left(\frac{sA}{n+\delta}\right)^{\frac{1}{1-\alpha}}\qquad y^* = A\left(\frac{sA}{n+\delta}\right)^{\frac{\alpha}{1-\alpha}}$$$$c^* = (1-s)A\left(\frac{sA}{n+\delta}\right)^{\frac{\alpha}{1-\alpha}}\qquad i^* = \frac{(sA)^{\frac{1}{1-\alpha}}}{(n+\delta)^{\frac{\alpha}{1-\alpha}}}$$` },
          { t: 'Inciso 3 · Estática comparada', b: T`<ul><li><b>α↑</b> (supuesto de la resolución: $\frac{sA}{n+\delta} > 1$): el exponente $\frac{1}{1-\alpha}$ sube y la base es mayor que 1 → $k^*\uparrow$, $i^*\uparrow$, $y^*\uparrow$, $c^*\uparrow$.</li><li><b>δ↑</b>: sube $n + \delta$ → $k^*\downarrow$, $i^*\downarrow$, $y^*\downarrow$, $c^*\downarrow$.</li><li><b>A↑</b>: sube $sA$ → $k^*\uparrow$, $i^*\uparrow$; $y^*$ sube por la productividad y por el capital; $c^*\uparrow$.</li><li><b>s↑</b>: $k^*\uparrow$, $i^*\uparrow$, $y^*\uparrow$; $c^* = (1-s)y^*$ tiene dos efectos. <b>Si s &lt; α, c* sube; si s &gt; α, baja.</b> Máximo en s = α: la regla de oro.</li></ul>` },
          { t: 'Inciso 4 · Valores de estado estacionario', b: T`$$k^* = \left(\frac{0{,}2\cdot 1}{0{,}05 + 0{,}05}\right)^{\frac{1}{0{,}5}} = 2^2 = 4\qquad y^* = 4^{0{,}5} = 2$$$$c^* = 0{,}8\cdot 2 = 1{,}6\qquad i^* = 0{,}1\cdot 4 = 0{,}4$$<div data-w="solow" data-o="s=0.2;A=1;a=0.5;n=0.05;d=0.05;k0=3.98"></div>` },
          { t: 'Inciso 4 · Transición y crecimiento agregado', b: T`<p>$k_0 = 3{,}98 < k^* = 4$. Como $sAk_t^{\alpha} > (n+\delta)k_t$, <b>el capital per cápita sube hacia k*</b>, y con él y, c e i.</p><ol><li>Para que $y_t = Y_t/N_t$ quede constante, Y tiene que crecer a la misma tasa que N: en el estado estacionario <b>Y crece a n</b>.</li><li>En la transición $y_t$ sube, así que <b>Y crece a una tasa mayor que n</b>.</li></ol>` },
        ],
        errores: ['Escribir $k_{t+1} = (1-\\delta)k_t + i_t$ sin el $(1+n)$: la población diluye el capital.', 'Decir que más ahorro siempre sube el consumo: sólo si s &lt; α.', 'Decir que en estado estacionario Y no crece: lo que queda fijo es y; Y crece a n.'],
        practice: { fixed: tp10aFixed, random: tp10aRand, build: tp10aBuild },
      },
      {
        id: 'tp10e2', tp: 'TP 10', num: 2, title: 'Solow con progreso técnico', sum: 'Unidades efectivas de trabajo, modelo por unidad efectiva, estado estacionario y tasas de crecimiento.',
        consigna: T`<p>Ahora $Y_t = AK_t^{\alpha}(X_tN_t)^{1-\alpha}$, con $X_{t+1} = (1+g)X_t$ (tecnología aumentadora de mano de obra). El resto del modelo no cambia.</p><ol><li>Defina $H_t = N_tX_t$. ¿A qué tasa crece?</li><li>Reescriba el modelo por unidad efectiva de trabajo ($\hat{c}_t = C_t/H_t$, etc.).</li><li>Escriba las ecuaciones de estado estacionario. ¿En qué difieren del modelo básico? Encuentre el capital, el consumo, la inversión y el producto por unidad efectiva.</li><li>¿A qué tasa crecen las variables agregadas en estado estacionario? ¿Y las per cápita?</li></ol>`,
        plan: T`<ol><li>$H_{t+1} = N_{t+1}X_{t+1}$: reemplazá las dos leyes de movimiento.</li><li>Mismo procedimiento que en el ejercicio 1, pero dividiendo por H. El factor del capital es $(1+n)(1+g)$.</li><li>Estado estacionario: igual que antes cambiando $n + \delta$ por $n + g + \delta$ (con $ng \approx 0$).</li><li>Usá $\hat{y} = y/X$ e $y = Y/N$.</li></ol>`,
        profe: [
          { t: 'Inciso 1 · Crecimiento de H', b: T`$$H_{t+1} = (1+n)N_t(1+g)X_t = (1+n)(1+g)H_t\;\Rightarrow\;\frac{H_{t+1} - H_t}{H_t} = n + g + ng$$<p>Aproximación de la resolución: con $ng \approx 0$, H crece a $n + g$. Es una aproximación, no una igualdad.</p>` },
          { t: 'Inciso 2 · Por unidad efectiva', b: T`$$\hat{y}_t = \hat{c}_t + \hat{i}_t\qquad \hat{y}_t = \frac{AK_t^{\alpha}H_t^{1-\alpha}}{H_t} = A\hat{k}_t^{\alpha}$$$$(1+n)(1+g)\hat{k}_{t+1} = (1-\delta)\hat{k}_t + \hat{i}_t\qquad \hat{c}_t = (1-s)\hat{y}_t\qquad \hat{i}_t = s\hat{y}_t$$<p>El factor $(1+g)$ es la diferencia con el modelo básico.</p>` },
          { t: 'Inciso 3 · Estado estacionario', b: T`<p>$\hat{y}^* = \hat{c}^* + \hat{i}^*$, $\hat{y}^* = A(\hat{k}^*)^{\alpha}$, $(1+n)(1+g)\hat{k}^* = (1-\delta)\hat{k}^* + \hat{i}^*$. La acumulación tiene que compensar también el crecimiento de la tecnología. Exacto:</p>$$\hat{i}^* = (\delta + n + g + ng)\hat{k}^*\;\approx\;(\delta + n + g)\hat{k}^*$$$$\hat{k}^* \approx \left(\frac{sA}{n+g+\delta}\right)^{\frac{1}{1-\alpha}}\quad \hat{y}^* \approx A\left(\frac{sA}{n+g+\delta}\right)^{\frac{\alpha}{1-\alpha}}$$$$\hat{i}^* = s\hat{y}^*\quad \hat{c}^* = (1-s)\hat{y}^*$$` },
          { t: 'Inciso 4 · Tasas de crecimiento', b: T`$$\hat{y}_t = \frac{Y_t}{N_tX_t} = \frac{y_t}{X_t}$$<ol><li>En el estado estacionario $\hat{y}$ es constante: <b>$y$ crece a la tasa de X, g</b>.</li><li>Como $y = Y/N$, si $y$ crece a g y N a n, <b>Y crece aproximadamente a n + g</b>.</li></ol><p>Lo mismo vale para el capital, el consumo y la inversión.</p>` },
        ],
        errores: ['Usar $n + \\delta$ en vez de $n + g + \\delta$ en el estado estacionario.', 'Decir que las per cápita no crecen: con progreso técnico crecen a g.', 'Olvidarse de aclarar que n + g es aproximado (falta ng).'],
        practice: { fixed: tp10bFixed, random: tp10bRand, build: tp10bBuild },
      },
    ],
  });
})();
