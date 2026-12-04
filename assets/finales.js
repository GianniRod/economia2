/* Finales anteriores de Economía II (UTDT), resueltos y explicados.
   of: 1 = respuesta de la clave oficial (resolución publicada o marcada en el PDF); 0 = resuelta con la teoría del curso.
   Las opciones se muestran con su letra original (a, b, c...) y en el orden del examen. */
(function () {
  const T = String.raw;
  const Q = [];
  const q = (ex, n, u, of, text, o, a, why) => Q.push({ id: ex + '-' + n, ex, n, u, of, q: text, o, a, why });
  const VFI = ['Verdadera', 'Falsa', 'Incierta'];

  /* ======================= Final 2S 2023 · 12/12/2023 (con resolución oficial) ======================= */
  q('2s2023', 1, 1, 1, 'Datos de Argentina 2022, a precios de 2004: consumo privado C = 5.253, inversión I = 1.522, consumo público G = 963, PBI real = 7.258. PBI nominal = 824.364. ¿Cuál es correcta?',
    ['Balanza comercial (X − M) = −480 y deflactor (base 2004 = 100) = 11.358.', 'Balanza comercial = 1.446 y deflactor = 15.693.', 'Balanza comercial = 1.446 y deflactor = 0,88.', 'Balanza comercial = −1.446 y deflactor = 157.', 'Balanza comercial = 480 y deflactor = 114.'], 0,
    'X − M = Y − C − I − G = 7.258 − 5.253 − 1.522 − 963 = −480. Deflactor = nominal/real × 100 = 824.364/7.258 × 100 ≈ 11.358.');
  q('2s2023', 2, 8, 1, 'Fuerza laboral constante de 46.000, tasa de destrucción σ = 0,05 y de creación φ = 0,2. En estado estacionario:',
    ['La tasa de desempleo es 0,05/1,05 ≈ 0,048.', 'La tasa de desempleo es 1/6 ≈ 0,167.', 'La tasa de desempleo es 0,15.', 'El empleo es 36.800.', 'El desempleo es 2.300.'], 3,
    'U* = σ/(σ + φ) = 0,05/0,25 = 0,2. Desempleados = 0,2 × 46.000 = 9.200 y empleados = 36.800.');
  q('2s2023', 3, 4, 1, 'La equivalencia ricardiana dice que la forma de financiar el gasto es irrelevante si los impuestos son de suma fija y los agentes internalizan la restricción del gobierno. ¿En qué escenario podemos garantizar que NO vale?',
    ['La economía es abierta y toma la tasa de interés como dada.', 'La productividad del segundo período es mayor que la del primero.', 'Hay hogares con una restricción al crédito activa.', 'El gasto público es nulo en uno de los dos períodos.', 'La oferta laboral es perfectamente inelástica en ambos períodos.'], 2,
    'Quien tiene la restricción activa consume todo su ingreso disponible de hoy: si le bajan los impuestos hoy consume más aunque sepa que mañana pagará más. Las otras situaciones no rompen la equivalencia.');
  q('2s2023', 4, 2, 1, 'Una empresa competitiva produce con Y = K^α L^(1−α) y el capital está fijo. Contrata trabajo hasta que:',
    ['La cantidad de trabajo se iguala al stock de capital.', 'El producto marginal del capital se iguala al salario real.', 'La demanda laboral se iguala a la oferta de trabajo.', 'Se cumple P · PMgL = W.', 'Ninguna de las anteriores.'], 3,
    'La firma iguala el valor del producto marginal del trabajo al salario nominal: P · PMgL = W, o sea PMgL = W/P. Igualar oferta y demanda es el equilibrio de mercado, no la decisión de la firma.');
  q('2s2023', 5, 4, 1, T`Economía cerrada de dos períodos con gobierno (impuestos de suma fija). Óptimo: $C_2 = \beta(1+r)C_1$. Datos: $Y_1 = 100$, $C_2 = 50$, $\beta = 1/2$, $T_1 = 25$, $T_2 = 30$, $G_1 = 20$, $G_2 = 25$. El ahorro total es:`,
    ['80', '100', '180', '210', 'Falta información.'], 2,
    T`Método oficial: $S^G = T_1 - G_1 = 5$. De la restricción del gobierno $G_2 = T_2 + (1+r)S^G$ sale $1+r = \frac{G_2 - T_2}{T_1 - G_1}$. Con eso, $C_1 = \frac{C_2}{\beta(1+r)}$ y $S^P = Y_1 - T_1 - C_1 = 175$. Total: $175 + 5 = 180$. (Ojo: con estos datos $1 + r = -1$, que no tiene sentido económico, pero la clave da 180 siguiendo el álgebra.)`);
  q('2s2023', 6, 1, 1, 'Datos: IPC 2022 (base 2021 = 100) = 150 e IPC 2021 (base 2023 = 100) = 40. ¿Se puede calcular la inflación 2022–2023?',
    ['No, hay que usar el deflactor.', 'Sí: 124,5 %.', 'Sí: 100 %.', 'Sí: 66,6 %.', 'No alcanza la información.'], 3,
    'Cambiar de base es invertir: si el IPC 2021 con base 2023 es 40, el IPC 2023 con base 2021 es 100 × 100/40 = 250. Inflación = 250/150 − 1 = 66,6 %.');
  q('2s2023', 7, 7, 1, T`Solow con progreso técnico, $Y = AK^{\alpha}(XN)^{1-\alpha}$, N crece a n y X a g. En estado estacionario:`,
    ['Las variables agregadas, per cápita y por unidad efectiva son constantes.', 'Las agregadas no crecen, las per cápita crecen a n y las por unidad efectiva a g.', 'Las agregadas crecen a g + n y las per cápita y por unidad efectiva no crecen.', 'Las agregadas crecen a g + n, las per cápita a g y las por unidad efectiva no crecen.', 'Las agregadas crecen a g · n y las demás no crecen.'], 3,
    'Por unidad efectiva (K/XN) todo es constante. Per cápita se multiplica por X, que crece a g. Agregado se multiplica además por N: crece a n + g.');
  q('2s2023', 8, 6, 1, 'Modelo de Baumol-Tobin. Marque la correcta.',
    ['La demanda de dinero depende positivamente de Y y negativamente de R y del costo de ir al banco.', 'La demanda de dinero depende positivamente de Y y del costo de ir al banco, y negativamente de R.', 'La velocidad depende negativamente de R y de Y y positivamente del costo de ir al banco.', 'La velocidad depende positivamente de R y del costo de ir al banco y negativamente de Y.', 'Ninguna.'], 1,
    T`$M^d/P = \sqrt{\frac{bY}{2R}}$: sube con Y y con el costo b, baja con R. La velocidad $v = \sqrt{2YR/b}$ sube con R y con Y y baja con b.`);
  q('2s2023', 9, 5, 1, 'Pequeña economía abierta sin gobierno con riesgo país: las firmas pagan rp > rw. Inicialmente hay superávit de cuenta corriente. Si sube la probabilidad de default:',
    ['Sube el ahorro y cae la inversión: el saldo de CC aumenta.', 'Sólo cae la inversión (el ahorro no cambia): la CC aumenta.', 'Cae el ahorro y sube la inversión: la CC se reduce.', 'Sólo cae el ahorro: la CC se reduce.', 'No hay impacto.'], 0,
    'Sube la tasa que pagan las firmas: la inversión cae. Con menos capital, el producto de mañana es menor: los hogares son más pobres, consumen menos hoy y ahorran más. CC = S − I sube.');
  q('2s2023', 10, 6, 1, 'Circulante sobre depósitos cu = 0 y encaje 1/2. Si M = 400, ¿cuánto es la base monetaria?',
    ['100', '200', '400', '800', 'Falta información.'], 1,
    'm = (1 + cu)/(cu + q) = 1/0,5 = 2. Base = M/m = 200.');
  q('2s2023', 11, 5, 1, 'Todos los países del mundo suben G1 financiado con T1, salvo una economía pequeña y abierta que no cambia su política fiscal. En esa economía:',
    ['Como sube la tasa internacional, baja el ahorro y sube la inversión.', 'Como sube la tasa internacional, aumenta el saldo de cuenta corriente.', 'Como baja la tasa internacional, bajan el ahorro y la inversión.', 'Como baja la tasa internacional, sube el ahorro y baja la inversión.', 'La tasa no cambia, pero baja la cuenta corriente.'], 1,
    'Más gasto en el mundo baja el ahorro mundial: sube rw. En la economía chica sube el ahorro, baja la inversión y sube la CC.');
  q('2s2023', 12, 2, 1, 'Oferta de trabajo con pendiente positiva hasta un salario crítico w* y negativa a partir de ahí. Sube el salario real de w a w′. ¿Cuál es FALSA?',
    ['Si w < w* < w′, no se sabe si el trabajo ofrecido al nuevo salario es mayor o menor.', 'Sin efecto ingreso, el efecto sustitución haría caer siempre el ocio.', 'Si w < w′ < w*, tanto el efecto sustitución como el ingreso hacen aumentar el trabajo.', 'Para cualquier w, w′ ambos efectos aumentan el consumo.', 'Sin efecto ingreso, el efecto sustitución haría aumentar siempre el trabajo.'], 2,
    'Aunque la curva tenga pendiente positiva (domina el sustitución), el efecto ingreso siempre empuja a trabajar menos: no es cierto que ambos aumenten el trabajo.');
  q('2s2023', 13, 6, 1, 'Oferta M = m · BM y demanda cuantitativa M = PY/v. El año próximo el multiplicador se duplica y el producto crece 10 %. Para mantener P constante, la base debe ser:',
    ['0,55 · BM', '0,75 · BM', '1,14 · BM', '2 · BM', 'Falta información.'], 0,
    'P = m·v·BM/Y. Con m′ = 2m e Y′ = 1,1Y, P se mantiene si 2x/1,1 = 1: x = 0,55.');
  q('2s2023', 14, 2, 1, 'Demanda de trabajo de una economía con oferta perfectamente inelástica L = L̄ y salario real de equilibrio W/P = 5. Entonces:',
    ['Aumentos en A suben el salario real de equilibrio.', 'Aumentos en K suben la cantidad de trabajo de equilibrio.', 'Un salario nominal mínimo de 6 genera desempleo para cualquier P.', '1 y 3 son correctas.', '1, 2 y 3 son correctas.'], 0,
    'Con oferta vertical, si la demanda sube (por A o K) sólo sube el salario real; la cantidad sigue en L̄. Un mínimo nominal de 6 no muerde si P es alto (por ejemplo W = 10 y P = 2).');
  q('2s2023', 15, 7, 1, T`Solow sin progreso técnico. Economía 1: $y = A_1k^{\alpha}$; economía 2: $y = A_2k^{\alpha}$, con $A_1 < A_2$. Ambas ahorran $s = \alpha$ y son iguales en todo lo demás. Sobre el consumo per cápita de estado estacionario:`,
    ['Podrían consumir más ahorrando menos.', 'Es idéntico en ambas y el máximo posible.', 'El de la economía 2 es mayor.', 'El de la economía 1 es mayor.', 'Ninguna.'], 2,
    'Las dos están en la regla de oro (s = α), así que cada una consume lo máximo que su tecnología permite. Pero con más A la economía 2 produce y consume más.');

  /* ======================= Final 1S 2023 · 10/07/2023 ======================= */
  q('1s2023', 1, 1, 0, 'Entre 2020 y 2021 el PBI nominal aumentó 3 % y el deflactor 4 %. Entonces:',
    ['El IPC también aumentó 4 %.', 'El nivel de actividad aumentó.', 'El nivel de actividad disminuyó.', 'El PBI real aumentó 7 %.', 'El PBI real aumentó 1 %.'], 2,
    'Real = nominal/deflactor: 1,03/1,04 − 1 ≈ −1 %. Cayó la actividad. El IPC es otro índice: no tiene por qué moverse igual.');
  q('1s2023', 2, 1, 0, 'Hay firmas de bienes intermedios y de bienes finales; ambas venden montos positivos, pero las de bienes finales tienen beneficios negativos. ¿Cuál es verdadera?',
    ['El PBI real es negativo.', 'El PBI nominal es cero.', 'El deflactor está aumentando.', 'Las ventas de bienes finales no se cuentan en el PBI.', 'El valor agregado de las firmas de bienes finales es negativo.'], 4,
    'En el modelo de clase el único costo es el insumo intermedio, así que beneficio = valor agregado: si pierden plata, su VA es negativo. El PBI sigue siendo positivo: es la suma de los VA, igual a las ventas finales.');
  q('1s2023', 3, 5, 0, 'Si una economía exporta más de lo que importa:',
    ['La cuenta corriente es negativa.', 'El IPC y el deflactor coinciden.', 'La actividad está aumentando.', 'El ahorro doméstico es mayor que la inversión doméstica.', 'Hay entrada de capitales.'], 3,
    'X − M > 0 implica CC > 0 y CC = S − I. Con superávit, el país presta al mundo: hay salida de capitales, no entrada.');
  q('1s2023', 4, 2, 0, 'Consumo–ocio. Con el trabajo remoto no se pierde tiempo viajando: aumenta el tiempo disponible. Todo lo demás constante:',
    ['Trabaja más porque domina el efecto sustitución.', 'Trabaja menos porque domina el efecto sustitución.', 'El trabajo no cambia.', 'El trabajo cae porque el ocio es normal y sólo hay efecto ingreso positivo.', 'El trabajo aumenta porque sólo hay efecto ingreso positivo y ambos bienes son normales.'], 4,
    'Más horas disponibles no cambian el precio del ocio: es sólo efecto ingreso. Sube el ocio y sube el consumo; para pagar más consumo tiene que trabajar más, así que el ocio sube menos que las horas ganadas y el trabajo aumenta.');
  q('1s2023', 5, 3, 0, 'Consumo intertemporal: un aumento de la tasa de interés real produce:',
    ['Más ahorro sin importar la posición financiera.', 'Más ahorro si el individuo es acreedor.', 'Más ahorro si el individuo es deudor.', 'Menos ahorro si es acreedor y domina el efecto sustitución.', 'Menos ahorro si es deudor y domina el efecto sustitución.'], 2,
    'El efecto sustitución siempre sube el ahorro. Para el deudor el efecto ingreso es negativo (paga más intereses) y también sube el ahorro: el resultado es seguro. Para el acreedor es ambiguo.');
  q('1s2023', 6, 4, 0, 'Economía cerrada; el gobierno financia G1 y G2 (gasto que no cumple ningún rol) con impuestos de suma fija. En este caso:',
    ['Prefieren impuestos en el segundo período porque valoran más el presente.', 'Prefieren pagar en el primero para no pagar intereses.', 'Sin restricciones al crédito, les da lo mismo cuándo les cobren.', 'Prefieren que el gobierno se endeude.', 'Prefieren que todo el gasto ocurra en el primer período.'], 2,
    'Equivalencia ricardiana: lo que importa es el valor presente de los impuestos, y es el mismo. Sin restricciones al crédito pueden deshacer cualquier calendario ahorrando o pidiendo prestado.');
  q('1s2023', 7, 4, 0, 'Economía pequeña y abierta: el gobierno baja los impuestos corrientes sin cambiar el gasto. Podemos afirmar que:',
    ['Si el riesgo país es positivo, el ahorro agregado cae.', 'Si hay hogares con restricciones al crédito, el ahorro agregado aumenta.', 'Sin restricciones y sin riesgo país, el ahorro agregado debe aumentar.', 'Si el riesgo país es positivo, el ahorro agregado aumenta.', 'No importa nada: por equivalencia ricardiana el ahorro no cambia.'], 3,
    'Con riesgo país el gobierno se endeuda a rp > rw: la deuda le sale más cara al consumidor y lo hace más pobre. Consume menos hoy, así que el ahorro privado sube más de lo que cae el público. Con restricciones al crédito pasa lo contrario: el ahorro cae.');
  q('1s2023', 8, 6, 0, 'Gobierno sin acceso al crédito. En una pandemia la velocidad del dinero cae mucho y, a la vez, el gobierno emite mucho para financiar transferencias. Según la teoría cuantitativa:',
    ['El aumento de dinero sube los precios.', 'Sube la demanda de dinero y presiona los precios hacia arriba.', 'Baja la demanda de dinero y suben los precios.', 'Baja la demanda de dinero y bajan los precios.', 'No se puede saber con certeza el efecto sobre los precios.'], 4,
    'P = Mv/Y: M sube (empuja P hacia arriba) y v cae, o sea sube la demanda de dinero (empuja P hacia abajo). Sin magnitudes, el efecto es ambiguo.');
  q('1s2023', 9, 5, 0, 'Dos economías pequeñas y abiertas, A y B; sólo en A algunos individuos tienen restricciones al crédito. En ambas cae la productividad del primer período. Entonces:',
    ['El efecto sobre el producto pasa al segundo período en ambas, menos en la restringida.', 'Pasa al segundo período sólo en la restringida.', 'Se limita al primer período en la restringida porque el ahorro es menos elástico.', 'Se limita al primer período en ambas, pero la CC cae más en la restringida.', 'Se limita al primer período en ambas, pero la CC cae menos en la restringida.'], 4,
    'Con r = rw fijo, la inversión y el producto de mañana no cambian. Los restringidos consumen todo su ingreso: cuando cae, recortan consumo y no ahorro. Por eso el ahorro (y la CC) cae menos en A.');
  q('1s2023', 10, 6, 0, 'La autoridad monetaria aumenta la cantidad de dinero para estimular la actividad. Podemos afirmar que:',
    ['Si precios y salarios son flexibles, siempre cumple su objetivo.', 'Si es paciente, en el largo plazo siempre lo cumple.', 'Si los salarios están regulados y hay exceso de oferta de trabajo, puede cumplirlo.', 'Si los salarios están regulados y hay exceso de demanda de trabajo, puede cumplirlo.', 'Con el mercado en equilibrio y todo flexible, puede cumplirlo.'], 2,
    'Con todo flexible el dinero es neutral. Con un salario nominal fijo y desempleo (exceso de oferta), emitir sube P, baja el salario real W/P y las firmas contratan más.');
  q('1s2023', 11, 6, 0, 'Los individuos tienen el 50 % de su dinero en depósitos y los bancos guardan un tercio de los depósitos como reservas. Si el ingreso real sube 6 % y vale la teoría cuantitativa:',
    ['Para mantener P constante hay que subir la base 4 %.', 'Hay que reducir la base 4 %.', 'Hay que subir la base 9 %.', 'El multiplicador monetario es 1,5.', 'La creación secundaria se debilita cuando sube el ingreso.'], 3,
    'Con c = 0,5 de circulante y q = 1/3: m = 1/[1 − (1 − q)(1 − c)] = 1/(1 − 1/3) = 1,5. Para mantener P con Y +6 % la base tendría que subir 6 %, que no está entre las opciones.');
  q('1s2023', 12, 5, 0, 'Economía pequeña y abierta. ¿Efecto probable de un mayor endeudamiento de los gobiernos a nivel global?',
    ['Si el riesgo país es cero, ninguno.', 'Sube la tasa internacional y cae el producto del segundo período.', 'Baja la tasa internacional y sube la CC.', 'Si vale la equivalencia ricardiana, ninguno.', 'Si nadie tiene restricciones al crédito, ninguno.'], 1,
    'Más deuda pública mundial es menos ahorro mundial: sube rw. En la economía chica cae la inversión, hay menos capital y cae Y₂.');
  q('1s2023', 13, 7, 0, 'Solow básico: A y B tienen Y = 10K^0,3 N^0,7, n = 0,05 y δ = 0,1, pero A ahorra más. Entonces:',
    ['El producto per cápita de estado estacionario es mayor en A.', 'El consumo per cápita de EE es mayor en A.', 'El producto agregado crece más rápido en A.', 'El producto agregado crece más rápido en B.', 'El consumo per cápita de EE es mayor en B.'], 0,
    'Más s, más k* y más y*. El consumo depende de si está por encima o por debajo de la regla de oro (no lo sabemos). En EE el producto agregado crece a n en las dos.');
  q('1s2023', 14, 7, 0, 'El modelo de Solow con progreso tecnológico extiende el básico porque:',
    ['Más álgebra siempre es mejor.', 'Permite considerar el rol del gobierno.', 'Permite obtener la regla de oro.', 'El básico es inconsistente con el crecimiento sostenido per cápita que se observa.', 'El básico es inconsistente con tasas de ahorro negativas.'], 3,
    'Sin progreso técnico, en estado estacionario el producto per cápita no crece; en los datos crece de forma sostenida. Con progreso técnico crece a g.');
  q('1s2023', 15, 8, 0, 'La tasa de destrucción de empleo no depende del género, y la tasa natural de desempleo de las mujeres es mayor que la de los hombres. Según el modelo de creación y destrucción:',
    ['Los hombres encuentran trabajo a una tasa mayor.', 'Los hombres encuentran trabajo a una tasa menor.', 'La participación de los hombres es mayor.', 'La participación de los hombres es menor.', 'Más de una es correcta.'], 0,
    'U* = σ/(σ + φ). Con el mismo σ, una U* más alta implica una φ más baja: las mujeres encuentran trabajo a una tasa menor. El modelo no dice nada de la participación.');

  /* ======================= Final 1S 2025 · 11/07/2025 · ejercicio 1 (V/F/I) ======================= */
  q('1s2025', 1, 2, 0, 'Verdadera, falsa o incierta: «Si el individuo recibe una transferencia de suma fija (por ejemplo, una herencia), responde ofreciendo más trabajo porque el efecto sustitución domina al efecto ingreso».', VFI, 1,
    'Falsa. Una transferencia de suma fija no cambia el salario: no hay efecto sustitución. Sólo hay efecto ingreso: con el ocio normal, consume más ocio y trabaja menos.');
  q('1s2025', 2, 3, 0, 'V/F/I: «En el modelo de consumo intertemporal, un aumento de la tasa de interés real aumenta el ahorro individual sin importar la posición financiera».', VFI, 1,
    'Falsa. Para un deudor sí (los dos efectos suben el ahorro). Para un acreedor el efecto ingreso es positivo y le hace ahorrar menos: el resultado depende de qué efecto domine.');
  q('1s2025', 3, 6, 0, 'V/F/I: «Hay un salario mínimo por encima del de equilibrio. Si la autoridad monetaria disminuye las reservas obligatorias, el desempleo caerá».', VFI, 2,
    'Incierta. Menos encaje sube el multiplicador y M, y con eso P. Si el mínimo está fijado en pesos (nominal), el mínimo real W/P baja y el desempleo cae. Si está fijado en términos reales, no cambia nada. Hay que decir en qué caso estás.');
  q('1s2025', 4, 4, 0, 'V/F/I: «Una economía pequeña y abierta reduce impuestos corrientes sin cambiar el gasto. Si existen hogares con restricciones al crédito, el ahorro agregado aumenta».', VFI, 1,
    'Falsa. Los restringidos consumen la baja de impuestos: su ahorro no sube, mientras el ahorro público cae en todo el monto. El ahorro agregado cae (y la CC empeora).');
  q('1s2025', 5, 7, 0, 'V/F/I: «El modelo de Solow con progreso técnico permite alinear las predicciones del modelo con el crecimiento sostenido per cápita de las economías modernas».', VFI, 0,
    'Verdadera. En el básico, en EE el producto per cápita es constante. Con progreso técnico a tasa g, en EE el producto per cápita crece a g.');

  /* ======================= Final 2S 2022 · 16/12/2022 (respuestas marcadas en el PDF) ======================= */
  q('2s2022', 2, 4, 1, 'En una economía cerrada, un aumento del gasto público financiado con impuestos corrientes:',
    ['Desplaza la oferta de ahorro a la izquierda y baja la tasa de interés.', 'Desplaza la oferta de ahorro a la izquierda y sube la tasa de interés.', 'Desplaza la oferta de ahorro a la izquierda sin cambiar la tasa.', 'Desplaza la oferta de ahorro a la derecha y sube la tasa.', 'Desplaza la oferta de ahorro a la derecha y baja la tasa.'], 1,
    'S = Y − C − G: G sube y C baja sólo en parte (suavizan), así que el ahorro total cae. Menos ahorro en el mercado de fondos: sube r (crowding out).');
  q('2s2022', 3, 3, 1, 'Una consumidora elige consumo presente C₁* > Y₁. Ante un aumento de la tasa de interés:',
    ['Sufre un efecto ingreso negativo.', 'Sufre un efecto ingreso positivo.', 'No sufre efecto ingreso.', 'No sufre efecto sustitución.', '(a) y (d) son correctas.'], 0,
    'Si C₁ > Y₁ es deudora: con r más alta paga más intereses y es más pobre. Efecto ingreso negativo.');
  q('2s2022', 4, 8, 1, 'Modelo de búsqueda: shocks que hacen caer la tasa de creación de empleo:',
    ['Caída del seguro de desempleo, caída del salario de reserva, más incertidumbre y shock negativo al producto.', 'Aumento del seguro, menos incertidumbre y shock positivo.', 'Caída del seguro, suba de la tasa de interés y shock negativo a la productividad.', 'Caída del seguro, menos incertidumbre y recesión.', 'Aumento del seguro de desempleo, más incertidumbre y shock negativo al producto.'], 4,
    'Un seguro más alto y más incertidumbre suben el salario de reserva (más exigentes); un shock negativo mueve las ofertas hacia abajo. Las tres cosas bajan la probabilidad de aceptar una oferta, φ.');
  q('2s2022', 5, 7, 1, 'Con crecimiento poblacional, el consumo de estado estacionario es máximo cuando:',
    ['PMgL = PMgK.', 'PMgL = δ + n.', 'PMgK = δ + n.', 'PMgK = n.', 'PMgK = δ.'], 2,
    T`Regla de oro: $c = f(k) - (n+\delta)k$ es máximo cuando $f'(k) = n + \delta$.`);
  q('2s2022', 6, 5, 1, 'Economía pequeña, abierta y sin riesgo país. Una suba esperada de la productividad futura (A₂ ↑) implica:',
    ['Cae la CC y caen los salarios reales del primer período.', 'Cae la CC y cae el empleo del segundo período.', 'Sube la CC y el salario real futuro.', 'Sube la CC y los salarios reales del primer período.', 'Empeora la CC y sube la cantidad demandada de capital y de trabajo del segundo período.'], 4,
    'A₂ ↑ sube la PMgK₂: más inversión. Además los hogares se sienten más ricos y ahorran menos. CC = S − I cae. En el período 2 las firmas demandan más K y más L.');
  q('2s2022', 7, 4, 1, 'El candidato A quiere subir el gasto presente con deuda «para que no lo pague el contribuyente». El país es riesgoso: el gobierno se endeuda a una tasa mayor que las familias. Usted asesora al opositor B. Le sugiere argumentar:',
    ['Por equivalencia ricardiana da igual cómo se financie.', 'La deuda de hoy la paga alguien mañana: A esconde una suba de impuestos futuros.', 'Si se hace, sería preferible financiarlo con impuestos corrientes.', 'Hay que proponer lo mismo porque estimula el empleo.', '(b) y (c) son correctas.'], 4,
    'La deuda se paga con impuestos futuros (b). Y como el gobierno paga una tasa más alta que la del consumidor, la deuda le sale más cara a los hogares que pagar el impuesto hoy (c).');
  q('2s2022', 8, 5, 1, 'Argentina (chica) y China (grande). Se espera una crisis en China, interpretada como una caída de su productividad. La tasa internacional que enfrenta Argentina:',
    ['No cambia: Argentina es chica.', 'Sube: el ahorro chino cae y la inversión china se expande.', 'Baja: el ahorro chino aumenta y la inversión china se contrae.', 'No cambia: el mercado chino se ajusta solo.', 'No se puede determinar.'], 2,
    'Clave oficial: una crisis esperada baja la inversión china (menos productividad del capital) y los chinos ahorran más ante un futuro peor. Hay más ahorro que inversión a la tasa vieja: rw baja.');
  q('2s2022', 9, 4, 1, 'Economía cerrada; los agentes suavizan consumo y parte de ellos tiene restricciones al crédito activas. El gobierno baja el gasto del primer período. Entonces:',
    ['El efecto sobre el ahorro total es nulo porque no vale la equivalencia ricardiana.', 'El ahorro sube para todos en la misma proporción.', 'El ahorro total sube por los individuos con restricción al crédito.', 'Depende de la tasa: positivo para acreedores, negativo para deudores.', 'Ninguna de las anteriores.'], 4,
    'S = Y − C − G: menos G sube el ahorro total. Pero no es «por» los restringidos: ellos consumen todo lo que reciben y no ahorran más. Las otras opciones tienen razones equivocadas.');
  q('2s2022', 10, 8, 0, 'Población activa constante, sin gente fuera de la fuerza laboral, σ = 0,13 y φ = 0,26. La tasa natural de desempleo es:',
    ['1/8', '1/4', '1/2', '1/3', '1/6'], 3,
    'U* = σ/(σ + φ) = 0,13/0,39 = 1/3. (En el PDF las fracciones salieron mal impresas y aparece marcada otra opción; con la fórmula del curso da 1/3.)');
  q('2s2022', 11, 6, 1, 'El producto real crece a g > 0. Sus clientes temen por la inflación. Usted les dice:',
    ['Crecen la economía y la demanda de dinero: eso provoca deflación.', 'Crecen la economía y la demanda de dinero: eso provoca inflación.', 'Para precios estables, el Banco Central debería aumentar el dinero a la tasa g.', '(b) y (c).', '(a) y (c).'], 4,
    'Si M no cambia y la demanda de dinero crece con Y, los precios bajan (a). Con demanda cuantitativa, para mantener P hay que hacer crecer M al mismo ritmo g (c). La clave aclara que (c) vale con demanda cuantitativa.');
  q('2s2022', 12, 6, 1, 'Baumol-Tobin: cae la tasa de interés nominal que paga el banco. Provoca:',
    ['Sube el costo financiero: baja M* y se va más veces al banco.', 'Baja el costo financiero: baja M* y se va más veces.', 'Sube el costo financiero: sube M* y se va menos veces.', 'Baja el costo financiero: sube M* y se va menos veces al banco.', 'Ninguna.'], 3,
    T`Con R más baja, tener efectivo cuesta menos: conviene retirar más cada vez ($M^* = \sqrt{2bY/R}$ sube) y se va menos al banco.`);
  q('2s2022', 13, 8, 1, 'Mercado laboral con PMgL = α(K/L)^(1−α), oferta inelástica L = 10, α = 0,65, P = 1 y K = 150. Con un salario mínimo de 1,9, el desempleo es:',
    ['4,5', '3', '3,33', '2', 'Faltan datos.'], 1,
    T`Demanda: $0{,}65\,(150/L)^{0{,}35} = 1{,}9 \Rightarrow 150/L = (1{,}9/0{,}65)^{1/0{,}35} \approx 21{,}4 \Rightarrow L \approx 7$. Desempleo = 10 − 7 = 3.`);
  q('2s2022', 14, 4, 1, T`Economía abierta: el gobierno se endeuda a $r_p$ y los hogares a $r_w$. Restricción de los hogares $c_1 + \frac{c_2}{1+r_w} = Y_1 - T_1 + \frac{Y_2 - T_2}{1+r_w}$; gobierno $T_1 = G_1 - B_1$, $T_2 = G_2 + (1+r_p)B_1$. Reemplazando:`,
    [T`Queda $c_1 + \frac{c_2}{1+r_w} = Y_1 + \frac{Y_2}{1+r_w} - G_1 - \frac{G_2}{1+r_w}$ sin importar $r_p$.`, T`Queda lo anterior $+\,B\left(1 - \frac{1+r_p}{1+r_w}\right)$: hay un solo valor de $r_p$ en que vale la equivalencia ricardiana.`, 'Queda lo mismo con el término en B, y no existe ningún r_p con equivalencia ricardiana.', 'Queda sin el término en B siempre que r_p = 0, por lo que no vale la equivalencia.', 'Queda con el término en B y no existe r_p con equivalencia (otra versión).'], 1,
    T`Aparece $B\left(1 - \frac{1+r_p}{1+r_w}\right)$. Es cero (y la deuda no importa) sólo si $r_p = r_w$. Con $r_p > r_w$ más deuda achica la riqueza del hogar.`);
  q('2s2022', 15, 6, 1, 'Pequeña economía abierta, sin gobierno, con dinero; K₁ fijo, demanda de dinero cuantitativa y oferta fija. Mejora temporaria de la tecnología del primer período (A₁ ↑):',
    ['Suben el empleo y el producto del primer período; la curva de ahorro se corre a la derecha; sube la demanda de dinero y bajan los precios. No hay efectos en el segundo período.', 'Lo mismo pero sube la tasa de interés y cae el producto del segundo período.', 'La curva de ahorro se corre a la izquierda y cae la demanda de dinero.', 'Sube la tasa, cae la demanda de dinero y cae el producto futuro.', 'Cae el producto corriente.'], 0,
    'Economía chica: r = rw no cambia, así que la inversión y el período 2 no se mueven. Y₁ ↑ sube el ahorro y la demanda de dinero (PY/v): con M fija, P cae.');

  /* ======================= Final 2S 2019 · 20/12/2019 (respuestas marcadas en el PDF) ======================= */
  q('2s2019', 1, 1, 1, 'El nivel de precios se mide con el IPC y con el deflactor. ¿Cuál es correcta?',
    ['El deflactor mantiene las cantidades fijas en toda la serie.', 'Ambos sobreestiman la inflación.', 'Si los precios locales no cambian y suben los importados, el deflactor muestra menos inflación que el IPC.', 'El IPC mantiene las cantidades fijas en toda la serie.', '(c) y (d) son correctas.'], 4,
    'El IPC usa una canasta fija (Laspeyres) que incluye importados; el deflactor usa las cantidades de cada año y sólo producción local. Si suben los importados, sube el IPC y el deflactor no.');
  q('2s2019', 2, 2, 1, 'Consumo–ocio con restricción PC = WL + B. ¿Cómo reacciona si los precios suben 50 % y el salario nominal se duplica?',
    ['Trabaja y consume más porque ambos están en la utilidad.', 'Si el efecto sustitución domina al ingreso, trabaja y consume más.', 'Si domina el efecto ingreso, trabaja más y consume más.', 'Como subió la inflación, es más pobre: consume menos y trabaja más.', 'No se puede asegurar nada.'], 1,
    'El salario real sube (2/1,5): el efecto sustitución lleva a trabajar más y consumir más. Si domina, trabaja y consume más.');
  q('2s2019', 3, 3, 1, 'Producción Y = A(K^α + L^(1−α)). Un terremoto destruye la mitad del capital en el primer período. Entonces:',
    ['Cae el producto, la demanda de trabajo, el salario y el consumo en ambos períodos y el ahorro.', 'Cae el producto, sube el ahorro y cae el consumo hoy.', 'Cae el producto y el consumo hoy, sube el consumo mañana y el ahorro.', 'Cae el producto, cae el consumo hoy y mañana y cae el ahorro.', 'Cae el producto y el salario, cae el consumo hoy, sube el ahorro y el consumo mañana.'], 3,
    'Con esta función la PMgL no depende de K: la demanda de trabajo y el salario no cambian. Cae Y₁ (shock transitorio): suavizando, baja el consumo de los dos períodos y el ahorro cae.');
  q('2s2019', 4, 3, 1, 'Elección intertemporal: ante una caída de la tasa de interés real podemos asegurar que:',
    ['Si es acreedor cae su C₂; si es deudor se endeuda más y consume más hoy.', 'Aumenta C₁ y cae C₂.', 'Si es acreedor consume más hoy y ahorra menos.', 'Si es acreedor ahorra más porque es más pobre; si es deudor se endeuda más.', 'Si no es ni deudor ni acreedor, sigue sin ahorrar.'], 0,
    'Acreedor: el sustitución y el ingreso (es más pobre) bajan C₂. Deudor: el sustitución y el ingreso (es más rico) suben C₁, así que se endeuda más.');
  q('2s2019', 5, 3, 1, 'Economía cerrada con algunos consumidores con restricciones al crédito activas. Ante una caída de la productividad presente (A₁):',
    ['La curva de ahorro aumenta menos que sin restricciones.', 'Aumenta más que sin restricciones.', 'Se contrae más que sin restricciones.', 'Se contrae menos que sin restricciones.', 'El efecto es igual con o sin restricciones.'], 3,
    'Los restringidos consumen todo su ingreso: si cae, recortan consumo y no ahorro. El ahorro agregado cae menos.');
  q('2s2019', 6, 4, 1, 'Para recaudar, el gobierno puede elegir un impuesto de suma fija o uno proporcional al ingreso. Para minimizar la pérdida de bienestar elegiría:',
    ['Proporcional, porque no afecta el precio relativo ocio–consumo.', 'Suma fija, porque afecta el precio relativo y la gente trabaja menos.', 'Proporcional, porque al afectar el precio relativo la presión no debe ser tan alta.', 'Suma fija, porque al no afectar el precio relativo ocio–consumo, la presión no debe ser tan alta para recaudar lo mismo.', 'Ninguna.'], 3,
    'El de suma fija sólo tiene efecto ingreso: no distorsiona la decisión de trabajar. El proporcional baja el salario neto y hace trabajar menos, lo que achica la base: recauda lo mismo con más costo.');
  q('2s2019', 7, 7, 1, T`Solow con $k^* = \left(\frac{sA}{\delta+n}\right)^{\frac{1}{1-\alpha}}$ y $c = (1-s)y$. Con $s = 0{,}45$, $\alpha = 0{,}4$, $A = 3$, $\delta = 0{,}1$, $n = 0{,}05$:`,
    ['No es eficiente: podría bajar s, consumir más hoy y también más en el estado estacionario.', 'Debería subir s para tener más capital y más consumo.', 'En estado estacionario no puede mejorar.', 'Depende de si hay gobierno.', 'Ninguna.'], 0,
    'La regla de oro es s = α = 0,4. Ahorra 0,45: está por encima (ineficiencia dinámica). Bajar s sube el consumo hoy y en el largo plazo.');
  q('2s2019', 8, 8, 1, 'Modelo de búsqueda. ¿Qué shock es compatible con más desempleo de largo plazo?',
    ['Aumento de la productividad.', 'Reducción del seguro de desempleo.', 'Caída de la productividad.', 'Más ofertas de salarios altos.', 'Ninguna.'], 2,
    'Con menos productividad las ofertas salariales son peores: se aceptan menos, cae φ y sube U* = σ/(σ + φ).');
  q('2s2019', 10, 2, 1, 'Una empresa contrata 10 trabajadores con W = 10 y P = 5. En el segundo período W = 14 y P = 6,5. La empresa:',
    ['Mantiene el número de trabajadores.', 'Despide gente: el salario real que paga es mayor que la productividad marginal.', 'Despide: el salario real es menor que la PMgL.', 'Contrata: el salario real es menor que la PMgL.', 'Contrata y el salario real sube.'], 1,
    'El salario real sube de 10/5 = 2 a 14/6,5 ≈ 2,15. Con 10 trabajadores la PMgL era 2: ahora el salario real la supera y conviene contratar menos.');
  q('2s2019', 11, 4, 1, 'Haití (chica y abierta) recibe préstamos para el gobierno a una tasa menor que la internacional (r* < rw); los privados pagan rw. El nivel de deuda del gobierno que preferirían los consumidores es:',
    ['Cualquiera: vale la equivalencia ricardiana.', 'B = 0: que financie el gasto con impuestos del mismo período.', 'Que cobre todos los impuestos en t = 2 y se endeude todo lo necesario en t = 1.', 'Que cobre todo en t = 1 y sea acreedor.', 'Falta información.'], 2,
    'Es el caso inverso al riesgo país: el gobierno consigue plata más barata que el hogar. Cada peso de deuda pública le ahorra intereses al consumidor: quiere toda la deuda posible.');
  q('2s2019', 12, 6, 1, 'Cuando el dinero es neutral, ¿cuál es correcta?',
    ['La inflación sólo puede generarse por la oferta de dinero.', 'Los bancos centrales no pueden usar la emisión para afectar variables reales.', 'Emitir genera inflación y hace caer la producción.', 'Emitiendo se estimula la actividad y la emisión no es inflacionaria.', 'Ninguna.'], 1,
    'Neutralidad: el dinero sólo cambia precios y variables nominales; producto, empleo y consumo no se mueven. La inflación también puede venir por caídas del producto, así que (a) no.');
  q('2s2019', 13, 6, 1, 'El Banco Central tiene un objetivo de inflación del 2 %; el producto no va a crecer más del 2 %. Si la base crece 5 %, según la teoría cuantitativa:',
    ['La inflación será igual al objetivo.', 'Será menor al objetivo.', 'Será mayor al objetivo porque el producto crece igual que la oferta.', 'Será mayor al objetivo porque el producto crece menos que la oferta de dinero.', 'Ninguna.'], 3,
    'π ≈ μ − g = 5 − 2 = 3 % > 2 %.');
  q('2s2019', 14, 6, 1, 'Economía cerrada con dinero. ¿Cuál es FALSA?',
    ['Un aumento de la oferta monetaria siempre es inflacionario.', 'Si la gente quiere más efectivo y el BC no emite, puede haber deflación.', 'Emitir ante una caída del producto es más inflacionario que no hacer nada.', 'Si el dinero crece igual que su demanda, los precios no cambian.', 'Emitir ante un shock adverso puede bajar el salario real.'], 0,
    'No siempre: si la demanda de dinero sube al mismo ritmo (por ejemplo, porque crece Y), emitir no sube los precios.');
  q('2s2019', 15, 6, 1, 'Baumol-Tobin. ¿Cuál NO es correcta?',
    ['La demanda sale de minimizar costos de transacción y financieros.', 'Un impuesto al retiro de efectivo hace ir menos veces al banco.', 'Una tasa nominal más alta hace ir más veces al banco.', 'Filas más largas y una tasa nominal más alta suben la tenencia promedio de dinero.', 'La tenencia y las visitas dependen positivamente del consumo.'], 3,
    T`Filas más largas (b ↑) suben la tenencia, pero una tasa más alta la baja: el efecto conjunto es ambiguo. Las demás salen de $M^* = \sqrt{2bY/R}$ y $n = \sqrt{RY/2b}$.`);

  /* ======================= Final 2S 2018 · 11/12/2018 ======================= */
  q('2s2018', 1, 1, 0, 'La inflación medida por el deflactor y por el IPC pueden diferir porque:',
    ['El deflactor sólo considera importados.', 'La canasta es la misma para los dos.', 'El IPC sólo incorpora producción nacional.', 'La canasta del IPC es estable y la del deflactor no.', 'Ninguna.'], 3,
    'El IPC pondera con una canasta fija del año base; el deflactor usa las cantidades producidas cada año (y sólo producción local).');
  q('2s2018', 2, 2, 0, 'Consumo–ocio. Si sube el nivel de precios y el salario nominal no cambia:',
    ['La oferta laboral sube para enfrentar el costo de vida.', 'Baja porque el salario real es menor.', 'Sube si el efecto ingreso es mayor que el sustitución.', 'Baja si el efecto ingreso es mayor que el sustitución.', 'Sube si el efecto sustitución es mayor que el ingreso.'], 2,
    'Baja el salario real. Sustitución: el ocio es más barato y trabaja menos. Ingreso: es más pobre y trabaja más. Sube la oferta sólo si domina el ingreso.');
  q('2s2018', 3, 3, 0, 'Agente deudor en dos períodos. Cae la tasa de interés real. Efectos:',
    ['Ahorra más por un efecto ingreso positivo.', 'Seguro sube el consumo de hoy y cae el ahorro; el consumo de mañana depende de las preferencias.', 'Sube el consumo de hoy, cae el de mañana y cae el ahorro.', 'Como es impaciente, pasa todo su consumo a hoy.', 'No se puede asegurar nada.'], 1,
    'Para un deudor, una r más baja: sustitución sube C₁ y baja C₂; ingreso (es más rico) sube los dos. C₁ sube seguro (se endeuda más); C₂ es ambiguo.');
  q('2s2018', 4, 3, 0, 'Economía cerrada con restricciones al crédito activas para algunas familias. Una recesión genera:',
    ['Caída del producto y el empleo y suba del producto futuro.', 'Una caída del ahorro menor que en una economía idéntica sin restricciones.', 'Una caída del ahorro mayor que sin restricciones.', 'Más déficit de cuenta corriente y más riesgo país.', 'Ninguna.'], 1,
    'Las familias restringidas absorben la caída del ingreso con menos consumo y no con menos ahorro: el ahorro agregado cae menos.');
  q('2s2018', 5, 3, 0, 'Un aumento de la tasa de depreciación δ:',
    ['Sólo encarece el capital de mañana: la inversión se corre a la izquierda y baja r.', 'Sólo hay que reponer más capital: la inversión sube.', 'El capital de mañana es más caro y además el de hoy se deprecia más rápido: el efecto sobre la inversión es indeterminado.', 'Depende de si la economía es abierta o cerrada.', 'La inversión no depende de δ.'], 2,
    'I = K₂ − (1 − δ)K₁. Con δ más alto la firma quiere menos K₂ (PMgK = r + δ), pero hay que reponer más de K₁. Los dos efectos van en sentido contrario.');
  q('2s2018', 6, 4, 0, 'Recaudar con un impuesto de suma fija o uno proporcional al ingreso:',
    ['Suma fija sólo efecto ingreso; proporcional sólo sustitución.', 'Suma fija sólo sustitución; proporcional sólo ingreso.', 'Suma fija ingreso y sustitución; proporcional sólo sustitución.', 'Suma fija tiene efecto ingreso; el proporcional, ingreso y sustitución.', 'Son equivalentes.'], 3,
    'El de suma fija no cambia el salario neto: sólo te hace más pobre. El proporcional además baja el salario neto (precio del ocio): ingreso y sustitución.');
  q('2s2018', 7, 8, 0, 'Creación y destrucción de empleo con σ = 0,1, φ = 0,2 y U > 1/3. En su convergencia a la tasa natural, la tasa de desempleo:',
    ['Está disminuyendo.', 'Está estable.', 'Está aumentando.', 'Tiende a 0,1.', 'Tiende a 0,2.'], 0,
    'U* = 0,1/0,3 = 1/3. Si está por encima, salen más personas del desempleo de las que entran: baja hacia 1/3.');
  q('2s2018', 8, 8, 0, 'Modelo de búsqueda. Si la economía atraviesa un período de alto crecimiento:',
    ['El salario de reserva es menor.', 'Aumenta el seguro de desempleo.', 'La tasa de creación de empleo es mayor que antes.', 'Hay más desempleados.', 'La tasa de creación es menor.'], 2,
    'Con crecimiento las ofertas salariales mejoran: es más probable recibir una oferta por encima del salario de reserva. Sube φ.');
  q('2s2018', 9, 8, 0, 'Mercado de trabajo con oferta creciente y demanda decreciente; se impone un salario real mínimo por encima de w* y además cae la demanda por una recesión:',
    ['Hay menos desempleo que sin recesión.', 'No hay desempleo.', 'Hay más desempleo que sin recesión.', 'El desempleo no cambia.', 'No se puede saber.'], 2,
    'Al salario mínimo la oferta es la misma y la demanda es menor: la brecha (desempleo) se agranda.');
  q('2s2018', 10, 7, 0, 'Solow: disminuye la tasa de depreciación δ. Es cierto que:',
    ['El capital per cápita de estado estacionario es mayor.', 'El producto per cápita es menor.', 'El cambio en la inversión per cápita de EE es indeterminado.', 'Los agentes ahorran una porción menor.', 'Ninguna.'], 0,
    'k* = (sA/(n + δ))^(1/(1−α)): con δ menor, k* sube (y también y*).');
  q('2s2018', 11, 7, 0, 'Solow con Y = A K^(1/3) L^(2/3); los agentes ahorran el 40 % de su ingreso. Para maximizar el consumo per cápita de EE deberían:',
    ['Aumentar la tasa de ahorro.', 'Reducir la tasa de ahorro.', 'Aumentar la productividad.', 'Aumentar la inversión per cápita.', 'No hay información suficiente.'], 1,
    'Regla de oro: s = α = 1/3 ≈ 33 %. Ahorran 40 %: están por encima, tienen que ahorrar menos.');
  q('2s2018', 12, 5, 0, 'Pequeña economía abierta sin gobierno, con superávit de CC. Shock adverso a la tecnología del primer período:',
    ['Caen producto, salario, empleo y ahorro, y la CC se vuelve deficitaria.', 'Caen producto, salario, empleo y ahorro, y el signo de la CC queda indeterminado.', 'Caen producto y salario, el empleo no cambia y sube el ahorro.', 'Caen producto, salario y empleo, sube el ahorro y la CC se vuelve deficitaria.', 'Caen producto, salario y empleo, sube el ahorro y la CC queda indeterminada.'], 1,
    'Cae la PMgL₁: caen el salario y el empleo, y cae Y₁. Es transitorio: suavizan y el ahorro cae. La inversión no cambia (r = rw), así que la CC cae; si cambia de signo depende del tamaño del shock.');
  q('2s2018', 13, 6, 0, 'Cada trabajador deposita todo su salario en un banco. Si las reservas son 100 y el multiplicador es 2:',
    ['La base (M0) es 100.', 'La oferta de dinero (M1) es 100.', 'La base es 50.', 'M1 es 50.', 'No se puede saber.'], 0,
    'Si nadie tiene efectivo, la base son sólo las reservas: M0 = 100. Con m = 2, M1 = 200.');
  q('2s2018', 14, 6, 0, 'Vale la teoría cuantitativa. Cae el producto y el Banco Central reduce la base. Entonces:',
    ['El nivel de precios es menor al inicial.', 'Es mayor.', 'Es igual.', 'La teoría no relaciona P con el producto.', 'No se puede saber.'], 4,
    'P = Mv/Y: la caída de Y sube P y la de M lo baja. Sin magnitudes no se sabe.');
  q('2s2018', 15, 6, 0, 'Baumol-Tobin: aumenta la tasa nominal que pagan los activos financieros. Implica que:',
    ['Va más veces al banco y sube la tenencia promedio.', 'Va más veces al banco y baja la tenencia promedio de saldos reales.', 'Va menos veces y baja la tenencia.', 'Va menos veces y sube la tenencia.', 'Va menos veces y no cambia la tenencia.'], 1,
    'Tener efectivo cuesta más: retira menos cada vez (M* baja) y por eso va más seguido.');

  /* ======================= Final 2S 2017 · 12/12/2017 ======================= */
  q('2s2017', 1, 1, 0, 'El índice de precios al consumidor (IPC):',
    ['Usa una canasta constante.', 'Usa una canasta variable.', 'Sólo incluye bienes producidos en el país.', 'Mide los precios de todos los bienes de la economía.', '(a) y (d).'], 0,
    'Es un índice de Laspeyres: canasta fija del año base, de lo que consume un hogar típico (incluye importados y no incluye todos los bienes).');
  q('2s2017', 2, 2, 0, 'Utilidad en consumo y ocio, restricción PC = WL + B y L + O = N. Si P se triplica y W se duplica:',
    ['El consumo cae, el ocio aumenta y el trabajo cae.', 'El consumo cae, el ocio cae y el trabajo aumenta.', 'El consumo cae y no se sabe qué pasa con el ocio y el trabajo.', 'No se puede determinar nada.', 'El consumo cae a un tercio y el trabajo se duplica.'], 2,
    'El salario real cae (2/3) y también el ingreso no laboral real B/P. El consumo baja por los dos efectos. El ocio: sustitución lo sube, ingreso lo baja: ambiguo.');
  q('2s2017', 3, 2, 0, 'Un período; consumo y ocio normales; ingreso laboral y beneficios de una firma. Una reducción de los beneficios produce:',
    ['Más ocio y menos consumo, porque domina el efecto ingreso.', 'Más consumo y más ocio.', 'Más trabajo porque el ocio es más caro.', 'Más horas de trabajo y menos consumo.', 'Menos consumo, ocio indeterminado.'], 3,
    'Bajar B no cambia el salario: sólo efecto ingreso. Con los dos bienes normales, baja el consumo y baja el ocio: trabaja más.');
  q('2s2017', 4, 3, 0, 'Con K_{t+1} = (1 − δ)K_t + I_t, la firma determina su inversión en t así:',
    ['Elige el capital que maximiza sus beneficios de ambos períodos.', 'Elige el capital que maximiza la utilidad del consumidor.', 'Elige el capital que maximiza sus beneficios del segundo período, porque el capital del primero está dado.', 'Maximiza la utilidad del consumidor en el segundo período.', 'Elige K tal que la PMgK = r.'], 2,
    'K₁ ya está dado: lo único que se elige es K₂, mirando los beneficios del período 2 (PMgK₂ = r + δ). La (e) sólo valdría con δ = 0.');
  q('2s2017', 5, 3, 0, 'El agente no es ni deudor ni acreedor y sube r:',
    ['El ahorro baja: ambos efectos son negativos.', 'El ahorro sube: el sustitución es positivo y el ingreso es nulo.', 'Sube: sustitución nulo e ingreso positivo.', 'Indeterminado: sustitución positivo e ingreso negativo.', 'Indeterminado: sustitución negativo e ingreso positivo.'], 1,
    'Si no tiene deuda ni ahorro, el cambio de r no lo hace ni más rico ni más pobre: el efecto ingreso es nulo. El sustitución sube el ahorro.');
  q('2s2017', 6, 4, 0, 'Economías A y B, cerradas, iguales salvo que en A hay restricciones al crédito activas para algunos. El gobierno gasta sólo en el primer período y financia con impuestos del primer período. Si anuncia un aumento de impuestos (y del gasto):',
    ['El ahorro total no cambia en A y cae en B.', 'No cambia en ninguna.', 'La tasa no cambia en A y sube en B.', 'La tasa no cambia en ninguna.', 'Ninguna.'], 4,
    'S = Y − C − G. Más G con más T: los no restringidos bajan C sólo en parte, así que S cae en las dos economías (menos en A, donde los restringidos recortan todo su consumo). Ninguna opción lo describe.');
  q('2s2017', 7, 7, 0, 'Solow: la tasa de ahorro está por debajo de la regla de oro. ¿Cuál es FALSA?',
    ['Subir s baja el consumo en el corto plazo.', 'Subir s necesariamente baja el consumo de estado estacionario.', 'Subir s aumenta el capital per cápita de EE.', 'Subir s aumenta la inversión per cápita del período siguiente.', 'Subir s aumenta el producto per cápita del período siguiente.'], 1,
    'Por debajo de la regla de oro, ahorrar más sube el consumo de largo plazo (aunque al principio lo baje).');
  q('2s2017', 9, 7, 0, 'Solow sin cambio tecnológico. ¿Cuál es correcta?',
    ['Si k < k*, la población crece más que Y.', 'Si y > y*, tiene que ser k < k*.', 'Si k < k*, K crece más rápido que la población.', 'En EE, K e Y son constantes.', 'Ninguna.'], 2,
    'Si k < k*, k está subiendo: K/N crece, o sea K crece más que N. En EE, K e Y crecen a n (no son constantes).');
  q('2s2017', 10, 8, 0, 'Creación y destrucción de empleo con fuerza laboral constante. Si el desempleo está por debajo de su estado estacionario:',
    ['Se crean más puestos que en EE.', 'La variación de desempleados es negativa.', 'La variación de empleados es negativa, porque la fuerza laboral es constante.', 'El EE se mueve a la izquierda.', 'Ninguna.'], 2,
    'Por debajo de U* el desempleo sube hacia U*. Con la fuerza laboral fija, más desempleados es menos empleados.');
  q('2s2017', 11, 8, 0, 'Los salarios nominales están fijos por contratos. El mercado está en equilibrio y hay una recesión:',
    ['Hay desempleo y cae el salario nominal.', 'Caen el empleo y el salario nominal.', 'Cae el empleo, hay desempleo y el salario nominal no cambia.', 'Cae el empleo, hay desempleo y el salario nominal baja a un nuevo equilibrio.', 'Las firmas pagan menos.'], 2,
    'Cae la demanda de trabajo; el salario nominal no puede bajar (contrato). Las firmas contratan menos y aparece desempleo.');
  q('2s2017', 12, 5, 0, 'Economía abierta con riesgo país y un gobierno que no se endeuda. Ante una suba del riesgo país, el ahorro:',
    ['Queda igual porque el gobierno no se endeuda.', 'Cae porque cae la inversión y el producto de mañana.', 'Cae porque las empresas invierten menos.', 'Aumenta porque cae la inversión y el producto de mañana es menor.', 'Aumenta porque la tasa es más alta.'], 3,
    'Las empresas pagan una tasa más alta: invierten menos y el producto de mañana es menor. Los hogares, más pobres en el futuro, ahorran más hoy.');
  q('2s2017', 13, 5, 0, 'Pequeña economía abierta: shock negativo a la tecnología del primer período.',
    ['Cae el empleo, el producto y el capital del primer período.', 'Sube r y cae el capital, empleo y producto del segundo período.', 'Baja r y sube la inversión.', 'Caen el empleo, el salario real y el ahorro del primer período.', '(a) y (b).'], 3,
    'K₁ está dado y r = rw no cambia: el período 2 no se mueve. Cae la PMgL₁: caen el salario y el empleo, cae Y₁ y, suavizando, el ahorro.');
  q('2s2017', 14, 6, 0, 'En Alfa la demanda de dinero es cuantitativa (v fija); en Beta sigue el modelo de Tobin. ¿Cuál es correcta?',
    ['Un aumento del ingreso sube más que proporcionalmente la demanda en Alfa y menos en Beta.', 'La elasticidad de la demanda de dinero a los precios es 1 en ambas.', 'La elasticidad a la tasa en Beta podría ser mayor a 1.', 'La elasticidad al ingreso en Alfa es negativa.', 'Ninguna.'], 1,
    'En las dos se demandan saldos reales: la demanda nominal es proporcional a P. En Alfa la elasticidad al ingreso es 1, no mayor.');
  q('2s2017', 15, 4, 0, 'Economía abierta con riesgo de default: los deudores pagan más que la tasa global. El gobierno hace un referéndum para financiar un gasto del primer período con impuestos o con bonos. ¿Se puede predecir?',
    ['Ganan los bonos: son una oportunidad de ahorro.', 'Ganan los impuestos: no vale la equivalencia ricardiana y prefieren financiar todo con impuestos.', 'Ganan los impuestos porque no hay default.', 'No, por equivalencia ricardiana.', 'No hay información suficiente.'], 1,
    'La deuda pública paga una tasa mayor que la de los hogares: cada peso de bonos le cuesta más al consumidor que el impuesto de hoy. Prefieren impuestos.');

  /* ======================= Final 2S 2016 · 16/12/2016 ======================= */
  q('2s2016', 1, 6, 0, 'Una ley sube los encajes legales del 5 % al 7 % y los encajes voluntarios disminuyen. Entonces:',
    ['El multiplicador sube.', 'El multiplicador cae.', 'Queda aproximadamente constante.', 'No hay información suficiente.', 'Ninguna.'], 3,
    'El multiplicador depende del encaje total q = legal + voluntario. Uno sube y el otro baja: sin magnitudes no se sabe.');
  q('2s2016', 2, 7, 0, T`Solow sin progreso técnico con gobierno que financia su gasto con impuestos de suma fija ($G_t = T_t$), $Y = AK^{\alpha}N^{1-\alpha}$. En estado estacionario:`,
    [T`$k = \left(\frac{sA}{\delta+n}\right)^{\frac{1}{1-\alpha}}$`, T`$s\left(Ak^{\alpha} - \frac{T_t}{N_t}\right) = k(\delta + n)$`, T`$k = \left[\frac{sA(1 - T_t/N_t)}{\delta+n}\right]^{\frac{1}{1-\alpha}}$`, T`$k = \left[\frac{sA}{\delta+n}\right]^{\frac{1}{1-\alpha}} - \frac{T_t}{N_t}$`, 'Ninguna.'], 1,
    'Los hogares ahorran una fracción s de su ingreso disponible y el gobierno no ahorra (G = T): la inversión per cápita es s(y − t). En EE iguala (n + δ)k.');
  q('2s2016', 3, 4, 0, 'El gobierno quiere fomentar el ahorro privado. Puede lograrlo:',
    ['Subiendo G₁ financiado con T₁.', 'Subiendo G₂ financiado con T₁.', 'Bajando los impuestos del primer período y subiéndolos en el segundo.', 'Subiendo los impuestos de ambos períodos igual.', 'Bajando los impuestos de ambos períodos igual.'], 2,
    'Con equivalencia ricardiana, si le bajan T₁ y le suben T₂ el consumo no cambia: ahorra todo el alivio para pagar el impuesto futuro. Sube el ahorro privado (y baja el público).');
  q('2s2016', 4, 6, 0, 'Ante una caída de la demanda de dinero, el BCRA quiere reducir la inflación. ¿Qué medida lo logra?',
    ['Reducir el encaje legal.', 'Vender bonos con operaciones de mercado abierto.', 'Subir la tasa que pagan los activos financieros.', 'Reducir el encaje voluntario.', 'Ninguna.'], 1,
    'Hay que achicar la oferta de dinero: vender bonos retira base. Bajar encajes la sube y una tasa más alta baja aún más la demanda de dinero.');
  q('2s2016', 5, 3, 0, 'Consumo hoy y mañana sin gobierno; no puede endeudarse más de M por encima de su ingreso del primer período. Es deudor y la restricción está activa:',
    ['Elige la tangencia con su restricción presupuestaria.', 'Consume su dotación.', 'Consume su dotación más 2M.', 'Consume en el primer período su dotación más M.', 'Falta información.'], 3,
    'Activa quiere decir que querría pedir más de lo que le dejan: pide el máximo, M. C₁ = Y₁ + M.');
  q('2s2016', 6, 7, 0, 'Solow: hay una mejora tecnológica permanente que además baja la depreciación. Partiendo del estado estacionario:',
    ['El capital y el producto per cápita de EE son menores.', 'Son mayores.', 'El capital es menor y el producto mayor.', 'El capital es mayor y el producto menor.', 'No se puede saber.'], 1,
    'k* = (sA/(n + δ))^(1/(1−α)): A sube y δ baja, los dos suben k*. Con más A y más k, sube y*.');
  q('2s2016', 7, 3, 0, 'Dos agentes con ln(C₁) + βᵢ ln(C₂), β_I < β_P ≤ 1, y los mismos ingresos (100 en ambos períodos). En esta economía:',
    ['El paciente es deudor y el impaciente acreedor.', 'El paciente es acreedor y el impaciente deudor.', 'Los dos son acreedores.', 'Los dos son deudores si la tasa activa es mayor que la pasiva.', 'Los dos son acreedores si la tasa activa es alta.'], 1,
    'Con el mismo ingreso, el más paciente quiere más consumo futuro: ahorra y presta al impaciente, que se endeuda.');
  q('2s2016', 8, 1, 0, 'Cantidades 2000: soja 5, carne 8, autos 5; 2001: soja 10, carne 8, autos 5. Precios 2000: 2, 5, 10; 2001: 3, 6, 15. Con base 2000, el IPC 2001 es:',
    ['100', '138', '153', '177', '110'], 1,
    'Canasta del 2000 valuada a precios 2001 sobre valuada a precios 2000: (5·3 + 8·6 + 5·15)/(5·2 + 8·5 + 5·10) = 138/100.');
  q('2s2016', 9, 5, 0, 'Argentina (chica, con déficit de CC) y EE. UU. (grande). EE. UU. lanza un masivo plan de obras públicas financiado con deuda. ¿Cuál es verdadera?',
    ['La tasa que enfrenta Argentina baja.', 'Sube y amplía el déficit de CC.', 'En Argentina sube el ahorro y baja la inversión.', 'En EE. UU. sube el ahorro público.', 'En EE. UU. sube el ahorro total.'], 2,
    'Más déficit en EE. UU. es menos ahorro mundial: sube rw. En Argentina sube el ahorro, baja la inversión y el déficit se achica.');
  q('2s2016', 10, 8, 0, 'Aumenta el seguro de desempleo. ¿Cuál es FALSA?',
    ['Sube el salario de reserva.', 'Baja la probabilidad de aceptar una oferta.', 'Sube la tasa natural de desempleo.', 'Baja la duración esperada del desempleo.', 'Es más probable rechazar una oferta.'], 3,
    'Con el seguro más alto se espera más tiempo: la duración del desempleo sube, no baja.');
  q('2s2016', 12, 4, 0, 'Una obra pública se financia con impuestos de una vez (ducha fría) o repartidos en dos períodos (gradual). Pleno empleo, salarios flexibles, la obra no cambia la productividad. ¿Cuál es FALSA?',
    ['Sin restricciones al crédito, da lo mismo.', 'Con restricciones activas para algunos, se prefiere la gradual.', 'Sin restricciones, el ahorro total baja igual con las dos y hay crowding out.', 'Sin restricciones, con la gradual el ahorro total no cambia y con la ducha fría baja.', 'Con restricciones, con la ducha fría el ahorro total baja menos que sin restricciones.'], 3,
    'Sin restricciones vale la equivalencia ricardiana: el calendario de impuestos no cambia el consumo ni el ahorro total. Las dos políticas tienen el mismo efecto.');
  q('2s2016', 14, 6, 0, 'Economía abierta chica, oferta de dinero fija, demanda a la Baumol, déficit de CC, pleno empleo y salarios flexibles. Sube el costo de retirar dinero:',
    ['Baja P, suben los salarios reales, sube el ahorro y baja el déficit.', 'Suben P y los salarios nominales.', 'Bajan P y los salarios nominales.', 'P no cambia.', 'Baja P, suben los salarios reales y no cambia nada más.'], 2,
    'Con b más alto se demanda más dinero: con M fija, P baja. El dinero es neutral: el salario real no cambia, así que el nominal baja con P.');
  q('2s2016', 15, 2, 0, 'Consumo–ocio. El gobierno sube el impuesto proporcional al ingreso:',
    ['El consumo cae, el ocio sube y el trabajo cae.', 'El consumo cae, el ocio cae y el trabajo sube.', 'El consumo cae; el ocio y el trabajo dependen de qué efecto domine.', 'Ocio y trabajo se mueven al revés, pero no se sabe qué pasa con el consumo.', 'Ninguna.'], 2,
    'Baja el salario neto. Consumo: los dos efectos lo bajan. Ocio: sustitución lo sube, ingreso lo baja: ambiguo.');

  /* ======================= Final Verano 2017 · 06/03/2017 ======================= */
  const tabla17 = 'Cantidades 2000/2001/2002: soja 5/10/15, carne 7/8/9, autos 5/5/5. Precios: soja 2/3/4, carne 5/6/7, autos 10/15/20.';
  q('v2017', 1, 1, 0, tabla17 + ' Con la canasta del 2000 como base, la inflación de 2001 a 2002 fue aproximadamente:',
    ['28 %', '21,9 %', '16,7 %', '26,7 %', 'Ninguna.'], 0,
    'Canasta 2000 (5, 7, 5): costo 2001 = 15 + 42 + 75 = 132; costo 2002 = 20 + 49 + 100 = 169. Inflación = 169/132 − 1 ≈ 28 %.');
  q('v2017', 2, 1, 0, tabla17 + ' El PBI nominal de 2001 es:',
    ['153', '110', '196', '223', 'Ninguna.'], 0,
    'Cantidades 2001 a precios 2001: 10·3 + 8·6 + 5·15 = 30 + 48 + 75 = 153.');
  q('v2017', 3, 1, 0, tabla17 + ' Con precios base 2000, el deflactor de 2001 es:',
    ['≈ 139', '≈ 72', '≈ 178', '≈ 56', 'Ninguna.'], 0,
    'PBI real 2001 = 10·2 + 8·5 + 5·10 = 110. Deflactor = 153/110 × 100 ≈ 139.');
  q('v2017', 4, 3, 0, 'No puede endeudarse más de M por encima de su ingreso del primer período. El individuo es acreedor:',
    ['Elige la tangencia entre su curva de indiferencia y su restricción.', 'Consume su dotación.', 'Consume su dotación más 2M.', 'Consume en el primer período su dotación más M.', 'Ninguna.'], 0,
    'Un acreedor ahorra: el límite al endeudamiento no le pega. Elige la tangencia como siempre.');
  q('v2017', 7, 6, 0, 'Economía cerrada de dos períodos con teoría cuantitativa. Se espera que un shock baje el PBI futuro. Si la autoridad monetaria no cambia su programa de emisión:',
    ['El nivel de precios futuro y la inflación son menores.', 'P futuro mayor e inflación menor.', 'El nivel de precios futuro y la inflación son mayores que sin el shock.', 'P se determina en el mercado de dinero y no cambia.', 'Ninguna.'], 2,
    'P₂ = M₂v/Y₂: con Y₂ menor y M₂ igual, P₂ es mayor, y como P₁ no cambia, la inflación también.');
  q('v2017', 8, 4, 0, 'País chico y riesgoso. Un candidato propone más gasto en educación financiado con deuda; el otro, con impuestos. Gana el de la deuda. Podemos afirmar:',
    ['Deberían estar indiferentes por equivalencia ricardiana.', 'La gente no es racional: con riesgo país la deuda es más cara.', 'La gente puede tener restricciones al crédito que hacen preferir la deuda.', 'No hay información suficiente.', 'Ninguna.'], 2,
    'Quien tiene restricciones al crédito quiere pagar menos impuestos hoy aunque le cueste más mañana: votar por la deuda puede ser racional.');
  q('v2017', 9, 6, 0, 'Un gobierno quiere estimar la inflación sin medir precios, con datos de producto real, dinero, tasas y cualquier otro parámetro. Usted afirma:',
    ['Es imposible sin medir precios.', 'La estimación depende del modelo de demanda de dinero que use.', 'Se puede medir con exactitud.', 'Alcanza con saber cuántos billetes se imprimieron.', 'Ninguna.'], 1,
    'Del equilibrio M = P·L(Y, R) se despeja P, pero la respuesta depende de la forma de L: cuantitativa, Tobin o Baumol-Tobin dan inflaciones distintas.');
  q('v2017', 11, 6, 0, 'Según Baumol-Tobin, la demanda real de dinero depende:',
    ['Positivamente de la tasa nominal y del producto.', 'Positivamente de la tasa y negativamente del producto.', 'Negativamente de la tasa y del costo de ir al banco.', 'Negativamente de la tasa nominal y positivamente del costo de ir al banco.', 'Negativamente de la tasa y del producto.'], 3,
    T`$M^d/P = \sqrt{bY/(2R)}$: baja con R, sube con b y con Y.`);
  q('v2017', 14, 3, 0, 'El individuo es deudor con una restricción al crédito activa. Sube su ingreso del segundo período:',
    ['Suben ambos consumos porque es más rico.', 'Sube sólo el consumo del primer período.', 'Sube el ahorro.', 'Sube sólo el consumo del segundo período.', '(c) y (d).'], 3,
    'Sigue sin poder pedir más prestado hoy: C₁ no cambia. Todo el ingreso extra se consume en el período 2.');

  /* ======================= Final Verano 2018 · 02/03/2018 ======================= */
  q('v2018', 1, 1, 0, 'En 2017 el PBI nominal aumentó 10 % y el nivel de precios cayó 4 %. Entonces:',
    ['El PBI real aumentó más de 10 %.', 'Aumentó menos de 10 %.', 'Quedó aproximadamente constante.', 'No se puede saber.', 'Ninguna.'], 0,
    'Real = 1,10/0,96 − 1 ≈ 14,6 %: más que el nominal, porque los precios bajaron.');
  q('v2018', 2, 2, 0, 'Consumo y ocio normales, ingreso laboral y beneficios. Descubre una «habitación del tiempo»: aumenta su dotación total de tiempo. Entonces:',
    ['Más ocio, menos trabajo y menos consumo.', 'Más consumo y más ocio porque domina el sustitución.', 'Más trabajo porque sube el precio del ocio.', 'Más horas trabajadas, más ocio y más consumo.', 'Más consumo, ocio indeterminado.'], 3,
    'Más tiempo no cambia el salario: sólo efecto ingreso. Suben el ocio y el consumo; el ocio sube menos que el tiempo extra, así que también sube el trabajo.');
  q('v2018', 3, 2, 0, 'Si sube el nivel de precios y el salario nominal queda constante:',
    ['La oferta laboral sube por el costo de vida.', 'Baja porque el salario real es menor.', 'Sube si el efecto ingreso es mayor que el sustitución.', 'Sube si el efecto sustitución es mayor que el ingreso.', 'Ninguna.'], 2,
    'El salario real baja: sustitución hace trabajar menos e ingreso hace trabajar más. Sube si domina el ingreso.');
  q('v2018', 4, 3, 0, 'Individuo con restricción al crédito activa y U = ln c₁ + β ln c₂. Aumenta su ingreso esperado (futuro):',
    ['La restricción se mueve y cambia el punto de dotación, pero el ahorro no cambia.', 'Se mueve la restricción pero no la dotación.', 'La restricción no se mueve; baja el ahorro.', 'La restricción no se mueve y el ahorro no cambia.', 'No cambia nada.'], 0,
    'Más Y₂ corre la recta y el punto de dotación, pero sigue sin poder pedir prestado: C₁ y el ahorro no cambian; sube C₂.');
  q('v2018', 5, 3, 0, 'Ahorro e inversión en economía cerrada. Es correcto:',
    ['Un aumento esperado de la PMgK₂ sube la tasa de interés.', 'Un aumento de la PMgL₁ sube el producto del primer período y, suavizando, sube el ahorro.', 'Un aumento esperado de la PMgK₂ contrae la curva de inversión.', 'Una caída de la oferta laboral del primer período expande la inversión.', '(a) y (b).'], 4,
    '(a): más PMgK₂ corre la inversión a la derecha y sube r. (b): más Y₁ transitorio se ahorra en parte: la curva de ahorro se corre a la derecha. Las dos son ciertas.');
  q('v2018', 6, 4, 0, 'El gobierno sube el gasto del primer período financiado sólo con T₁. Entonces:',
    ['En ambas economías sólo cae el ahorro.', 'En la abierta sólo cae el ahorro; en la cerrada además caen Y₂, K₂ y L₂.', 'En la abierta sube el ahorro.', 'En la abierta sólo cae el ahorro; en la cerrada además caen Y₂ y K₂ y L₂ no cambia.', 'En la abierta sólo cae el ahorro; en la cerrada además caen Y₂ y K₂, y no se puede saber qué pasa con L₂.'], 4,
    'En la cerrada cae S, sube r, cae I y con eso K₂ e Y₂. L₂: con menos K₂ cae la demanda de trabajo, pero los hogares más pobres quieren trabajar más. Los efectos se oponen: indeterminado.');
  q('v2018', 7, 5, 0, 'Economía abierta con riesgo país y CC deficitaria. Aumenta la probabilidad de default:',
    ['Sube el producto esperado, cae el ahorro y la CC es menos deficitaria.', 'Cae el producto esperado y sube el ahorro; si la CC sigue en déficit o pasa a superávit depende del tamaño del shock.', 'Cae el producto esperado, sube el ahorro y la CC pasa a superávit.', 'El producto esperado no cambia; sólo cae la inversión.', 'Ninguna.'], 1,
    'Sube la tasa de los deudores: cae la inversión y el producto futuro; más pobres, los hogares ahorran más. CC = S − I sube, pero el signo final depende del tamaño.');
  q('v2018', 8, 5, 0, 'Argentina (chica) tiene una tasa de autarquía menor que la de EE. UU. Sube la productividad del capital en EE. UU.:',
    ['La tasa mundial baja y la CC argentina es menos deficitaria.', 'La tasa sube y la CC es más deficitaria.', 'La tasa baja y la CC sigue deficitaria.', 'La tasa sube y la CC sigue deficitaria.', 'La tasa mundial sube y la CC argentina es más superavitaria.'], 4,
    'Si su tasa de autarquía es menor que rw, Argentina ahorra más de lo que invierte: tiene superávit. Más inversión en EE. UU. sube rw: Argentina ahorra más, invierte menos y el superávit crece.');
  q('v2018', 9, 6, 0, 'Sin encaje mínimo. El BC compra un bono por 5000 pesos a Juan; Juan deposita la mitad y guarda la otra mitad. Cada banco presta la mitad de lo depositado y cada persona deposita la mitad de lo que recibe. Si sigue infinitamente:',
    ['La oferta aumentó 5.000.', 'Aumentó 7.500.', 'Aumentó 10.000.', 'Aumentó 15.000.', 'Ninguna.'], 4,
    'cu = CU/DEP = 1 y q = 1/2: m = (1 + 1)/(1 + 0,5) = 4/3. ΔM = 5000 × 4/3 ≈ 6.667. No está entre las opciones.');
  q('v2018', 11, 6, 0, 'Demanda de dinero de Keynes–Tobin. Si los efectos vía tasa nominal son despreciables, para evitar cambios en el nivel de precios:',
    ['El dinero debe crecer igual que el producto.', 'El dinero debe crecer menos que el producto real.', 'No se pueden sacar consejos.', 'Debe crecer más que el producto.', 'Ninguna.'], 1,
    'En Tobin la elasticidad ingreso de la demanda es menor a 1: si Y crece g, la demanda crece menos (η·g). Para P constante, μ = η·g < g.');
  q('v2018', 12, 6, 0, 'Demanda de saldos reales f(Y, R), creciente en Y y decreciente en R. Ante un aumento esperado de la PMgK, el nivel de precios:',
    ['No cambia.', 'Cae porque sube la tasa y se demanda menos dinero.', 'Sube porque sube la tasa de interés y se demanda menos dinero.', 'Cae porque cae el ingreso.', 'Sube porque sube el ingreso.'], 2,
    'Más PMgK esperada sube la inversión y la tasa real (y la nominal). Con R más alta se demanda menos dinero: con M fija, P sube.');
  q('v2018', 13, 6, 0, 'La FED cambia dólares por otros activos. ¿Cuál es correcta?',
    ['Si vende bonos, aumenta la liquidez.', 'Si compra libras, baja la oferta monetaria.', 'Si compra oro, aumenta la oferta de dinero.', 'Si vende oro, suben los precios.', 'Todas.'], 2,
    'Cuando el BC compra cualquier activo paga con dinero nuevo: sube la base. Si vende, la retira.');

  /* ======================= Final 2S 2015 · 11/12/2015 ======================= */
  q('2s2015', 1, 1, 0, 'Una diferencia entre el IPC y el deflactor del PBI es que:',
    ['El IPC mide todos los precios y el deflactor los de un ciudadano promedio.', 'El IPC es Paasche y el deflactor Laspeyres.', 'El IPC usa cantidades fijas y el deflactor cantidades corrientes.', 'El IPC no tiene en cuenta importados y el deflactor sí.', 'Ninguna.'], 2,
    'IPC = Laspeyres (canasta fija); deflactor = Paasche (cantidades de cada año). Además el IPC incluye importados y el deflactor no.');
  q('2s2015', 2, 2, 0, 'Ingresos: salario más acciones que pagan B. Si cae el salario nominal, es seguro que:',
    ['Disminuye el consumo y el efecto sobre el ocio es indeterminado.', 'Baja el consumo por ingreso y sube el trabajo por sustitución.', 'El efecto total sobre el ocio es positivo.', 'Sube el consumo y el ocio.', 'El ocio sube por sustitución y el consumo es indeterminado.'], 0,
    'Baja el salario real. El consumo cae por los dos efectos. El ocio: sustitución lo sube (es más barato) e ingreso lo baja (es más pobre): ambiguo.');
  q('2s2015', 3, 3, 0, 'Ahorro e inversión en economía cerrada. Es correcto:',
    ['Un aumento de la PMgK esperada sube la tasa de interés.', 'Más PMgL₁ sube Y₁ y el ahorro.', 'Más PMgK esperada contrae la inversión.', '(b) y (c).', '(a) y (b).'], 4,
    'Más PMgK₂ mueve la inversión a la derecha y sube r; más Y₁ mueve el ahorro a la derecha. (a) y (b) son ciertas.');
  q('2s2015', 4, 4, 0, 'El consumidor quiere C₁ = C₂. El gobierno sube su gasto de forma permanente (en los dos períodos). Es seguro que:',
    ['Bajan los impuestos corrientes y suben los futuros.', 'Sube el ahorro total y el producto futuro.', 'Ahorro, inversión y producto futuro no cambian; baja el consumo en ambos períodos.', 'Bajan el ahorro, el producto futuro y el consumo.', 'Ninguna.'], 2,
    'Un gasto permanente baja la riqueza en el mismo monto por período: el consumo cae lo mismo que sube G en cada período. S = Y − C − G no cambia, así que no se mueven r, I ni Y₂.');
  q('2s2015', 5, 7, 0, 'Solow: A y B iguales, con y = k^(1/3), salvo s_A > s_B. ¿Cuál es FALSA?',
    ['En EE, A tiene más capital per cápita.', 'Si s_A = α, el consumo de A es máximo y el de B no.', 'Si s_B = α, el consumo de A no es máximo pero su producto per cápita es mayor.', 'Si s_B = α, el consumo de A no es máximo pero la inversión per cápita de B es mayor que la de A.', 'Si s_A = α, el consumo de A es máximo aunque su producto no sea el máximo.'], 3,
    'A tiene más k*, así que su inversión de EE, (n + δ)k*, es mayor que la de B, no menor.');
  q('2s2015', 7, 4, 0, 'País pequeño y abierto con tasa de autarquía mayor que rw. El gobierno rompe la autonomía del Banco Central y sube el riesgo país. Para un gasto dado:',
    ['Prefieren que se financie totalmente con impuestos.', 'Les da igual si son acreedores.', 'Prefieren que no cambie su cartera.', 'Les da igual por equivalencia ricardiana.', 'Ninguna.'], 0,
    'Con riesgo país el gobierno se endeuda más caro que los hogares: cada peso de deuda les cuesta más que pagar el impuesto hoy.');
  q('2s2015', 8, 5, 0, 'Argentina, chica, con tasa de autarquía r* > rw. Sube la productividad del capital esperada en EE. UU.:',
    ['La tasa mundial baja y la CC es menos deficitaria.', 'Sube y la CC es más deficitaria.', 'Baja y la CC sigue deficitaria.', 'La tasa mundial sube y la CC argentina es menos deficitaria.', 'Ninguna.'], 3,
    'r* > rw: Argentina invierte más de lo que ahorra (déficit). Sube rw: Argentina ahorra más e invierte menos, y el déficit se achica.');
  q('2s2015', 9, 8, 0, 'Si la duración promedio del desempleo aumenta, sabemos que:',
    ['Cae la tasa natural.', 'Es menor la probabilidad de recibir una oferta superior al salario de reserva.', 'Sube la tasa de creación.', 'No afecta la tasa de desempleo.', '(a) y (c).'], 1,
    'Duración esperada = 1/φ: si sube, cayó φ, la probabilidad de recibir una oferta aceptable.');
  q('2s2015', 10, 6, 0, 'El BC vende dólares (bajan sus reservas). ¿Cuál es correcta?',
    ['Si usa los pesos para comprar bonos, sube la base y baja la oferta.', 'Si compra bonos con esos pesos pero la gente saca su plata de los bancos, la base no cambia y baja la oferta monetaria.', 'Lo mismo, pero baja la base y sube la oferta.', 'Lo mismo, y no cambian ni la base ni la oferta.', 'Ninguna.'], 1,
    'Vender dólares retira base y comprar bonos la devuelve: la base queda igual. Si la gente pasa depósitos a efectivo, sube cu, baja m y baja M1.');
  q('2s2015', 11, 8, 0, 'Economía en EE con U = U*. Sube la tasa de destrucción σ (φ igual, fuerza laboral constante):',
    ['La nueva U* es mayor; en la transición se crean los mismos empleos y se destruyen más que en el nuevo EE.', 'U* menor; se crean menos y se destruyen más.', 'La nueva U* es mayor; en la transición se crean menos empleos y se destruyen más que en el nuevo EE.', 'U* menor; se crean los mismos y se destruyen menos.', 'U* mayor; se crean y destruyen los mismos.'], 2,
    'U* = σ/(σ + φ) sube. Durante la transición hay menos desempleados (U todavía baja): se crean menos empleos (φU) y, con más empleados, se destruyen más (σE) que en el nuevo EE.');
  q('2s2015', 12, 4, 0, 'Hay restricciones al crédito. El gobierno baja los impuestos corrientes y los que tenían la restricción la siguen teniendo activa:',
    ['Sube el consumo corriente y baja el futuro para todos.', 'El consumo corriente no cambia por equivalencia ricardiana.', 'El consumo corriente sube en lo mismo que bajaron los impuestos sólo para los restringidos; el consumo total del primer período sube.', 'Sube menos que la baja de impuestos para los restringidos.', 'Ninguna.'], 2,
    'Los restringidos gastan todo lo que reciben: su C₁ sube peso por peso. Los demás ahorran la baja (equivalencia ricardiana).');
  q('2s2015', 13, 6, 0, 'Baumol-Tobin: el costo de ir al banco sube 10 %. Provoca:',
    ['Una caída de la demanda de dinero de más del 10 %.', 'Una caída de menos del 10 %.', 'Un aumento de más del 10 %.', 'Un aumento de la demanda de dinero de menos del 10 %.', 'Una caída exacta del 10 %.'], 3,
    T`$M^d \propto \sqrt{b}$: la elasticidad es 1/2. Sube aproximadamente 5 % ($\sqrt{1{,}1} - 1 \approx 4{,}9\%$).`);
  q('2s2015', 14, 4, 0, 'A y B iguales salvo que en A hay restricciones al crédito activas para algunos. El gobierno baja los impuestos corrientes sin cambiar el gasto:',
    ['En ambas sube el ahorro privado, baja el público y el total no cambia.', 'En A sube el consumo y cae el ahorro privado; el total baja en A y no cambia en B.', 'En A sube el consumo corriente, el ahorro privado sube y el público baja: el total baja en A y no cambia en B.', 'En ambas baja el ahorro total y sube la tasa.', 'Ninguna.'], 2,
    'El ingreso disponible sube en ΔT. En A los restringidos lo consumen y los demás lo ahorran: el ahorro privado sube, pero menos que la caída del público. En B todo se ahorra (Ricardo).');
  q('2s2015', 15, 6, 0, 'Vale la teoría cuantitativa con velocidad constante y precios y salarios flexibles. Un economista sugiere subir la base para estimular la economía:',
    ['Sube el producto y los precios en la misma proporción.', 'El producto no cambia y los precios suben en la misma proporción que la oferta monetaria.', 'Baja la tasa y sube la inversión.', 'Los precios suben menos porque sube la producción.', 'Cae la producción.'], 1,
    'Con todo flexible el dinero es neutral: Y no cambia y P = Mv/Y sube en la misma proporción que M.');

  /* ======================= Final 2S 2014 · 19/12/2014 ======================= */
  q('2s2014', 1, 4, 0, 'Individuo con ln c₁ + β ln c₂ sin acceso al crédito. El gobierno, deudor, tiene gasto fijo y cobra impuestos en ambos períodos. Aumenta la probabilidad de default:',
    ['Caen c₁ y c₂.', 'Cae c₁ y sube c₂.', 'Sube c₁ y cae c₂.', 'c₁ no cambia y cae c₂.', 'Cae c₁ y c₂ indeterminado.'], 3,
    'El gobierno paga una tasa más alta por su deuda y cobra más impuestos en el período 2. Sin acceso al crédito el individuo consume su ingreso disponible de cada período: c₁ no cambia y c₂ cae.');
  q('2s2014', 2, 8, 0, 'Salarios nominales rígidos a la baja y shock adverso a la tecnología. ¿Cuál es correcta?',
    ['Subir el encaje mínimo ayuda a bajar el desempleo.', 'Bajar el encaje reduce las posibilidades de bajar el desempleo.', 'Más velocidad del dinero no ayuda a bajar el desempleo.', '(a), (b) y (c) son falsas.', '(a), (b) y (c) son verdaderas.'], 3,
    'Para bajar el desempleo hay que bajar W/P, o sea subir P. Bajar encajes y más velocidad suben P (ayudan); subir encajes baja P (empeora). Las tres afirmaciones dicen lo contrario.');
  q('2s2014', 3, 4, 0, 'Economía cerrada; el agente representativo es acreedor. El gobierno pasa a financiar todo el gasto del primer período con deuda en lugar de impuestos (gasto fijo):',
    ['Cae el consumo de ambos períodos y sube el ahorro privado.', 'El consumo no cambia y sube el ahorro privado.', 'Cae C₂, sube C₁ y baja el ahorro privado.', 'Sube el consumo y baja el ahorro privado.', 'El consumo no cambia y baja el ahorro privado.'], 1,
    'Equivalencia ricardiana: el consumo no cambia. Le bajaron los impuestos de hoy y ahorra todo eso para pagar los de mañana: sube el ahorro privado.');
  q('2s2014', 4, 8, 0, 'Búsqueda: el individuo se vuelve más paciente y a la vez un shock mueve la distribución de salarios a la derecha:',
    ['Sube el salario de reserva y sube la probabilidad de empleo.', 'Sube el salario de reserva y baja la probabilidad.', 'Los efectos se oponen: no se sabe qué pasa con la probabilidad de conseguir empleo.', 'Baja el salario de reserva y sube la probabilidad.', 'Baja el salario de reserva y baja la probabilidad.'], 2,
    'Más paciencia sube el valor de esperar y el salario de reserva (menos ofertas aceptables). Las ofertas mejores suben la chance de que una supere el salario de reserva. Van en sentidos opuestos.');
  q('2s2014', 5, 5, 1, 'Economía abierta de dos períodos con riesgo país y déficit de CC. Sube la tasa de interés mundial:',
    ['Sube el ahorro y la inversión; CC ambigua.', 'Sube el ahorro, no cambia la inversión y baja el déficit.', 'Baja el ahorro y la inversión; CC ambigua.', 'Baja el ahorro y sube la inversión; sube el déficit.', 'Ninguna de las opciones es correcta.'], 4,
    'Lo correcto es: sube el ahorro, baja la inversión y se reduce el déficit. Como ninguna opción lo dice, la respuesta es (e) (el PDF trae esa aclaración).');
  q('2s2014', 6, 6, 0, '¿Cuál es cierta?',
    ['La oferta monetaria la determina el BC y la base depende también de bancos y público.', 'La base la determina el BC; la oferta monetaria depende también del comportamiento de bancos y consumidores.', 'El BC no puede influir en la oferta de dinero.', 'El BC no puede influir en la demanda de dinero, pero sí en la oferta.', 'Ninguna.'], 1,
    'M1 = m · M0: el BC fija M0, pero m depende de cu (público) y de q (bancos).');
  q('2s2014', 7, 6, 0, 'Teoría cuantitativa con velocidad constante: hay inflación cuando:',
    ['El dinero crece.', 'El producto crece.', 'El dinero crece a una tasa positiva y mayor que la del producto.', 'Crece pero menos que el producto.', 'Ninguna.'], 2,
    'π ≈ μ − g: es positiva sólo si μ > g.');
  q('2s2014', 8, 7, 0, 'Trulala y Mahuejó son iguales en todo salvo que Trulala arranca con más capital. Según Solow:',
    ['En EE el producto per cápita de Trulala es mayor.', 'Es menor.', 'No hay información.', 'Como todo lo demás es igual, tendrán el mismo producto de largo plazo.', 'El capital crece indefinidamente.'], 3,
    'El estado estacionario depende de s, A, n, δ y α, no del capital inicial. Las dos convergen al mismo k* (convergencia condicional).');
  q('2s2014', 9, 5, 0, 'Economía abierta con rw menor que la tasa de autarquía. Disminuye la productividad marginal del capital del segundo período:',
    ['La CC, que era positiva, se vuelve positiva.', 'La CC no cambia porque rw no cambia.', 'La CC, que era positiva, cambia pero sigue positiva.', 'La CC, que era negativa, se hace más negativa.', 'La CC, que era negativa, se achica (menos negativa o positiva).'], 4,
    'rw < tasa de autarquía: déficit de CC. Menos PMgK₂: cae la inversión y la CC = S − I sube.');
  q('2s2014', 10, 8, 0, 'La tasa de desempleo mide:',
    ['La gente que no trabaja.', 'La gente que busca trabajo.', 'La gente que busca y no encuentra.', 'El porcentaje de los que buscan trabajo (fuerza laboral) que no encuentran.', 'El porcentaje de la población que no trabaja.'], 3,
    'U = desempleados / fuerza laboral. Es un porcentaje y sólo cuenta a quienes participan.');
  q('2s2014', 11, 4, 0, 'Economías A (con restricciones al crédito para algunos) y B (sin), cerradas. El gobierno baja los impuestos del primer período sin cambiar el gasto:',
    ['En ambas el ahorro total no cambia por equivalencia ricardiana.', 'En ambas sube el ahorro privado y baja el público; depende.', 'El ahorro total de A no cambia y baja el de B.', 'El ahorro total de B no cambia y baja el de A.', 'Ninguna.'], 3,
    'En B vale Ricardo: el ahorro privado sube lo mismo que cae el público. En A los restringidos consumen la baja: el ahorro total cae.');
  q('2s2014', 12, 5, 0, 'Economía pequeña y abierta sin riesgo país. Baja el producto futuro esperado de EE. UU.:',
    ['Sube el producto futuro esperado de la economía pequeña.', 'Baja el producto futuro de la economía pequeña.', 'Sube el producto actual de la economía pequeña.', 'Sube el superávit de CC.', 'Ninguna.'], 0,
    'Con menos ingreso futuro, en EE. UU. se ahorra más hoy: baja rw. En la economía chica sube la inversión y con eso K₂ e Y₂.');
  q('2s2014', 13, 1, 0, 'Juan compra dos berenjenas por 20 pesos y le vende una a su vecina por 12 (ella la pagaría 15 en su verdulería). El aporte al PBI de esa venta es:',
    ['2 pesos de valor agregado.', '5 pesos.', '0, porque es fuera del mercado formal.', '0, porque es una mera transferencia: no se produjo ningún bien o servicio nuevo.', '(c) y (d).'], 3,
    'El PBI mide producción nueva. La berenjena ya se contó cuando se vendió a Juan; revenderla entre hogares es un traspaso, no producción.');
  q('2s2014', 14, 7, 0, 'China creció muy rápido; muchos lo atribuyen a su alta tasa de ahorro. Podríamos afirmar:',
    ['Podrían tener más bienestar de largo plazo ahorrando menos.', 'Su alto ahorro pudo contribuir a tasas internacionales bajas.', 'Otro factor es su bajo capital inicial y la gran disponibilidad de mano de obra.', 'Todas son correctas.', '(a) y (c), pero no (b).'], 3,
    '(a) si ahorran por encima de la regla de oro; (b) más ahorro mundial baja rw; (c) con poco k inicial la transición es rápida. Las tres pueden ser ciertas.');
  q('2s2014', 15, 2, 0, 'Sólo tiene ingresos laborales. El gobierno prohíbe trabajar más de 8 horas por día. Entonces:',
    ['Podría no verse afectado si trabajaba menos de 8 horas.', 'Como el ocio es normal, su bienestar mejora.', 'La oferta tiene pendiente positiva, es vertical para algunos salarios altos y para salarios aún más altos tiene pendiente negativa.', 'La restricción presupuestaria no cambia.', '(a) y (c).'], 4,
    'Si quería trabajar menos de 8 horas, no le cambia nada (a). La oferta crece hasta tocar las 8 horas, queda vertical ahí, y cuando por el efecto ingreso quiere trabajar menos de 8 vuelve a bajar (c).');

  /* ======================= Ejercicios a desarrollar (formato del final de julio 2025) ======================= */
  const D = [
    {
      id: 'dev25-2', src: 'Final 1S 2025 · Ejercicio 2 (25 puntos)', u: 5, t: 'Economía abierta con gobierno',
      consigna: T`<p>Economía pequeña y abierta de dos períodos con $Y_t = A_tK_t^{\alpha}L_t^{1-\alpha}$. Las preferencias cumplen $C_2 = (1+r_w)C_1$. El gobierno gasta $G_1 = G_2 = 3$ con deuda B e impuestos de suma fija $T_1$ y $T_2$. Datos: $\delta = 1$, $\alpha = 0{,}5$, $A_1 = 8$, $A_2 = 6$, $K_1 = 4$, $L_1 = L_2 = 1$.</p><ol type="a"><li>(6 p) Ahorro privado del primer período en función de $r_w$.</li><li>(6 p) Inversión en función de $r_w$.</li><li>(6 p) Con $T_1 = 0$, $T_2 = 5$ y $r_w = 0{,}5$, ¿se puede saber si la economía exporta más de lo que importa?</li><li>(7 p) ¿Cómo cambia el equilibrio si el gobierno paga una prima de riesgo por su deuda? Analizalo como shock y graficá.</li></ol>`,
      pasos: [
        { t: 'Producto de hoy e inversión (b)', b: T`<p>$Y_1 = 8\cdot\sqrt{4}\cdot 1 = 16$.</p><p>La firma elige $K_2$ con $PMgK_2 = r + \delta = 1 + r_w$: $0{,}5\cdot 6\cdot K_2^{-0{,}5} = 1 + r_w \Rightarrow \sqrt{K_2} = \frac{3}{1+r_w}$.</p><p>Con $\delta = 1$ todo el capital se gasta: $I = K_2 = \frac{9}{(1+r_w)^2}$, e $Y_2 = 6\sqrt{K_2} = \frac{18}{1+r_w}$.</p>` },
        { t: 'Consumo y ahorro privado (a)', b: T`<p>Restricción del hogar: $C_1 + \frac{C_2}{1+r_w} = Y_1 - T_1 + \frac{Y_2 - T_2}{1+r_w}$. Con $C_2 = (1+r_w)C_1$: $C_1 = \frac12\left[Y_1 - T_1 + \frac{Y_2 - T_2}{1+r_w}\right]$.</p><p>$S^P = Y_1 - T_1 - C_1 = \frac{16 - T_1}{2} - \frac{9}{(1+r_w)^2} + \frac{T_2}{2(1+r_w)}$.</p>` },
        { t: 'Cuenta corriente (c)', b: T`<p>Con $r_w = 0{,}5$: $S^P = 8 - 4 + 1{,}67 = 5{,}67$; $S^G = T_1 - G_1 = -3$; $I = 9/2{,}25 = 4$.</p><p>$CC = S^P + S^G - I = 5{,}67 - 3 - 4 = -1{,}33 < 0$.</p><p><b>Sí se puede saber: importa más de lo que exporta.</b> En el primer período no hay deuda externa previa, así que la CC es la balanza comercial.</p><p>Ojo: con estos datos el gobierno no cierra su presupuesto a la tasa $r_w$ (necesitaría $T_2 = 3 + 1{,}5\cdot 3 = 7{,}5$). Se usan los datos tal como los da la consigna.</p>` },
        { t: 'Prima de riesgo (d)', b: T`<p>El gobierno se endeuda a $r_p > r_w$: con $B = G_1 - T_1 > 0$ tiene que cobrar $T_2 = G_2 + (1+r_p)B$, más que antes.</p><p>Los hogares descuentan a $r_w$: su riqueza cae en $B\frac{r_p - r_w}{1+r_w}$. Consumen menos hoy: <b>$S^P$ sube</b> y la curva de ahorro se corre a la derecha.</p><p>La inversión no cambia (las firmas siguen con $r_w$). Gráfico: $r_w$ horizontal, S a la derecha, I quieta, la brecha S − I crece: <b>la CC mejora</b> (baja el déficit). Además los hogares están peor: preferirían que el gasto se financie con impuestos.</p>` },
      ],
    },
    {
      id: 'dev25-3', src: 'Final 1S 2025 · Ejercicio 3 (25 puntos)', u: 6, t: 'Mercado de dinero',
      consigna: T`<p>Base monetaria = 400. Los consumidores tienen 1/5 de su dinero como circulante y los bancos guardan el 25 % de los depósitos como reservas. Vale la teoría cuantitativa con $Y = 1000$ y $v = 1{,}25$. Multiplicador: $m = \frac{1}{1 - (1-q)(1-c)}$ o $m = \frac{1 + cu}{q + cu}$.</p><ol><li>(7 p) Oferta de dinero y nivel de precios; graficá el equilibrio.</li><li>(6 p) Efecto sobre P de un aumento de la fracción de dinero que se tiene como circulante.</li><li>(6 p) Si Y crece 4 % por período y el objetivo de inflación es 2 %, ¿a qué tasa debe crecer la base?</li><li>(6 p) ¿Cambia la respuesta si la demanda de dinero viene de Baumol-Tobin?</li></ol>`,
      pasos: [
        { t: 'Oferta y precios (1)', b: T`<p>$c = 0{,}2$, $q = 0{,}25$: $m = \frac{1}{1 - 0{,}75\cdot 0{,}8} = \frac{1}{0{,}4} = 2{,}5$ (con cu = 0,2/0,8 = 0,25: $\frac{1{,}25}{0{,}5} = 2{,}5$, igual).</p><p>$M = 2{,}5\cdot 400 = 1000$. Equilibrio $M = PY/v$: $P = \frac{Mv}{Y} = \frac{1000\cdot 1{,}25}{1000} = 1{,}25$.</p><p>Gráfico: en el eje vertical 1/P (o P), oferta vertical en M = 1000 y demanda PY/v.</p>` },
        { t: 'Más circulante (2)', b: T`<p>Si c sube, cada peso pasa menos veces por los bancos: <b>m baja</b>, M = m·400 baja y la oferta vertical se corre a la izquierda.</p><p>Con la demanda igual, <b>P baja</b>.</p>` },
        { t: 'Objetivo de inflación (3)', b: T`<p>Con v constante: $\mu = \pi + g$ (en tasas). $\mu = 2\% + 4\% = 6\%$; exacto, $1{,}02\cdot 1{,}04 - 1 = 6{,}08\%$.</p><p>Si m no cambia, <b>la base debe crecer 6 %</b>.</p>` },
        { t: 'Con Baumol-Tobin (4)', b: T`<p>$\frac{M^d}{P} = \sqrt{\frac{bY}{2R}}$: la elasticidad ingreso es <b>1/2</b>. Si Y crece 4 %, la demanda real crece ≈ 2 %.</p><p>$\mu \approx \pi + \frac12 g = 2\% + 2\% = 4\%$. <b>Hace falta emitir menos</b> (≈ 4 %), porque la demanda de dinero crece menos que el producto (economías de escala en el manejo del efectivo).</p>` },
      ],
    },
    {
      id: 'dev25-4', src: 'Final 1S 2025 · Ejercicio 4 (25 puntos)', u: 7, t: 'Modelo de Solow',
      consigna: T`<p>Economía cerrada sin gobierno: $Y = C + I$, $Y = AK^{\alpha}N^{1-\alpha}$, $C = (1-s)Y$, $N_{t+1} = (1+n)N_t$, $K_{t+1} = (1-\delta)K_t + I_t$.</p><ol><li>(7 p) Reescribí el modelo per cápita.</li><li>(7 p) Estado estacionario y su gráfico.</li><li>(6 p) Con $A = 1$, $\alpha = 0{,}5$, $s = 0{,}21$, $\delta = 0{,}05$, $n = 0{,}02$: calculá $k^{ss}$, $y^{ss}$, $i^{ss}$ y $c^{ss}$.</li><li>(5 p) Desde el EE, los individuos duplican su tasa de ahorro. Graficá cómo evolucionan las variables per cápita y explicá.</li></ol>`,
      pasos: [
        { t: 'Per cápita (1)', b: T`<p>Dividiendo por $N_t$: $y_t = Ak_t^{\alpha}$, $c_t = (1-s)y_t$, $i_t = sy_t$.</p><p>Capital: $\frac{K_{t+1}}{N_{t+1}}\cdot\frac{N_{t+1}}{N_t} = (1-\delta)k_t + i_t \Rightarrow (1+n)k_{t+1} = (1-\delta)k_t + sAk_t^{\alpha}$.</p>` },
        { t: 'Estado estacionario (2)', b: T`<p>Con $k_{t+1} = k_t = k^*$: $sA(k^*)^{\alpha} = (n+\delta)k^*$, así que $k^* = \left(\frac{sA}{n+\delta}\right)^{\frac{1}{1-\alpha}}$.</p><p>Gráfico: la curva $sAk^{\alpha}$ (inversión) corta a la recta $(n+\delta)k$ en $k^*$. A la izquierda k sube; a la derecha baja.</p>` },
        { t: 'Números (3)', b: T`<p>$\frac{sA}{n+\delta} = \frac{0{,}21}{0{,}07} = 3$, así que $k^* = 3^2 = 9$.</p><p>$y^* = \sqrt9 = 3$, $i^* = 0{,}21\cdot 3 = 0{,}63$ (verificá: $(n+\delta)k^* = 0{,}07\cdot 9 = 0{,}63$), $c^* = 3 - 0{,}63 = 2{,}37$.</p>` },
        { t: 'Se duplica el ahorro (4)', b: T`<p>Nuevo s = 0,42: $k^{**} = (0{,}42/0{,}07)^2 = 36$, $y^{**} = 6$, $i^{**} = 2{,}52$, $c^{**} = 3{,}48$.</p><p><b>En el impacto</b> k e y no cambian (el capital se acumula de a poco): $i$ salta de 0,63 a 1,26 y $c$ cae de 2,37 a 1,74.</p><p><b>Después</b>, como $sAk^{\alpha} > (n+\delta)k$, k crece y con él y, i y c, hasta el nuevo EE.</p><p>Como 0,42 < α = 0,5 (regla de oro), el consumo de largo plazo termina más alto que antes (3,48 > 2,37). Gráfico en el tiempo: k e y suben suave; c cae de golpe y luego sube por encima del nivel inicial; i salta y sigue subiendo.</p>` },
      ],
    },
    {
      id: 'dev25-1', src: 'Final 1S 2025 · Ejercicio 1 (25 puntos)', u: 0, t: 'Verdadero, falso o incierto (5 afirmaciones)',
      consigna: T`<p>Indicá si cada afirmación es Verdadera, Falsa o Incierta y justificá en no más de 5 líneas (podés usar gráficos). Las cinco están en «Practicar por tema» y en los simulacros (son las preguntas del «Final 1S 2025»).</p><p><b>Cómo se corrige:</b> la palabra sola vale poco; los puntos están en la justificación. Estructura que funciona:</p><ol><li>Respuesta: V, F o I.</li><li>El mecanismo en una frase («una transferencia no cambia el precio del ocio: sólo hay efecto ingreso»).</li><li>La conclusión con la dirección de cada variable.</li><li>Si es Incierta: en qué caso es V y en qué caso es F.</li></ol>`,
      pasos: [
        { t: 'Ejemplo de respuesta completa (afirmación 3)', b: T`<p><b>Incierta.</b> Bajar el encaje sube el multiplicador y la oferta de dinero; por teoría cuantitativa sube P. Si el salario mínimo es <b>nominal</b>, el mínimo real W/P cae, las firmas contratan más y el desempleo baja: sería verdadera. Si el mínimo está fijado en <b>términos reales</b>, el dinero es neutral: el desempleo no cambia y sería falsa.</p>` },
      ],
    },
  ];

  const EXAMS = [
    { id: '2s2023', t: 'Diciembre 2023', fecha: '12/12/2023', clave: 'Con resolución oficial', n: 15 },
    { id: '1s2023', t: 'Julio 2023', fecha: '10/07/2023', clave: 'Resuelto con la teoría', n: 15 },
    { id: '2s2022', t: 'Diciembre 2022', fecha: '16/12/2022', clave: 'Clave marcada en el PDF', n: 15 },
    { id: '2s2019', t: 'Diciembre 2019', fecha: '20/12/2019', clave: 'Clave marcada en el PDF', n: 15 },
    { id: '2s2018', t: 'Diciembre 2018', fecha: '11/12/2018', clave: 'Resuelto con la teoría', n: 15 },
    { id: '2s2017', t: 'Diciembre 2017', fecha: '12/12/2017', clave: 'Resuelto con la teoría', n: 15 },
    { id: '2s2016', t: 'Diciembre 2016', fecha: '16/12/2016', clave: 'Resuelto con la teoría', n: 15 },
    { id: '2s2015', t: 'Diciembre 2015', fecha: '11/12/2015', clave: 'Resuelto con la teoría', n: 15 },
    { id: '2s2014', t: 'Diciembre 2014', fecha: '19/12/2014', clave: 'Resuelto con la teoría', n: 15 },
    { id: 'v2018', t: 'Verano 2018', fecha: '02/03/2018', clave: 'Resuelto con la teoría', n: 13 },
    { id: 'v2017', t: 'Verano 2017', fecha: '06/03/2017', clave: 'Resuelto con la teoría', n: 15 },
    { id: '1s2025', t: 'Julio 2025 (ejercicio 1)', fecha: '11/07/2025', clave: 'Resuelto con la teoría', n: 5, dev: true },
  ];
  EXAMS.forEach((e) => { e.qs = Q.filter((x) => x.ex === e.id); });

  App.FINALES = { Q, D, EXAMS };
})();
