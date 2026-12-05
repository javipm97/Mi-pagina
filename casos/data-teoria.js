window.DATA=window.DATA||{};
/* Teoría de Casos, organizada por el temario de 10 bloques.
   DATA.teoria = [{g: grupo, intro, e: [[título, html], ...]}]. La misma fuente genera el PDF imprimible. */
DATA.teoria=[
{g:"0. El temario",intro:"Lo que te van a examinar. Si pilotas estos 10 bloques, estás listo.",e:[
["Los 10 bloques y cuándo están aprobados",`<p>Una entrevista de casos no examina conocimientos sueltos: examina si piensas y hablas como un consultor en 35-40 minutos. Todo lo que puntúa cabe en estos 10 bloques.</p>
<table><tr><th>#</th><th>Bloque</th><th>Aprobado cuando…</th></tr>
<tr><td>1</td><td>Flujo de un caso</td><td>Sigues los pasos sin pensar y sin perder tiempo.</td></tr>
<tr><td>2</td><td>Estructuras por tipo de caso</td><td>Árbol a medida en menos de 2 min, sin solapes, con hipótesis.</td></tr>
<tr><td>3</td><td>Análisis</td><td>Llegas a la causa pidiendo los datos justos, sin que te guíen.</td></tr>
<tr><td>4</td><td>Finanzas y conceptos de negocio</td><td>Defines y usas cada término del glosario sin dudar.</td></tr>
<tr><td>5</td><td>Cálculo mental</td><td>Cero errores dentro de un caso, verbalizando.</td></tr>
<tr><td>6</td><td>Gráficos y tablas</td><td>El «so what» en 30 segundos.</td></tr>
<tr><td>7</td><td>Brainstorming</td><td>3-4 grupos limpios en 1 minuto.</td></tr>
<tr><td>8</td><td>Síntesis y recomendación</td><td>60 s: decisión, número frente al objetivo, riesgo, siguientes pasos.</td></tr>
<tr><td>9</td><td>Fit (y PEI de McKinsey)</td><td>6-8 historias con números que aguantan 3 repreguntas.</td></tr>
<tr><td>10</td><td>Tests online</td><td>Has hecho al menos un simulacro de cada test que te toque.</td></tr></table>
<p>Cada grupo de este documento corresponde a uno o varios bloques. La teoría te dice el qué; los casos y los drills son el examen práctico.</p>`],
["Qué puntúa el entrevistador",`<p>En casi todas las firmas la hoja de evaluación tiene las mismas cuatro casillas:</p>
<ol><li><b>Estructura</b>: ¿ordena el problema de forma lógica, completa y propia del caso?</li>
<li><b>Análisis y números</b>: ¿pide los datos correctos, calcula bien y saca conclusiones?</li>
<li><b>Criterio de negocio</b>: ¿sus ideas tienen sentido práctico? ¿sabe qué importa y qué no?</li>
<li><b>Comunicación</b>: ¿habla de arriba abajo, claro, con seguridad, y lleva el hilo?</li></ol>
<p>Para un experienced hire se añade una quinta implícita: <b>¿lo pondría delante de un cliente mañana?</b> Ahí cuenta cómo hablas tanto como lo que dices.</p>`]
]},

{g:"1. El caso de principio a fin",intro:"Bloques 1, 3 y 8: el método que se repite en todos los casos.",e:[
["Cómo es un caso, paso a paso",`<p>Un caso dura 30-40 minutos. Siempre el mismo orden:</p>
<table><tr><th>Paso</th><th>Tiempo</th><th>Qué haces</th></tr>
<tr><td>1. Escuchar y anotar</td><td>1-2 min</td><td>Cliente, problema, objetivo, cifras. Todo con unidad.</td></tr>
<tr><td>2. Reformular</td><td>30 s</td><td>«Para asegurarme: [cliente] quiere [decisión/objetivo con número] porque [contexto]. ¿Es así?»</td></tr>
<tr><td>3. Aclarar</td><td>1-2 min</td><td>2-3 preguntas: objetivo y plazo, qué ha cambiado, alguna definición.</td></tr>
<tr><td>4. Estructurar</td><td>1-2 min</td><td>«¿Me das un minuto para ordenar mis ideas?» Árbol en papel.</td></tr>
<tr><td>5. Presentar</td><td>1-2 min</td><td>Ramas en orden, 2-3 puntos por rama, hipótesis y por dónde empiezas.</td></tr>
<tr><td>6. Analizar</td><td>20-25 min</td><td>Pides datos, calculas, interpretas, decides la siguiente rama.</td></tr>
<tr><td>7. Recomendar</td><td>1 min</td><td>Decisión primero, razones con números, riesgo y siguientes pasos.</td></tr></table>
<div class="ex">Regla de tiempo: a los 30 minutos, recomendación sí o sí, aunque falten ramas. Una recomendación con lo que tienes vale más que un análisis perfecto sin conclusión.</div>`],
["Dos formatos: lo llevas tú o te lo llevan",`<p><b>Lo llevas tú</b> (BCG y Bain, normalmente): decides qué rama mirar y pides los datos. Hay que llevar el hilo y decir en cada paso adónde vas: «Ya sabemos que el problema está en costes; ahora quiero ver qué partida ha subido».</p>
<p><b>Dirigido por el entrevistador</b> (McKinsey): te hace 3-5 preguntas en orden (estructura, gráfico, cálculo, brainstorming, recomendación). Cada pregunta es un mini caso: estructura tu respuesta, contesta y cierra con el «so what».</p>
<p>En Madrid se mezclan preguntas personales con el caso, se hace bastante cálculo mental y alguna ronda puede ser en inglés.</p>`],
["Preguntas de aclaración",`<p>Dos o tres, nunca diez. Que cada pregunta cambie algo de tu estructura.</p>
<ul><li><b>Objetivo</b>: «¿Hay una cifra y un plazo? ¿Qué consideraría el cliente un éxito?»</li>
<li><b>Qué ha cambiado</b>: «¿Desde cuándo pasa? ¿Le pasa también a la competencia?»</li>
<li><b>Perímetro</b>: «¿Hablamos de todo el negocio o de una línea? ¿Solo España?»</li>
<li><b>Definiciones</b>: si hay un término que no conoces del sector, pregúntalo. Es mejor que suponer.</li></ul>
<div class="ex">Mal: «¿Cuántos empleados tiene?» (no cambia nada). Bien: «¿El problema afecta a todas las clínicas o solo a algunas?» (decide si segmentas).</div>`],
["El objetivo: para qué sirve",`<p>Si el enunciado no lo dice, pregúntalo. Si lo dice, confírmalo en voz alta con el número.</p>
<p>Se usa dos veces: al principio, para decidir qué ramas importan, y al final, como criterio de la recomendación.</p>
<div class="ex">«El objetivo era que Portugal fuera el 10% de las ventas en 5 años. Con 33 tiendas llegamos, así que sí.» Sin el objetivo, la recomendación es una opinión.</div>
<p>Si el cliente no tiene un criterio claro, propón uno: «Asumo que pedirían recuperar la inversión en menos de 5 años; ¿es razonable?».</p>`],
["Abrir una estructura (MECE)",`<p><b>MECE</b>: las ramas no se solapan (mutually exclusive) y entre todas cubren el problema (collectively exhaustive).</p>
<ol><li>3 o 4 ramas. Menos es pobre; más es una lista de la compra.</li>
<li>A medida: con el nombre del cliente y su negocio. «Ingresos por visitas × ticket medio por clínica», no «ingresos».</li>
<li>2-3 puntos concretos por rama: lo que pedirías mirar.</li>
<li>Comprueba antes de presentarla: «¿Qué pasa antes y después de esto?» y «¿cada rama podría causar lo que nos cuentan?».</li></ol>
<p>Tres formas de que salga MECE sin esfuerzo:</p>
<ul><li><b>Fórmula</b>: beneficio = ingresos − costes; ingresos = precio × volumen.</li>
<li><b>Opuestos</b>: interno / externo; orgánico / inorgánico; clientes actuales / nuevos.</li>
<li><b>Proceso</b>: antes, durante, después (útil en operaciones, malo para buscar causas).</li></ul>`],
["Hipótesis",`<p>Cierra siempre la estructura con una sola hipótesis: <i>«Mi hipótesis es [causa concreta] porque [dato del enunciado o lógica]. Lo comprobaría mirando [dato]. Empezaría por ahí.»</i></p>
<div class="ex">Vaga: «Creo que el problema está en los costes». Buena: «Creo que han perdido pacientes en las clínicas antiguas, porque los ingresos crecen menos que el número de clínicas. Lo comprobaría con ingresos por clínica antigua frente al año pasado».</div>
<p>Si el dato tumba la hipótesis, dilo y pasa a la siguiente: eso puntúa, no resta.</p>`],
["Pedir datos y analizar",`<ul><li><b>Pide el dato que separa causas</b>: antes de proponer soluciones, confirma cuál de las posibles explicaciones es la buena.</li>
<li><b>Normaliza antes de comparar</b>: por tienda, por cliente, por unidad. Un coste total que sube puede ser solo que hay más tiendas.</li>
<li><b>Separa lo antiguo de lo nuevo</b> (like-for-like) cuando haya aperturas o cierres.</li>
<li><b>Segmenta</b>: por producto, cliente, canal, región. El problema casi nunca está en todo por igual.</li>
<li><b>Compara</b>: con el año anterior, con la competencia, con el resto de segmentos.</li>
<li>Tras cada dato: <b>«Esto significa que… así que ahora miraría…»</b>. Nunca dejes un número sin interpretar.</li></ul>`],
["Tomar notas",`<p>Las notas son tu herramienta para la recomendación final. Si no encuentras los números en 10 segundos, has tomado mal las notas.</p>
<ol><li>Arriba: cliente, objetivo con número y plazo.</li>
<li>El folio dividido en bloques numerados según las ramas del árbol.</li>
<li>Cada dato en su rama, con unidad, año y variación (Δ) con signo.</li>
<li>Haz un círculo alrededor de los 3-4 números que explican el problema.</li>
<li>Una columna a la derecha para la recomendación: la vas llenando durante el caso.</li></ol>
<div class="ex">Antes de usar un dato, dilo con su nombre y su año: «8.000 clientes en el año 3, ya maduros». Así evitas aplicarle crecimiento dos veces.</div>`],
["Leer una tabla o un gráfico",`<ol><li>Lee el título, los ejes y las unidades en voz alta (10 s).</li>
<li>Repite la pregunta del cliente.</li>
<li>Mira los totales y lo que más cambia.</li>
<li>Calcula lo justo: variaciones, márgenes, cuotas.</li>
<li>Di el <b>so what</b>: qué significa para el cliente y qué mirarías después.</li></ol>
<div class="ex">«Las ventas caen solo en el canal tienda (−12%) mientras online sube (+20%). El problema no es la demanda, es el canal. Miraría si nuestra cuota online crece tanto como la del mercado.»</div>
<p>Busca también lo raro: un dato que no encaja, una escala que engaña, una categoría «otros» enorme.</p>`],
["Brainstorming",`<p>Cuando te pidan ideas («¿qué podría hacer el cliente para…?»), no las sueltes en lista. Primero da el criterio de agrupación y luego las ideas:</p>
<div class="ex">«Lo veo en tres grupos: medidas sobre los clientes actuales, sobre clientes nuevos y sobre el producto. En clientes actuales…»</div>
<ul><li>3-4 grupos MECE, 2-3 ideas por grupo.</li>
<li>Termina priorizando: «La que haría primero es X, porque es rápida y barata».</li>
<li>Agrupaciones que casi siempre sirven: interno / externo, corto / largo plazo, ingresos / costes, cliente / producto / canal, personas / procesos / tecnología.</li></ul>`],
["La recomendación en 60 segundos",`<p>De arriba abajo: la decisión va primero. Plantilla:</p>
<ol><li><b>Decisión</b>: «Recomiendo [qué hacer], [dónde] y [qué NO hacer].»</li>
<li><b>Razones con números</b>: dos o tres, las del círculo en tus notas.</li>
<li><b>Frente al objetivo</b>: «Esto da X frente al objetivo de Y.»</li>
<li><b>Riesgo y mitigación</b>: uno concreto de este caso, con cómo se reduce.</li>
<li><b>Siguientes pasos</b>: dos, concretos.</li></ol>
<div class="ex">«Recomiendo comprar CocinaSur y abrir 4 ciudades nuevas, 2 el año que viene y 2 al siguiente. Con el crecimiento base llegamos a 139 M€; CocinaSur suma 29 y las ciudades 38, en total unos 206 frente al objetivo de 200. El riesgo es ejecutar una integración y 4 aperturas a la vez; por eso escalonamos. Siguientes pasos: due diligence y precio de CocinaSur, y payback por ciudad.»</div>
<p>Errores que tumban: empezar por el resumen del caso, no decidir («podría… o también…»), no usar el objetivo, no dar riesgo, recomendar algo que los datos no apoyan.</p>`],
["Comunicación: frases que funcionan",`<ul><li>Para ganar tiempo: «Déjame un momento para ordenar esto.»</li>
<li>Para guiar: «Tengo tres cosas que mirar; empiezo por la segunda porque…»</li>
<li>Para cerrar un dato: «Esto significa que… Así que el siguiente paso es…»</li>
<li>Al calcular: di la operación antes del resultado: «120 entre 60 clínicas, 2 M€ por clínica.»</li>
<li>Si te equivocas: «Corrijo: es 139, no 145.» Sin dramas.</li></ul>
<p>Errores de método: calcular en silencio (el entrevistador no puede seguirte ni corregirte), saltar a los números sin entender el problema y no comprobar si el resultado tiene sentido (una cafetería que factura 50 M€ al año está mal).</p>
<p>Evita: términos que no sabes definir, números sin unidad, «beneficio» cuando hablas de ingresos (nombra siempre la línea exacta del P&L), muletillas.</p>`]
]},

{g:"2. Tipos de caso",intro:"Bloque 2: la estructura de partida de cada tipo. Siempre adaptada al cliente, nunca recitada.",e:[
["Cómo reconocer el tipo",`<table><tr><th>El enunciado dice…</th><th>Tipo</th><th>Primera pregunta que te haces</th></tr>
<tr><td>«El beneficio ha caído», «los márgenes empeoran»</td><td>Profitability</td><td>¿Problema de ingresos, de costes o de los dos? ¿Solo nosotros o todo el sector?</td></tr>
<tr><td>«Quiere crecer», «duplicar ventas en X años»</td><td>Growth</td><td>¿Cuánto es el gap tras el crecimiento base? ¿Orgánico o comprando?</td></tr>
<tr><td>«¿Debería entrar en…?»</td><td>Market entry</td><td>¿Cuánto mide el mercado y cuánto crece? ¿Cuál es el criterio de éxito?</td></tr>
<tr><td>«¿Debería comprar…?», «un fondo estudia…»</td><td>M&A / PE</td><td>¿Por qué quiere comprar (lógica estratégica)?</td></tr>
<tr><td>«¿A qué precio…?»</td><td>Pricing</td><td>¿Cuánto está dispuesto a pagar el cliente?</td></tr>
<tr><td>«¿Cuántos…?», «¿cuánto vale el mercado…?»</td><td>Market sizing</td><td>¿Parto de la población o de las unidades (oferta)?</td></tr>
<tr><td>«Tiene que recortar costes un X%»</td><td>Reducción de costes</td><td>¿Qué 3-4 partidas son el 80% del coste?</td></tr>
<tr><td>«Ha entrado un competidor…»</td><td>Respuesta competitiva</td><td>¿Cuántos clientes y cuánto margen están de verdad en juego?</td></tr>
<tr><td>«¿Lanzamos este producto?»</td><td>Lanzamiento</td><td>¿Quién lo compra y qué alternativa usa hoy?</td></tr></table>
<p>Muchos casos mezclan tipos: un market entry lleva dentro un sizing; un M&A, un profitability del objetivo. Identifica la pregunta principal y usa los demás como piezas.</p>`],
["Profitability",`<p><b>Pregunta:</b> ¿por qué ha caído el beneficio y cómo se recupera?</p>
<ol><li><b>Ingresos</b> = precio × volumen, segmentado (producto, cliente, canal, región; tiendas antiguas / nuevas).</li>
<li><b>Costes</b> = fijos + variables (coste unitario × volumen). Cada partida, como tarifa × consumo.</li>
<li><b>Externo</b>: mercado, competencia, clientes. ¿Le pasa a todo el sector o solo a nosotros?</li></ol>
<ul><li>Cuantifica el problema al reformular: «de 18 a 12 M€, −33%».</li>
<li>Dimensiona: si los ingresos suben un 5% y el beneficio cae un 33%, el problema principal está en costes o en mix.</li>
<li>Normaliza por unidad (por clínica, por cliente) antes de buscar culpables.</li></ul>
<div class="ex">DentaVida: ingresos +5% pero like-for-like −7,5%; las clínicas con low-cost a menos de 1 km pierden un 16% de pacientes. Causa: competencia low-cost en servicios básicos.</div>`],
["Growth",`<p><b>Pregunta:</b> ¿cómo llegamos a X de ingresos en N años?</p>
<ol><li><b>Calcula el gap</b>: objetivo − lo que dará el crecimiento base. Ese es el hueco a cubrir, no objetivo − hoy.</li>
<li><b>Exprime lo actual</b>: más clientes en mercados actuales (penetración), más compra por cliente (frecuencia, ticket), precio.</li>
<li><b>Lo nuevo orgánico</b> (matriz de Ansoff): mercados nuevos con productos actuales, productos nuevos para clientes actuales, diversificación.</li>
<li><b>Inorgánico</b>: comprar o aliarse. Siempre con precio y retorno.</li>
<li><b>Cuantifica cada palanca en € frente al gap</b>, con coste, plazo y riesgo. Suma hasta cubrirlo.</li></ol>
<div class="ex">FrescoBox: 120 M€ con un crecimiento del 5% anual → 139 en el año 3. Gap = 200 − 139 = 61. Frecuencia de 24 a 26 cajas ≈ +10; CocinaSur ≈ +29; 4 ciudades ≈ +38. Total ≈ 206.</div>`],
["Market entry",`<p><b>Paso 0:</b> el objetivo y el criterio de éxito del cliente (cuota, ventas, payback).</p>
<ol><li><b>¿El mercado es atractivo?</b> Tamaño, crecimiento, rentabilidad, segmentos, regulación.</li>
<li><b>¿Podemos ganar?</b> Competencia y su reacción, barreras de entrada, qué valora el cliente, nuestra ventaja y si se traslada.</li>
<li><b>¿Nos sale a cuenta?</b> Ventas (con arranque/ramp-up), margen, inversión (capex + costes de entrada), payback frente al criterio del cliente.</li>
<li><b>¿Cómo entramos?</b> Orgánico (control, lento), adquisición (rápido, caro), socio o franquicia (riesgo compartido, menos control).</li></ol>
<div class="ex">Las tiendas nuevas no venden lo mismo el primer año: cuenta el ramp-up. Una tienda que madura en 3 años puede vender el 50% el año 1 y el 80% el año 2.</div>`],
["M&A y private equity",`<p><b>Pregunta:</b> ¿compramos esta empresa? ¿a qué precio?</p>
<ol><li><b>Mercado</b>: tamaño, crecimiento, rentabilidad, tendencias.</li>
<li><b>Empresa objetivo</b>: ingresos, márgenes, clientes, posición competitiva, equipo, riesgos.</li>
<li><b>Sinergias</b> (corporativo): de costes (más creíbles: compras, logística, estructura) y de ingresos (más dudosas: venta cruzada).</li>
<li><b>Precio y retorno</b>: múltiplo frente al sector, retorno para el comprador.</li>
<li><b>Riesgos y salida</b>: integración, cultura, dependencia de clientes; para un fondo, a quién y a qué múltiplo vende en 4-6 años.</li></ol>
<div class="ex">40 M€ por 4 M€ de EBITDA = 10 veces. Con 3 M€ de sinergias: 40 / 7 ≈ 5,7 veces. Un fondo busca multiplicar por 2-3 lo invertido en 5 años (una TIR del 20-25%).</div>
<p>Comprador corporativo: ¿encaja y crea sinergias? Fondo: ¿puedo mejorar la empresa, apalancarla y venderla más cara?</p>`],
["Pricing",`<p>Tres formas de fijar un precio, y en un caso hay que mirar las tres:</p>
<ol><li><b>Coste</b>: coste + margen. Es el suelo.</li>
<li><b>Competencia</b>: precio de las alternativas, ajustado por diferencias.</li>
<li><b>Valor</b>: lo que el cliente gana o ahorra. Es el techo, y la respuesta buena suele estar aquí.</li></ol>
<div class="ex">¿Cuántos clientes puedes perder si subes el precio? Pérdida máxima de volumen = 1 − margen viejo / margen nuevo (por unidad). Con margen igual al precio (coste variable cero): de 8,99 a 10,99 €, 1 − 8,99 / 10,99 ≈ 18%.</div>
<p>Con un margen del 10%, subir el precio un 1% sin perder volumen sube el beneficio un 10%. El precio es la palanca más potente y la que más se olvida.</p>`],
["Market sizing",`<ol><li>Aclara qué se mide: unidades o euros, año, país, segmento.</li>
<li>Di el enfoque antes de calcular: <b>de arriba abajo</b> (población → % que compra → cantidad → precio) o <b>de abajo arriba</b> (oferta: tiendas × ventas por tienda).</li>
<li>Segmenta cuando cambie el comportamiento (edad, hogares/empresas, urbano/rural).</li>
<li>Supuestos redondos, dichos en voz alta, uno por línea en el papel.</li>
<li>Comprobación de sentido: por habitante, por hogar o comparado con algo conocido. Si puedes, triangula por la otra vía.</li></ol>
<div class="ex">Anclas de España: unos 49 millones de habitantes, unos 19 millones de hogares (2,5 personas por hogar), unos 320.000 nacimientos al año, esperanza de vida en torno a 83 años. Comunidad de Madrid: unos 7 millones; ciudad de Madrid: unos 3,4. PIB de España: unos 1,5-1,6 billones de euros.</div>
<div class="ex">Población mundial (2024, redondeada): mundo 8.100 millones; India 1.450; China 1.410; EE. UU. 340; Brasil 212; Japón 124; Alemania 84; Reino Unido 69; Francia 69; Canadá 41. Di siempre que estás redondeando.</div>`],
["Reducción de costes",`<ol><li><b>Foto de partida</b>: cómo se reparten los costes (regla 80/20: 3-4 partidas son el 80%).</li>
<li><b>Comparar</b>: con años anteriores, con la competencia (benchmark), entre plantas o tiendas.</li>
<li><b>Palancas por partida</b>: precio (comprar más barato, renegociar), consumo (usar menos), proceso (hacerlo de otra forma, automatizar, externalizar).</li>
<li><b>Priorizar</b>: ahorro × facilidad. Rápidas (quick wins) frente a estructurales.</li>
<li><b>Riesgos</b>: impacto en calidad, clientes y plantilla.</li></ol>
<div class="ex">Objetivo −10% sobre 200 M€ = 20 M€. Si personal son 80 M€, una mejora del 10% de productividad da 8; compras de 60 M€ renegociadas un 5% dan 3. Sigue sumando hasta 20.</div>`],
["Respuesta competitiva",`<ol><li><b>Entender la amenaza</b>: qué ha hecho el competidor, a qué clientes ataca, por qué ahora y si puede mantenerlo (¿pierde dinero?).</li>
<li><b>Medir el impacto real</b>: cuántos clientes y qué margen están en juego. A menudo es solo un segmento.</li>
<li><b>Opciones</b>: no hacer nada, igualar en el segmento atacado, diferenciarse (servicio, calidad), contraatacar donde el otro es débil.</li>
<li><b>Elegir</b> según coste de cada opción frente a lo que se pierde, y la reacción probable del competidor.</li></ol>
<div class="ex">DentaVida: defender solo las 35 clínicas expuestas con una cuota mensual, sin bajar precios en el resto. Igualar en todo el negocio destruiría margen donde no hay amenaza.</div>`],
["Lanzamiento de producto",`<ol><li><b>Cliente y mercado</b>: ¿quién lo compra, por qué, cuántos son?</li>
<li><b>Producto y competencia</b>: ¿qué alternativas hay?, ¿qué nos diferencia?, ¿canibaliza lo nuestro?</li>
<li><b>Economía</b>: precio, coste, volumen, inversión, punto de equilibrio y payback.</li>
<li><b>Salida al mercado</b>: canal, marketing, capacidad de producción, plazos.</li></ol>`],
["Operaciones (por si sale)",`<p>Ahora vas a estrategia, pero si sale un caso de operaciones el listón contigo es alto: tiene que sonar a alguien que ya lo gestiona.</p>
<ul><li><b>Capacidad</b>: el cuello de botella marca la producción. Capacidad del sistema = la del paso más lento.</li>
<li><b>Productividad</b>: unidades por hora o por persona; OEE = disponibilidad × rendimiento × calidad.</li>
<li><b>Inventario</b>: rotación = coste de ventas / inventario medio; días de stock = 365 / rotación.</li>
<li><b>Nivel de servicio</b>: entregas a tiempo y completas (OTIF).</li>
<li><b>Árbol de causas, no de proceso</b>: para un problema («los camiones salen tarde»), las ramas son causas posibles (capacidad, planificación, información, personas), no los pasos del proceso.</li></ul>`],
["Frameworks clásicos: 3C, 4P y las 5 fuerzas de Porter",`<p>Son piezas para construir tu árbol, no plantillas para recitar. Recitar un framework tal cual resta puntos.</p>
<table><tr><th>Framework</th><th>Cuándo sirve</th><th>Qué mira</th></tr>
<tr><td><b>3C</b></td><td>Estrategia general, pérdida de cuota</td><td><b>Compañía</b> (capacidades, costes, cuota), <b>clientes</b> (segmentos, necesidades, sensibilidad al precio), <b>competidores</b> (quiénes, estrategia, cuota, costes). Primera pregunta: ¿la causa está dentro, en los competidores o en los clientes?</td></tr>
<tr><td><b>4P</b></td><td>Lanzamientos, salida al mercado, marketing</td><td><b>Producto</b> (funciones, calidad, posicionamiento), <b>precio</b> (frente a competidores), <b>distribución</b> (place: canales), <b>promoción</b> (publicidad, coste de captar clientes). Primera pregunta: ¿en cuál de las cuatro falla el cliente para su público?</td></tr>
<tr><td><b>5 fuerzas de Porter</b></td><td>Atractivo de un sector</td><td>Rivalidad entre competidores, amenaza de nuevos entrantes, amenaza de sustitutos, poder de los proveedores, poder de los clientes. Cuanto más fuertes, menos rentable es el sector. Céntrate en las 2-3 fuerzas de las que depende la pregunta.</td></tr></table>
<p><b>Cómo construir una estructura a medida:</b> 1) parte de la pregunta del caso, no de un framework; 2) elige las 3-4 áreas que deciden la respuesta; 3) comprueba que sean MECE; 4) usa ingresos, costes, mercado, competencia y capacidades como inspiración; 5) di por qué rama empiezas y por qué.</p>`],
["Sector público y sin ánimo de lucro",`<p>El objetivo no es el beneficio: es el impacto (personas atendidas, vidas salvadas, cobertura) con un presupuesto limitado.</p>
<ul><li>Cambia «beneficio» por «impacto por euro».</li>
<li>Añade grupos de interés: gobierno, financiadores, beneficiarios, opinión pública.</li>
<li>Restricciones típicas: presupuesto anual cerrado, regulación, plazos políticos.</li></ul>`]
]},

{g:"3. Números y finanzas",intro:"Bloques 4 y 5: los conceptos que tienes que usar sin dudar.",e:[
["Las fórmulas clave en una tabla",`<table><tr><th>Concepto</th><th>Fórmula</th><th>Para qué</th></tr>
<tr><td>Beneficio</td><td>Ingresos − costes</td><td>Todo caso de profitability</td></tr>
<tr><td>Ingresos</td><td>Precio × volumen</td><td>Palancas de ingresos</td></tr>
<tr><td>Margen</td><td>Beneficio / ingresos × 100</td><td>Comparar segmentos</td></tr>
<tr><td>Margen de contribución</td><td>Precio − coste variable unitario</td><td>Pricing, rentabilidad de producto</td></tr>
<tr><td>Punto de equilibrio</td><td>Costes fijos / (precio − coste variable)</td><td>Productos nuevos, entradas</td></tr>
<tr><td>Cuota de mercado</td><td>Ventas propias / ventas del mercado</td><td>Análisis de mercado</td></tr>
<tr><td>CAGR</td><td>(final / inicial)<sup>1/n</sup> − 1</td><td>Crecimiento de varios años</td></tr>
<tr><td>ROI</td><td>(ganancia − coste) / coste × 100</td><td>Inversiones (en un caso también: beneficio anual / inversión; di cuál usas)</td></tr>
<tr><td>Payback</td><td>Inversión / caja anual</td><td>Recuperar una inversión</td></tr>
<tr><td>VAN de una perpetuidad</td><td>Caja anual / tasa de descuento − inversión</td><td>Valoración, M&A</td></tr>
<tr><td>Valor de vida del cliente (LTV)</td><td>Margen anual por cliente × años que se queda</td><td>Economía de clientes</td></tr>
<tr><td>Elasticidad precio</td><td>% variación de la cantidad / % variación del precio</td><td>Impacto de un cambio de precio</td></tr>
<tr><td>Market sizing</td><td>Población × filtros × frecuencia × precio</td><td>Tamaño de mercado</td></tr></table>
<div class="ex">Sin calculadora y en voz alta: «Los fijos son 2 M€ y el margen de contribución 50 € por unidad, así que el punto de equilibrio son 40.000 unidades.»</div>`],
["La cascada del P&L",`<table><tr><th>Línea</th><th>Cómo se calcula</th></tr>
<tr><td><b>Ingresos</b> (ventas, revenue)</td><td>Precio × volumen</td></tr>
<tr><td>− Coste de ventas (COGS)</td><td>Lo que cuesta directamente lo vendido</td></tr>
<tr><td>= <b>Margen bruto</b></td><td></td></tr>
<tr><td>− Gastos operativos (opex)</td><td>Personal, alquileres, marketing, estructura</td></tr>
<tr><td>= <b>EBITDA</b></td><td>Beneficio antes de intereses, impuestos y amortización</td></tr>
<tr><td>− Amortización</td><td>El capex repartido en los años de vida del activo</td></tr>
<tr><td>= <b>EBIT</b> (beneficio operativo)</td><td></td></tr>
<tr><td>− Intereses − Impuestos</td><td></td></tr>
<tr><td>= <b>Beneficio neto</b></td><td></td></tr></table>
<div class="ex">Puesto de churros: vende 300; harina y aceite 120 → margen bruto 180. Sueldos y alquiler 100 → EBITDA 80. Amortización de la freidora 10 → EBIT 70.</div>
<p><b>Ingresos no es beneficio.</b> Nombra siempre la línea exacta.</p>`],
["Márgenes y variaciones",`<p><b>Margen</b> = beneficio / ingresos, en %. Cada margen usa su línea: margen bruto / ingresos, EBITDA / ingresos…</p>
<p><b>Variación %</b> = (nuevo − viejo) / viejo. Siempre sobre el valor de partida.</p>
<div class="ex">Beneficio de 18 a 12: (12 − 18) / 18 = −33%. No −50% (que sería dividir entre 12).</div>
<p>Una variación lleva signo (+10%, −8%). Un margen positivo no lleva «más»: «un margen del 15%». Uno negativo: «−5%».</p>
<p><b>Puntos porcentuales</b>: si el margen pasa del 20% al 15%, cae 5 puntos (no un 5%; cae un 25%).</p>`],
["Fijos, variables y punto de equilibrio",`<p><b>Variables</b>: suben con cada unidad (materia prima, comisiones). <b>Fijos</b>: se pagan vendas o no (alquiler, sueldos de estructura). Pregunta clave: «si mañana viene un cliente más, ¿este coste sube?».</p>
<p><b>Margen de contribución</b> = precio − coste variable por unidad. Es lo que cada unidad aporta para pagar los fijos.</p>
<p><b>Punto de equilibrio</b> (unidades) = costes fijos / margen de contribución por unidad.</p>
<div class="ex">Churro a 2 €, coste variable 0,80 € → contribución 1,20 €. Fijos de 600 € al mes → 600 / 1,20 = 500 churros al mes para no perder dinero.</div>`],
["Apalancamiento operativo",`<p>Con muchos costes fijos, una variación de las ventas mueve el beneficio mucho más que en proporción.</p>
<div class="ex">Ventas 300, variables 120, fijos 100 → beneficio 80 (27%). Si las ventas caen un 20%: 240 − 96 − 100 = 44 (18%). Las ventas caen un 20% y el beneficio, un 45%.</div>
<p>Por eso en negocios de fijos altos (clínicas, aerolíneas, hoteles) un pequeño cambio de volumen explica un gran cambio de beneficio.</p>`],
["Capex, opex y amortización",`<p><b>Capex</b>: inversión en cosas que duran años (locales, máquinas, reformas, software). No va entera a la cuenta del año: se reparte como <b>amortización</b> durante su vida útil.</p>
<p><b>Opex</b>: gastos del día a día (sueldos, alquiler, luz, marketing).</p>
<div class="ex">Equipo dental de 100.000 € con vida de 10 años: capex 100.000 € el año de compra, amortización 10.000 € al año en el P&L. Pregunta clave: «¿es un gasto de cada año o una inversión que dura?».</div>`],
["ROI, payback y VAN",`<p><b>Payback</b> = inversión / beneficio (o caja) anual. Cuántos años tardas en recuperar la inversión.</p>
<p><b>ROI</b> (return on investment) = beneficio anual / inversión, en %. Es el inverso del payback.</p>
<div class="ex">Inversión de 200, beneficio de 25 al año: ROI = 12,5%; payback = 8 años. Un payback largo es un ROI bajo.</div>
<p><b>VAN</b> (valor actual neto, NPV): suma de los flujos futuros descontados − inversión. Un euro dentro de un año vale menos que hoy. Si el VAN es positivo, la inversión crea valor.</p>
<p><b>Perpetuidad</b>: un flujo constante para siempre vale flujo / tasa. 10 al año al 10% = 100. Con crecimiento g: flujo / (tasa − g).</p>
<p><b>TIR</b> (IRR): la tasa que hace el VAN cero. Los fondos suelen pedir un 20-25%.</p>`],
["Crecimiento compuesto",`<p>Crecer un X% cada año multiplica por (1 + X)<sup>n</sup>, no por (1 + n·X).</p>
<table><tr><th>Tasa</th><th>2 años</th><th>3 años</th><th>5 años</th></tr>
<tr><td>3%</td><td>1,06</td><td>1,09</td><td>1,16</td></tr>
<tr><td>5%</td><td>1,10</td><td>1,16</td><td>1,28</td></tr>
<tr><td>10%</td><td>1,21</td><td>1,33</td><td>1,61</td></tr>
<tr><td>15%</td><td>1,32</td><td>1,52</td><td>2,01</td></tr>
<tr><td>20%</td><td>1,44</td><td>1,73</td><td>2,49</td></tr></table>
<p><b>Regla del 72</b>: años para duplicar ≈ 72 / tasa. Al 8%, unos 9 años.</p>
<p><b>Tasa media (CAGR)</b> para ir de A a B en n años: busca en la tabla el factor B / A. De 120 a 200 en 3 años: 1,67 → algo menos del 20% anual.</p>
<div class="ex">Error típico: aplicar crecimiento a un dato que ya es del año 3. Antes de multiplicar, di de qué año es el dato.</div>`],
["Valoración: múltiplos y EV",`<p><b>Valor de empresa (EV)</b> = valor de las acciones + deuda neta. Es lo que vale el negocio entero.</p>
<p><b>Múltiplo EV / EBITDA</b>: la forma rápida de valorar. Se compara con empresas parecidas o con compras recientes del sector.</p>
<div class="ex">EBITDA de 5 M€ en un sector que cotiza a 8 veces → EV ≈ 40 M€. Si tiene 10 M€ de deuda neta, las acciones valen unos 30.</div>
<p>Otros múltiplos: precio / beneficio (PER), EV / ventas (para empresas sin beneficio).</p>
<p>En un caso de M&A: ¿el precio pedido es razonable frente al múltiplo del sector? ¿las sinergias justifican pagar más?</p>`],
["Ventas comparables (like-for-like)",`<p>Compara solo las tiendas (o clínicas, hoteles…) que ya existían al principio del periodo. Separa el crecimiento real del que viene de abrir locales.</p>
<p><b>Cuándo usarlo:</b> siempre que haya aperturas o cierres. En la estructura, divide los ingresos en antiguas y nuevas.</p>
<div class="ex">DentaVida: ingresos 120 → 126 M€ (+5%), parece que van bien. Pero las 60 clínicas antiguas pasan de 120 a 111: −7,5% like-for-like. Las 10 nuevas aportan 15 y tapan el problema.</div>
<p>Las tiendas nuevas tienen <b>ramp-up</b>: venden menos los primeros años hasta madurar.</p>`],
["Efecto mix",`<p>El margen total es la media ponderada de los segmentos. Si crece el segmento de menor margen, el total baja aunque ningún segmento empeore.</p>
<div class="ex">A: 600 al 30% → 180. B: 200 al 10% → 20. Total 200 / 800 = 25%. Si B se duplica: 180 + 40 = 220 / 1.000 = 22%. Nadie ha empeorado y el margen cae 3 puntos.</div>
<p>Pregunta para detectarlo: «¿ha cambiado el peso de cada producto, canal o cliente en las ventas?».</p>`],
["El X% del total",`<p>Si lo nuevo tiene que ser el X% del total, y el total incluye lo nuevo, divide entre lo que queda (100 − X).</p>
<div class="ex">300 tiendas en España; Portugal tiene que ser el 10% del total. España será el 90%: Portugal = 300 × 10 / 90 = 33 tiendas. Si abres 30, Portugal es 30 / 330 = 9,1%.</div>`],
["Cuota de mercado",`<p><b>Cuota</b> = nuestras ventas / ventas del mercado. <b>Cuota relativa</b> = nuestra cuota / la del mayor competidor.</p>
<p>Crecer más que el mercado = ganar cuota. Si el mercado crece al 5% y tú al 3%, pierdes cuota aunque crezcas.</p>`],
["Cálculo mental: técnicas",`<ul><li><b>Notación con ceros</b>: escribe 3 M × 40 = 120 M. Cuenta ceros aparte: 3.000 × 400 = 3 × 4 y 5 ceros = 1.200.000.</li>
<li><b>Porcentajes</b>: 10% (mover la coma), 5% (la mitad), 1%. 15% de 840 = 84 + 42 = 126.</li>
<li><b>Descomponer</b>: 47 × 6 = 40 × 6 + 7 × 6 = 240 + 42 = 282.</li>
<li><b>× 5</b> = × 10 / 2 (840 × 5 = 420 × 10 = 4.200). <b>× 25</b> = × 100 / 4. <b>/ 5</b> = × 2 / 10. <b>/ 8</b> = la mitad tres veces (4.800 → 2.400 → 1.200 → 600).</li>
<li><b>Redondear y ajustar</b>: 19 × 48 = 20 × 48 − 48 = 960 − 48 = 912.</li>
<li><b>Dividir con fracciones conocidas</b>: 300 / 8 = 37,5 (1/8 = 12,5%).</li>
<li><b>Comprobación</b>: ¿el orden de magnitud tiene sentido? ¿por persona o por tienda sale algo razonable?</li></ul>
<p>Verbaliza siempre: di la operación, luego el resultado, y luego qué significa.</p>`],
["Fracciones de memoria",`<table><tr><th>Fracción</th><th>%</th><th>Fracción</th><th>%</th></tr>
<tr><td>1/2</td><td>50%</td><td>1/7</td><td>14,3%</td></tr>
<tr><td>1/3 · 2/3</td><td>33,3% · 66,7%</td><td>2/7 · 3/7</td><td>28,6% · 42,9%</td></tr>
<tr><td>1/4 · 3/4</td><td>25% · 75%</td><td>1/8 · 3/8</td><td>12,5% · 37,5%</td></tr>
<tr><td>1/5</td><td>20%</td><td>5/8 · 7/8</td><td>62,5% · 87,5%</td></tr>
<tr><td>1/6 · 5/6</td><td>16,7% · 83,3%</td><td>1/9 · 5/9</td><td>11,1% · 55,6%</td></tr>
<tr><td>1/11</td><td>9,1%</td><td>1/12 · 11/12</td><td>8,3% · 91,7%</td></tr></table>
<p>Truco: el complementario es 100 − el que sabes (11/12 = 100 − 8,3 = 91,7). Apréndete los valores; no los reconstruyas en el caso.</p>`],
["Tablas de multiplicar que más fallan",`<div class="ex">7 × 6 = 42 · 7 × 7 = 49 · 7 × 8 = 56 · 7 × 9 = 63<br>8 × 6 = 48 · 8 × 7 = 56 · 8 × 8 = 64 · 8 × 9 = 72<br>9 × 6 = 54 · 9 × 7 = 63 · 9 × 8 = 72 · 9 × 9 = 81<br>12 × 7 = 84 · 12 × 8 = 96 · 12 × 9 = 108 · 12 × 12 = 144</div>
<p>Truco del 9: 9 × n = 10 × n − n (9 × 7 = 70 − 7 = 63).</p>`]
]},

{g:"4. Fit y entrevista personal",intro:"Bloque 9: la mitad de la entrevista en muchas firmas. Se prepara igual que un caso.",e:[
["Qué buscan con el fit",`<p>Tres preguntas de fondo: ¿por qué consultoría?, ¿por qué esta firma?, ¿has demostrado ya lo que hace un buen consultor (liderar, influir, resolver, aguantar presión)?</p>
<p>Para un experienced hire, además: ¿qué traes que no tenga un recién salido del MBA? En tu caso: haber gestionado operaciones de verdad, con equipo, clientes y números.</p>`],
["Cómo contar una historia",`<p>Estructura en 4 partes (2 minutos):</p>
<ol><li><b>Situación</b> (20 s): contexto mínimo y qué estaba en juego, con un número.</li>
<li><b>Tu papel y la dificultad</b> (20 s): qué te tocaba a ti y por qué no era fácil.</li>
<li><b>Lo que hiciste</b> (60 s): 2-3 acciones tuyas, en primera persona («yo», no «nosotros»), con el porqué de cada decisión.</li>
<li><b>Resultado y aprendizaje</b> (20 s): cuantificado y qué harías distinto.</li></ol>
<p>Prepárala para aguantar repreguntas: «¿por qué hiciste eso?», «¿qué dijo la otra persona?», «¿qué habrías hecho si…?». Si no sabes contestar a la tercera repregunta, la historia no está lista.</p>`],
["Las historias que necesitas",`<p>Con 6-8 historias cubres casi cualquier pregunta. Cada una puede servir para dos o tres temas:</p>
<table><tr><th>Tema</th><th>Preguntas típicas</th></tr>
<tr><td>Liderazgo</td><td>«Cuéntame una vez que lideraste un equipo en un momento difícil.»</td></tr>
<tr><td>Impacto e influencia</td><td>«Una vez que convenciste a alguien que no estaba de acuerdo.»</td></tr>
<tr><td>Iniciativa / emprendimiento</td><td>«Algo que pusiste en marcha sin que te lo pidieran.»</td></tr>
<tr><td>Conflicto</td><td>«Un desacuerdo con un jefe, cliente o compañero.»</td></tr>
<tr><td>Fracaso</td><td>«Algo que salió mal y qué aprendiste.»</td></tr>
<tr><td>Cambio</td><td>«Un cambio que impulsaste contra la resistencia de otros.»</td></tr>
<tr><td>Trabajo en equipo / inclusión</td><td>«Cómo sacaste lo mejor de alguien distinto a ti.»</td></tr>
<tr><td>Análisis bajo presión</td><td>«Una decisión con poca información y poco tiempo.»</td></tr></table>`],
["La PEI de McKinsey",`<p>McKinsey hace una entrevista personal (PEI) en cada ronda, sobre una sola historia que se explora a fondo durante 10-15 minutos. No basta con contarla: te preguntarán cada detalle.</p>
<p>Las dimensiones que suelen evaluar son liderazgo inclusivo, impacto personal (influir en otros), espíritu emprendedor y cambio valiente. Comprueba la lista vigente en la web de McKinsey antes de las entrevistas.</p>
<ul><li>Una historia distinta por ronda y por dimensión: no repitas.</li>
<li>Prepara qué pensabas, qué dijiste y qué dijo cada persona.</li>
<li>Lo que puntúa es tu papel personal, no el resultado del equipo.</li></ul>`],
["¿Por qué consultoría? ¿Por qué esta firma?",`<p><b>Por qué consultoría</b>: una razón de fondo y personal, conectada con tu experiencia. No «aprender mucho» ni «variedad de sectores» a secas.</p>
<p><b>Por qué esta firma</b>: algo concreto que solo vale para ella: una práctica, un proyecto publicado, una conversación con alguien de la oficina. Los coffee chats sirven justo para esto.</p>
<p><b>Por qué Madrid</b>: razón personal y profesional, breve.</p>
<p><b>Por qué ahora</b>: qué has aprendido en operaciones y qué te falta que solo te da la consultoría.</p>`],
["Preguntas para el entrevistador",`<p>Siempre ten 2-3 preparadas, concretas y sobre su experiencia:</p>
<ul><li>«¿Qué proyecto te ha hecho cambiar más tu forma de pensar?»</li>
<li>«¿Cómo es el primer año de alguien que entra con experiencia en operaciones?»</li>
<li>«¿Qué diferencia a la gente que destaca en su primer año aquí?»</li></ul>
<p>Evita preguntas cuya respuesta está en la web.</p>`]
]},

{g:"5. Tests online",intro:"Bloque 10: se preparan en la semana 7 del plan.",e:[
["Qué test pone cada firma",`<ul><li><b>McKinsey: Solve.</b> Un juego de unos 70 minutos (ecosistemas, especies, problemas de decisión). Evalúa razonamiento y toma de decisiones, no conocimientos.</li>
<li><b>BCG: Casey</b> (caso con chatbot, respuestas con números y texto) y, en algunas oficinas, otros tests de aptitud.</li>
<li><b>Bain</b> y otras firmas: tests de razonamiento numérico, verbal y lógico (por ejemplo SOVA o TestGorilla), según la oficina.</li></ul>
<p>Los formatos cambian: comprueba en la web de cada firma lo que te toque cuando te inviten.</p>`],
["Cómo prepararlos",`<ul><li>Haz al menos un simulacro de cada formato antes del real, con el tiempo cronometrado.</li>
<li>Para los numéricos: lectura rápida de tablas, porcentajes y crecimientos (lo mismo que en los casos).</li>
<li>Para Solve: entiende la mecánica del juego antes; el tiempo es el enemigo.</li>
<li>Hazlos descansado, en un sitio sin interrupciones, con papel y calculadora si se permite.</li></ul>`]
]}
];

/* Glosario: [término, categoría, definición] */
DATA.glosario=[
["Amortización","Finanzas","Reparto del coste de una inversión (capex) entre los años de vida útil del activo. Aparece en el P&L entre el EBITDA y el EBIT."],
["Apalancamiento financiero","Finanzas","Usar deuda para comprar o invertir. Aumenta el retorno de los accionistas si va bien y las pérdidas si va mal."],
["Apalancamiento operativo","Finanzas","Efecto de los costes fijos: una pequeña variación de ventas produce una variación mucho mayor del beneficio."],
["Barreras de entrada","Estrategia","Lo que dificulta que entre un competidor nuevo: inversión, regulación, marca, escala, acceso a canales."],
["Benchmark","Caso","Comparación con la competencia, con el sector o entre unidades del propio cliente para ver dónde está peor."],
["Beneficio neto","Finanzas","Lo que queda tras restar a los ingresos todos los costes, intereses e impuestos. La última línea del P&L."],
["Beneficio operativo (EBIT)","Finanzas","Ingresos menos costes operativos y amortización. Mide lo que gana el negocio antes de intereses e impuestos."],
["Bottom-up","Caso","Estimación de abajo arriba: desde la oferta o las unidades (tiendas × ventas por tienda)."],
["Break-even","Finanzas","Punto de equilibrio: volumen en el que los ingresos cubren todos los costes. Fijos / margen de contribución por unidad."],
["Cadena de valor","Estrategia","Las actividades por las que pasa un producto hasta el cliente: compras, producción, logística, ventas, servicio."],
["CAGR","Finanzas","Tasa de crecimiento anual compuesta: el crecimiento medio por año entre dos valores."],
["Canal","Estrategia","Vía por la que se vende: tienda propia, distribuidor, online, gran superficie, fuerza de ventas."],
["Canibalización","Estrategia","Cuando un producto o tienda nuevos le quitan ventas a los del propio cliente."],
["Capex","Finanzas","Inversión en activos que duran años (locales, máquinas, software). Se amortiza."],
["Capital circulante","Finanzas","Dinero atado en el día a día: existencias + lo que te deben los clientes − lo que debes a proveedores."],
["Caja (cash flow)","Finanzas","Dinero que entra y sale de verdad. Puede ser distinto del beneficio por la amortización, el circulante y el capex."],
["Coste de oportunidad","Finanzas","Lo que dejas de ganar por no elegir la mejor alternativa."],
["Coste de ventas (COGS)","Finanzas","Coste directo de los productos o servicios vendidos: materia prima, mano de obra directa."],
["Coste fijo","Finanzas","No cambia con el volumen a corto plazo: alquiler, sueldos de estructura, seguros."],
["Coste hundido","Finanzas","Coste ya pagado que no se recupera. No debe influir en la decisión."],
["Coste variable","Finanzas","Sube con cada unidad vendida o producida: materia prima, comisiones, transporte por pedido."],
["Coste unitario","Finanzas","Coste total / unidades. Baja con el volumen si hay costes fijos."],
["Cuello de botella","Operaciones","El paso más lento de un proceso. Limita la capacidad de todo el sistema."],
["Cuota de mercado","Estrategia","Ventas propias / ventas totales del mercado."],
["Cuota relativa","Estrategia","Cuota propia / cuota del mayor competidor. Por encima de 1, eres el líder."],
["Deuda neta","Finanzas","Deuda financiera menos la caja disponible."],
["Diferenciación","Estrategia","Competir siendo distinto (calidad, marca, servicio) para cobrar más, frente a competir en coste."],
["Diversificación","Estrategia","Producto nuevo para mercado nuevo. La opción más arriesgada de la matriz de Ansoff."],
["Due diligence","Estrategia","Revisión a fondo de una empresa antes de comprarla: cuentas, contratos, clientes, riesgos."],
["EBITDA","Finanzas","Beneficio antes de intereses, impuestos, depreciación y amortización. Aproxima la caja que genera el negocio."],
["Economías de escala","Estrategia","El coste por unidad baja al producir más, porque los fijos se reparten."],
["Economías de alcance","Estrategia","Ahorro por compartir recursos entre productos distintos (misma red, misma marca)."],
["Efecto mix","Finanzas","Cambio del margen total porque cambia el peso de segmentos con márgenes distintos."],
["Elasticidad precio","Estrategia","Cuánto cambia la demanda cuando cambia el precio. Elástica: la demanda cae mucho al subir el precio."],
["EV (valor de empresa)","Finanzas","Valor del negocio entero: acciones + deuda neta."],
["EV/EBITDA","Finanzas","Múltiplo de valoración más usado. EBITDA × múltiplo del sector ≈ valor de empresa."],
["Fidelización / retención","Estrategia","Porcentaje de clientes que siguen comprando. Su contrario es el churn."],
["Churn","Estrategia","Porcentaje de clientes que se van en un periodo."],
["Franquicia","Estrategia","Un tercero opera con tu marca y modelo a cambio de un canon. Crecimiento rápido con poca inversión, menos control."],
["Gap","Caso","Diferencia entre el objetivo y lo que se consigue sin hacer nada nuevo (con el crecimiento base)."],
["Gastos operativos (opex)","Finanzas","Gastos del día a día: personal, alquileres, marketing, suministros."],
["Hipótesis","Caso","Explicación provisional que guía el análisis. Concreta, con su porqué y comprobable con un dato."],
["Ingresos","Finanzas","Precio × volumen. Lo que se factura. No es beneficio."],
["Integración vertical","Estrategia","Hacer tú pasos de la cadena que antes hacía otro: hacia atrás (proveedores) o hacia delante (distribución)."],
["Inventario (existencias)","Operaciones","Producto almacenado. Cuesta dinero (capital, espacio, obsolescencia)."],
["Joint venture","Estrategia","Empresa conjunta entre dos socios para un mercado o proyecto. Riesgo y control compartidos."],
["KPI","Caso","Indicador clave para medir algo: ventas por m², clientes por tienda, coste por pedido."],
["Like-for-like","Finanzas","Comparación solo con tiendas que ya existían al principio del periodo. Aísla el crecimiento real."],
["LTV (valor de vida del cliente)","Estrategia","Margen total que deja un cliente durante su relación con la empresa."],
["CAC","Estrategia","Coste de adquisición de un cliente: gasto comercial y de marketing / clientes nuevos. Sano si LTV / CAC es mayor que 3."],
["Margen","Finanzas","Beneficio / ingresos, en %. Siempre di de qué línea: bruto, EBITDA, neto."],
["Margen bruto","Finanzas","Ingresos − coste de ventas."],
["Margen de contribución","Finanzas","Precio − coste variable por unidad. Lo que cada unidad aporta para cubrir los fijos."],
["Market entry","Caso","Caso sobre si entrar en un mercado nuevo (país, segmento, canal, producto) y cómo."],
["Market sizing","Caso","Estimar el tamaño de un mercado con supuestos razonables."],
["Matriz de Ansoff","Estrategia","Cuatro vías de crecer: penetración (producto y mercado actuales), desarrollo de mercado, desarrollo de producto y diversificación."],
["MECE","Caso","Mutually exclusive, collectively exhaustive: ramas que no se solapan y que juntas lo cubren todo."],
["Mercado objetivo","Estrategia","El segmento de clientes al que se dirige un producto."],
["Múltiplo","Finanzas","Precio / una métrica (EBITDA, beneficio, ventas). Sirve para valorar comparando con otras empresas."],
["OEE","Operaciones","Eficiencia global de un equipo: disponibilidad × rendimiento × calidad."],
["OTIF","Operaciones","On time, in full: pedidos entregados a tiempo y completos."],
["Orgánico / inorgánico","Estrategia","Crecer con medios propios / crecer comprando o aliándose."],
["Outsourcing","Operaciones","Externalizar una actividad a un tercero."],
["P&L","Finanzas","Cuenta de resultados: de los ingresos al beneficio neto."],
["Payback","Finanzas","Años para recuperar una inversión: inversión / caja o beneficio anual."],
["PER","Finanzas","Precio / beneficio por acción. Múltiplo de valoración de las acciones."],
["Penetración","Estrategia","Porcentaje del mercado potencial que ya es cliente."],
["Perpetuidad","Finanzas","Valor de un flujo constante para siempre: flujo / tasa. Con crecimiento: flujo / (tasa − g)."],
["Poder de negociación","Estrategia","Capacidad de clientes o proveedores de imponer precios y condiciones. Parte de las 5 fuerzas de Porter."],
["Porter (5 fuerzas)","Estrategia","Rivalidad, nuevos entrantes, sustitutos, poder de clientes y poder de proveedores. Explican la rentabilidad de un sector."],
["Precio por valor","Estrategia","Fijar el precio según lo que el cliente gana o ahorra, no según el coste."],
["Private equity (PE)","Estrategia","Fondos que compran empresas, las mejoran y las venden en unos 4-6 años."],
["Productividad","Operaciones","Producción por recurso: unidades por hora, ventas por empleado."],
["Puntos porcentuales","Finanzas","Diferencia entre dos porcentajes. Del 20% al 15%: −5 puntos (una caída del 25%)."],
["Quick win","Caso","Mejora rápida y barata de aplicar."],
["Ramp-up","Estrategia","Arranque gradual de una tienda, planta o producto nuevo hasta su nivel maduro."],
["Recomendación top-down","Caso","Empezar por la conclusión y después dar las razones."],
["Rentabilidad","Finanzas","Beneficio respecto a lo invertido o a las ventas. Concretar siempre cuál."],
["Respuesta competitiva","Caso","Caso sobre cómo reaccionar ante un movimiento de un competidor."],
["ROI","Finanzas","Return on investment: beneficio anual / inversión. Inverso del payback."],
["ROIC / ROCE","Finanzas","Retorno sobre el capital invertido o empleado: beneficio operativo / capital."],
["Rotación de inventario","Operaciones","Coste de ventas / inventario medio. Veces que se renueva el stock al año."],
["Segmentación","Caso","Dividir clientes, productos o mercados en grupos con comportamiento distinto."],
["Sinergias","Estrategia","Ahorros o ingresos extra por juntar dos empresas. Las de costes son más creíbles que las de ingresos."],
["So what","Caso","La conclusión de un dato: qué significa para el cliente y qué hacer después."],
["Stakeholders","Estrategia","Grupos de interés: clientes, empleados, accionistas, reguladores, proveedores."],
["Sustitutos","Estrategia","Productos distintos que cubren la misma necesidad (tren frente a avión)."],
["Tasa de descuento","Finanzas","Rentabilidad mínima exigida, usada para traer flujos futuros a valor de hoy."],
["Ticket medio","Finanzas","Ingreso medio por compra o visita: ingresos / número de compras."],
["TIR (IRR)","Finanzas","Tasa interna de retorno: la tasa a la que el VAN es cero."],
["Top-down","Caso","Estimación de arriba abajo: desde la población o la demanda total, aplicando porcentajes."],
["Unit economics","Finanzas","Economía por unidad (cliente, pedido, tienda): ingreso, coste y margen de cada una."],
["Upselling / cross-selling","Estrategia","Vender una versión más cara / vender productos adicionales al mismo cliente."],
["Valor actual (VA)","Finanzas","Lo que vale hoy un dinero que se cobrará en el futuro."],
["VAN (NPV)","Finanzas","Valor actual neto: flujos futuros descontados − inversión. Positivo = crea valor."],
["Variación %","Finanzas","(Nuevo − viejo) / viejo. Siempre sobre el valor de partida y con signo."],
["Ventaja competitiva","Estrategia","Lo que te permite ganar a la competencia de forma sostenida: coste, marca, red, tecnología."],
["Volumen","Finanzas","Unidades vendidas. Ingresos = precio × volumen."],
["Working capital","Finanzas","Capital circulante (ver arriba)."],
["Economía de red","Estrategia","El producto vale más cuantos más usuarios tiene (marketplaces, redes sociales)."],
["Concentración del sector","Estrategia","Cuánto del mercado tienen los primeros actores. Alta concentración suele dar más poder de precio."],
["Gross-to-net","Finanzas","Diferencia entre precio de tarifa y precio real tras descuentos y rappels."],
["Rappel","Finanzas","Descuento por volumen que se paga a posteriori a un cliente o distribuidor."],
["Make or buy","Operaciones","Decidir si fabricar algo uno mismo o comprarlo a un tercero."],
["Nearshoring / offshoring","Operaciones","Llevar producción a un país cercano / lejano y más barato."],
["Coste total de propiedad (TCO)","Operaciones","Todo lo que cuesta algo durante su vida: compra, transporte, mantenimiento, inventario."],
["Integración post-fusión (PMI)","Estrategia","Proceso de unir dos empresas tras una compra. Donde se ganan o se pierden las sinergias."],
["Exit","Estrategia","Venta de una participación por un fondo: a otra empresa, a otro fondo o en bolsa."]
];
