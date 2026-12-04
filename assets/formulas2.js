/* Explicación ampliada de las fórmulas de las unidades 6 a 8 (se suma a App.FX de formulas.js).
   Clave: el nombre (n) de la fórmula en u6.js ... u8.js. */
(function () {
  const T = String.raw;
  App.FX = App.FX || {};
  Object.assign(App.FX, {
    /* ---------------- Unidad 6 ---------------- */
    'Base monetaria y dinero': {
      s: [[T`$M_0$`, 'base monetaria: todos los billetes que emitió el BC'], [T`$CU$`, 'circulante en manos del público'], [T`$RES$`, 'reservas de los bancos (billetes en sus bóvedas o en el BC)'], [T`$DEP$`, 'depósitos en cuenta corriente'], [T`$M_1$`, 'oferta de dinero']],
      m: 'La base son los billetes, estén donde estén. M1 es lo que el público puede usar para pagar: lo que tiene en el bolsillo más lo que tiene en el banco.',
      ej: T`Circulante 40, reservas 60, depósitos 300: $M_0 = 100$ y $M_1 = 340$.`,
    },
    'Multiplicador monetario': {
      s: [[T`$m$`, 'multiplicador: cuántos pesos de M1 hay por cada peso de base'], [T`$cu$`, 'circulante sobre depósitos (lo elige el público)'], [T`$q$`, 'reservas sobre depósitos (encaje)']],
      m: 'Cuanto más se deposita y menos se encaja, más rondas de préstamos hay y más grande es m. Si cu o q suben, m baja.',
      ej: T`$cu = 0{,}2$ y $q = 0{,}1$: $m = 1{,}2/0{,}3 = 4$.`,
    },
    'Oferta de dinero': {
      s: [[T`$M_1$`, 'oferta de dinero'], [T`$m$`, 'multiplicador'], [T`$M_0$`, 'base monetaria']],
      m: 'El BC controla la base; los bancos y el público, con cu y q, determinan cuánto dinero sale de esa base.',
      ej: T`TP 9: $M_0 = 100$, $m = 2$ ⇒ $M_1 = 200$.`,
    },
    'Base que mantiene M1': {
      s: [[T`$m, m'$`, 'multiplicador antes y después del cambio'], [T`$M_0'$`, 'base nueva que hace falta']],
      m: 'Si el multiplicador cae (por ejemplo, porque la gente quiere más efectivo), el BC tiene que emitir más base en la misma proporción para que M1 no caiga.',
      ej: T`$m$ baja de 4 a 2,5 con $M_0 = 100$: $M_0' = \frac{4}{2{,}5}\cdot 100 = 160$.`,
    },
    'Teoría cuantitativa': {
      s: [[T`$M^d$`, 'demanda de dinero'], [T`$k$`, 'fracción del ingreso nominal que se tiene en dinero'], [T`$P$`, 'nivel de precios'], [T`$Y$`, 'producto real'], [T`$v$`, 'velocidad: veces que se usa cada billete por período']],
      m: 'Se demanda dinero para hacer transacciones, que son proporcionales al ingreso nominal PY. k y v son una la inversa de la otra.',
      ej: T`PBI nominal 1000 con M = 250: $v = 4$ y $k = 0{,}25$.`,
    },
    'Nivel de precios de equilibrio': {
      s: [[T`$P^*$`, 'nivel de precios de equilibrio'], [T`$M^s$`, 'oferta de dinero (la fija el BC)'], [T`$kY$`, 'demanda real de dinero']],
      m: 'Los precios se ajustan para que el dinero que hay alcance justo para comprar lo que se produce. Más dinero ⇒ más precios; menos producto ⇒ más precios.',
      ej: T`$M = 100$, $k = 0{,}25$, $Y = 100$: $P^* = 4$. Si Y cae a 80: $P^* = 5$.`,
    },
    'Inflación y dinero': {
      s: [[T`$\mu$`, 'tasa de crecimiento de la cantidad de dinero'], [T`$\pi$`, 'inflación'], [T`$g$`, 'crecimiento del producto real']],
      m: 'Si el dinero crece más rápido que las transacciones (el producto), la diferencia va a precios.',
      ej: T`$\mu = 30\%$, $g = 3\%$: exacto $\frac{1{,}30}{1{,}03} - 1 = 26{,}2\%$; aproximado 27 %.`,
    },
    'Demanda de Tobin': {
      s: [[T`$L(Y, R)$`, 'demanda real de dinero: crece con Y, cae con R'], [T`$R$`, 'tasa de interés nominal (costo de tener efectivo)'], [T`$\eta_Y$`, 'elasticidad ingreso de la demanda de dinero (≤ 1)']],
      m: 'Tener dinero te hace perder la tasa nominal, y los más ricos diversifican: la demanda de dinero crece menos que el ingreso.',
      ej: T`$\mu = 5\%$, $g = 4\%$, $\eta_Y = 0{,}5$: $\pi \approx 5 - 0{,}5\cdot 4 = 3\%$.`,
    },
    'Baumol-Tobin': {
      s: [[T`$M^*$`, 'lo que retirás en cada visita al banco'], [T`$b$`, 'costo real de ir al banco'], [T`$R$`, 'tasa nominal'], [T`$M^d$`, 'tenencia promedio de dinero'], [T`$v$`, 'velocidad del dinero']],
      m: 'Retirar mucho te ahorra viajes pero te hace perder intereses. El óptimo equilibra los dos costos.',
      ej: T`$Y = 100$, $b = 2$, $R = 0{,}1$, $P = 1$: $M^* = \sqrt{4000} \approx 63{,}2$, $M^d \approx 31{,}6$, $v \approx 3{,}2$.`,
    },
    /* ---------------- Unidad 7 ---------------- */
    'Contabilidad del crecimiento': {
      s: [[T`$\Delta Y/Y$`, 'crecimiento del producto'], [T`$\Delta A/A$`, 'crecimiento de la productividad (residuo de Solow)'], [T`$\alpha$`, 'participación del capital'], [T`$\Delta K/K,\ \Delta N/N$`, 'crecimiento del capital y del trabajo']],
      m: 'El crecimiento del producto se reparte entre tecnología, capital y trabajo, cada uno pesado por su participación.',
      ej: T`Y 5 %, K 4 %, N 2 %, α = 0,3: $\frac{\Delta A}{A} = 5 - 1{,}2 - 1{,}4 = 2{,}4\%$.`,
    },
    'Capital per cápita': {
      s: [[T`$k_t$`, 'capital por persona'], [T`$n$`, 'crecimiento de la población'], [T`$\delta$`, 'depreciación'], [T`$sAk^{\alpha}$`, 'inversión (= ahorro) por persona']],
      m: 'El capital por persona de mañana es el que queda después de depreciarse, más la inversión, repartido entre una población que creció.',
      ej: T`$k = 3{,}98$, $s = 0{,}2$, $A = 1$, $\alpha = 0{,}5$, $n = \delta = 0{,}05$: $k_1 = \frac{0{,}95\cdot 3{,}98 + 0{,}2\sqrt{3{,}98}}{1{,}05} \approx 3{,}981$.`,
    },
    'Capital de estado estacionario': {
      s: [[T`$k^*$`, 'capital per cápita de largo plazo'], [T`$s$`, 'tasa de ahorro'], [T`$A$`, 'productividad'], [T`$n + \delta$`, 'inversión necesaria por unidad de k para mantenerlo'], [T`$\alpha$`, 'participación del capital']],
      m: 'En el largo plazo la inversión alcanza justo para reponer el capital que se gasta y equipar a la gente nueva.',
      ej: T`$s = 0{,}2$, $A = 1$, $n + \delta = 0{,}1$, $\alpha = 0{,}5$: $k^* = 2^2 = 4$.`,
    },
    'Producto, consumo e inversión de EE': {
      s: [[T`$y^*$`, 'producto per cápita'], [T`$c^*$`, 'consumo per cápita'], [T`$i^*$`, 'inversión per cápita']],
      m: 'Una vez que tenés k*, todo lo demás sale de reemplazar.',
      ej: T`Con $k^* = 4$: $y^* = 2$, $c^* = 1{,}6$, $i^* = 0{,}4$.`,
    },
    'Regla de oro': {
      s: [[T`$s^G$`, 'tasa de ahorro que maximiza el consumo de largo plazo'], [T`$k^G$`, 'capital de la regla de oro'], [T`$\alpha A k^{\alpha-1}$`, 'productividad marginal del capital per cápita']],
      m: 'Ahorrar más sube el producto pero deja menos para consumir. El consumo de largo plazo es máximo cuando s = α.',
      ej: T`$\alpha = 0{,}3$: conviene ahorrar 30 %. Con $s = 0{,}45$ se ahorra de más.`,
    },
    'Solow con gobierno': {
      s: [[T`$\tau$`, 'impuesto al ingreso (G = τY)'], [T`$s(1-\tau)$`, 'fracción del producto que se invierte'], [T`$\tau^*$`, 'impuesto que maximiza el gasto de largo plazo']],
      m: 'El impuesto achica el ingreso disponible y por lo tanto la inversión: es como una caída de A.',
      ej: T`$\alpha = 0{,}3$: el gasto de estado estacionario es máximo con $\tau = 0{,}7$.`,
    },
    'Unidades efectivas': {
      s: [[T`$H = XN$`, 'unidades efectivas de trabajo'], [T`$g$`, 'crecimiento de la tecnología X'], [T`$\hat{k} = K/H$`, 'capital por unidad efectiva']],
      m: 'Con progreso técnico se divide por H en vez de por N: así sí hay estado estacionario. La «depreciación» pasa a ser n + g + δ.',
      ej: T`$n = 0{,}03$, $g = 0{,}02$: H crece $1{,}03\cdot 1{,}02 - 1 = 5{,}06\%$ (≈ 5 %).`,
    },
    'Crecimiento en EE con progreso técnico': {
      s: [[T`$g_{\hat{y}}$`, 'crecimiento por unidad efectiva'], [T`$g_y$`, 'crecimiento per cápita'], [T`$g_Y$`, 'crecimiento agregado']],
      m: 'Por unidad efectiva nada crece; por persona todo crece a g; en total, a n + g.',
      ej: T`$n = 1\%$, $g = 2\%$: el PBI per cápita crece 2 % y el PBI total 3 %.`,
    },
    /* ---------------- Unidad 8 ---------------- */
    'Tasa de desempleo': {
      s: [[T`$D$`, 'desempleados (no trabajan y buscan)'], [T`$E$`, 'empleados'], [T`$FL$`, 'fuerza laboral'], [T`$NFL$`, 'fuera de la fuerza laboral (no buscan)'], [T`$PE$`, 'población en edad de trabajar']],
      m: 'Se divide por la fuerza laboral, no por la población: quien no busca trabajo no es desempleado.',
      ej: T`E = 900, D = 100, NFL = 500: $U = 100/1000 = 10\%$.`,
    },
    'Dinámica del desempleo': {
      s: [[T`$\sigma$`, 'fracción de empleos que se destruyen por período'], [T`$\phi$`, 'fracción de desempleados que consiguen trabajo'], [T`$U_t$`, 'tasa de desempleo']],
      m: 'El desempleo de mañana son los que pierden el trabajo más los desempleados de hoy que no consiguieron.',
      ej: T`$\sigma = 1\%$, $\phi = 15\%$, $U_0 = 10\%$: $U_1 = 0{,}01 + 0{,}84\cdot 0{,}10 = 9{,}4\%$.`,
    },
    'Tasa natural de desempleo': {
      s: [[T`$U^*$`, 'tasa natural (de estado estacionario)'], [T`$E^*/FL$`, 'tasa de empleo de largo plazo']],
      m: 'En el largo plazo los que entran al desempleo igualan a los que salen.',
      ej: T`$\sigma = 1\%$, $\phi = 15\%$: $U^* = 1/16 = 6{,}25\%$.`,
    },
    'Búsqueda: creación y duración': {
      s: [[T`$\bar{w}$`, 'salario de reserva'], [T`$\phi$`, 'probabilidad de recibir una oferta aceptable'], [T`$t_D$`, 'duración esperada del desempleo']],
      m: 'Cuanto más exigente es el desempleado, menos ofertas acepta y más tiempo tarda en conseguir trabajo.',
      ej: T`$\phi = 0{,}25$ por mes: duración media de 4 meses.`,
    },
    'Valor de esperar': {
      s: [[T`$\bar{w}$`, 'salario de reserva'], [T`$w_U$`, 'lo que obtiene desempleado (seguro + valor del tiempo)']],
      m: 'Es el valor de la opción de seguir buscando. Crece con la incertidumbre y con la paciencia.',
      ej: T`$w_U = 50$ y $\bar{w} = 80$: el valor de esperar es 30.`,
    },
    'Demanda de trabajo Cobb-Douglas': {
      s: [[T`$N^d$`, 'trabajo demandado'], [T`$w/P$`, 'salario real'], [T`$\alpha$`, 'participación del capital']],
      m: 'Sale de igualar la PML con el salario real. Si la firma contrata por adelantado, usa el precio esperado.',
      ej: T`$A = 1$, $\alpha = 0{,}5$, $K = 100$, $w/P = 1$: $N^d = 100\cdot 0{,}5^2 = 25$.`,
    },
    'Salario real con expectativas': {
      s: [[T`$\pi^e$`, 'inflación esperada al negociar'], [T`$\pi$`, 'inflación efectiva'], [T`$(w/p)^{FE}$`, 'salario real de pleno empleo']],
      m: 'Si la inflación resulta menor que la esperada, el salario real queda alto y hay desempleo.',
      ej: T`$\pi^e = 20\%$, $\pi = 10\%$: el salario real queda $1{,}2/1{,}1 \approx 9\%$ por encima del de pleno empleo.`,
    },
  });
})();
