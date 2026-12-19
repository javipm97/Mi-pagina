// Lecciones de reserva: se usan si no hay conexión o si la IA aún no está lista.
window.LECCIONES_BASE = [
{
  id: "base-1", titulo: "Ayer en Chicago", emoji: "🌆", tema: "Contar lo que hiciste ayer",
  gramatica: {
    titulo: "Pasado simple con -ed",
    explicacion_es: "Para hablar de algo que ya pasó, a muchos verbos solo les añadimos -ed. Es igual para todas las personas: I, you, she, we... ¡Mucho más fácil que en español!",
    ejemplos: [
      {en: "I walked to the park.", es: "Caminé hasta el parque."},
      {en: "She visited her son.", es: "Ella visitó a su hijo."},
      {en: "We watched a movie.", es: "Vimos una película."}
    ]
  },
  ejercicios: [
    {tipo: "huecos", texto: "Yesterday I ___ to the market.", opciones: ["walk", "walked", "walking"], respuesta: "walked", traduccion_es: "Ayer caminé hasta el mercado.", pista_es: "Yesterday = ayer, así que el verbo va en pasado: walk + ed."},
    {tipo: "elegir", texto: "¿Cómo se dice «visité»?", opciones: ["I visit", "I visited", "I am visiting"], respuesta: "I visited", pista_es: "visit + ed = visited."},
    {tipo: "construir", texto: "Vimos una película.", respuesta: "We watched a movie.", opciones: ["watch", "they", "movies"], pista_es: "watch + ed = watched."},
    {tipo: "emparejar", pares: [{en: "walked", es: "caminé"}, {en: "cooked", es: "cociné"}, {en: "called", es: "llamé"}, {en: "played", es: "jugué"}, {en: "cleaned", es: "limpié"}], pista_es: "Todos estos verbos forman el pasado con -ed."},
    {tipo: "escuchar", respuesta: "I called my son.", opciones: ["sister", "call"], traduccion_es: "Llamé a mi hijo.", pista_es: "call + ed = called."},
    {tipo: "huecos", texto: "She ___ dinner for the family.", opciones: ["cooked", "cooks", "cook"], respuesta: "cooked", traduccion_es: "Ella cocinó la cena para la familia.", pista_es: "Es pasado: cook + ed."},
    {tipo: "ordenar", texto: "Visitamos el museo el sábado.", respuesta: "We visited the museum on Saturday.", pista_es: "Los días de la semana llevan «on» y mayúscula."},
    {tipo: "construir", texto: "Ayer llovió mucho.", respuesta: "It rained a lot yesterday.", opciones: ["rain", "much", "today"], pista_es: "rain + ed = rained. «A lot» significa mucho."},
    {tipo: "hablar", respuesta: "I walked by the lake.", traduccion_es: "Caminé junto al lago.", pista_es: "La -ed de walked suena como una «t» suave: walkt."},
    {tipo: "elegir", texto: "«We played cards» significa...", opciones: ["Jugamos a las cartas", "Jugamos al fútbol", "Compramos cartas"], respuesta: "Jugamos a las cartas", pista_es: "play cards = jugar a las cartas."},
    {tipo: "escuchar", respuesta: "We loved the city.", opciones: ["love", "town"], traduccion_es: "Nos encantó la ciudad.", pista_es: "Si el verbo acaba en -e, solo añadimos -d: love → loved."}
  ],
  animo_es: "¡Qué bien, Marisa! Ya sabes contar lo que hiciste ayer. Zarita está moviendo la cola de alegría."
},
{
  id: "base-2", titulo: "Verbos que cambian", emoji: "✈️", tema: "El viaje a Chicago",
  gramatica: {
    titulo: "Pasado de verbos irregulares",
    explicacion_es: "Algunos verbos muy usados no llevan -ed: cambian de forma. Hay que aprenderlos poco a poco, como las canciones. Hoy practicamos go → went, have → had, take → took y buy → bought.",
    ejemplos: [
      {en: "I went to Chicago.", es: "Fui a Chicago."},
      {en: "We had breakfast at the hotel.", es: "Desayunamos en el hotel."},
      {en: "She bought a coat.", es: "Ella compró un abrigo."}
    ]
  },
  ejercicios: [
    {tipo: "emparejar", pares: [{en: "went", es: "fui"}, {en: "had", es: "tuve"}, {en: "took", es: "cogí"}, {en: "bought", es: "compré"}, {en: "saw", es: "vi"}], pista_es: "Son pasados irregulares: no llevan -ed."},
    {tipo: "huecos", texto: "Last year I ___ to Chicago.", opciones: ["go", "went", "goed"], respuesta: "went", traduccion_es: "El año pasado fui a Chicago.", pista_es: "El pasado de go es went."},
    {tipo: "elegir", texto: "¿Cuál es el pasado de «buy» (comprar)?", opciones: ["buyed", "bought", "brought"], respuesta: "bought", pista_es: "buy → bought. Ojo: brought es de «bring» (traer)."},
    {tipo: "construir", texto: "Cogimos un taxi al hotel.", respuesta: "We took a taxi to the hotel.", opciones: ["take", "bus", "in"], pista_es: "take → took."},
    {tipo: "escuchar", respuesta: "I had a big breakfast.", opciones: ["have", "small"], traduccion_es: "Tomé un buen desayuno.", pista_es: "have → had."},
    {tipo: "huecos", texto: "We ___ the lake from the plane.", opciones: ["saw", "see", "seed"], respuesta: "saw", traduccion_es: "Vimos el lago desde el avión.", pista_es: "see → saw."},
    {tipo: "ordenar", texto: "Ella compró regalos para los niños.", respuesta: "She bought gifts for the kids.", pista_es: "buy → bought. Kids = niños (más coloquial que children)."},
    {tipo: "construir", texto: "Fui a la tienda con Javi.", respuesta: "I went to the store with Javi.", opciones: ["go", "shop", "for"], pista_es: "En EE. UU. dicen «store» para tienda."},
    {tipo: "hablar", respuesta: "We went to the river.", traduccion_es: "Fuimos al río.", pista_es: "went se pronuncia casi como «güent»."},
    {tipo: "elegir", texto: "«I took a photo» significa...", opciones: ["Hice una foto", "Tomé un café", "Compré una foto"], respuesta: "Hice una foto", pista_es: "take a photo = hacer una foto."},
    {tipo: "huecos", texto: "They ___ a great time.", opciones: ["had", "haved", "has"], respuesta: "had", traduccion_es: "Se lo pasaron genial.", pista_es: "have a great time = pasarlo genial; en pasado, had."}
  ],
  animo_es: "¡Los verbos irregulares son los más difíciles y tú los estás dominando! Cada día te sale más natural."
},
{
  id: "base-3", titulo: "No lo hice", emoji: "☕", tema: "En la cafetería",
  gramatica: {
    titulo: "Negativas en pasado: didn't",
    explicacion_es: "Para decir que algo NO pasó, ponemos didn't delante del verbo, y el verbo vuelve a su forma normal, sin -ed. Por ejemplo: I didn't go (no fui), nunca «I didn't went».",
    ejemplos: [
      {en: "I didn't like the coffee.", es: "No me gustó el café."},
      {en: "We didn't order dessert.", es: "No pedimos postre."},
      {en: "She didn't pay.", es: "Ella no pagó."}
    ]
  },
  ejercicios: [
    {tipo: "elegir", texto: "¿Cuál está bien?", opciones: ["I didn't went", "I didn't go", "I not went"], respuesta: "I didn't go", pista_es: "Después de didn't, el verbo va sin pasado."},
    {tipo: "huecos", texto: "We didn't ___ dessert.", opciones: ["order", "ordered", "orders"], respuesta: "order", traduccion_es: "No pedimos postre.", pista_es: "didn't + verbo normal: order."},
    {tipo: "construir", texto: "No me gustó el café.", respuesta: "I didn't like the coffee.", opciones: ["liked", "tea", "don't"], pista_es: "didn't like = no me gustó."},
    {tipo: "emparejar", pares: [{en: "coffee", es: "café"}, {en: "milk", es: "leche"}, {en: "sugar", es: "azúcar"}, {en: "the check", es: "la cuenta"}, {en: "a tip", es: "una propina"}], pista_es: "En EE. UU. la cuenta se pide así: «The check, please»."},
    {tipo: "escuchar", respuesta: "She didn't pay the check.", opciones: ["paid", "coffee"], traduccion_es: "Ella no pagó la cuenta.", pista_es: "didn't pay = no pagó."},
    {tipo: "huecos", texto: "I ___ see the waiter.", opciones: ["didn't", "don't", "wasn't"], respuesta: "didn't", traduccion_es: "No vi al camarero.", pista_es: "En pasado, la negación es didn't."},
    {tipo: "ordenar", texto: "No tomamos azúcar.", respuesta: "We didn't have sugar.", pista_es: "have también se usa para comer o beber."},
    {tipo: "construir", texto: "Él no dejó propina.", respuesta: "He didn't leave a tip.", opciones: ["left", "the", "doesn't"], pista_es: "leave a tip = dejar propina."},
    {tipo: "hablar", respuesta: "I didn't want sugar.", traduccion_es: "No quería azúcar.", pista_es: "didn't suena como «dident»."},
    {tipo: "elegir", texto: "«They didn't come» significa...", opciones: ["No vinieron", "No vienen", "Vinieron"], respuesta: "No vinieron", pista_es: "didn't come = no vinieron."},
    {tipo: "escuchar", respuesta: "We didn't wait long.", opciones: ["waited", "much"], traduccion_es: "No esperamos mucho.", pista_es: "wait long = esperar mucho rato."}
  ],
  animo_es: "¡Fenomenal! Ya sabes decir lo que no pasó. Eso es nivel de viajera experta."
},
{
  id: "base-4", titulo: "¿Qué hiciste?", emoji: "🗽", tema: "Charlas con la familia",
  gramatica: {
    titulo: "Preguntas en pasado: Did...?",
    explicacion_es: "Para preguntar en pasado empezamos con Did, luego la persona y el verbo normal. Did you sleep well? = ¿Dormiste bien? Se contesta corto: Yes, I did / No, I didn't.",
    ejemplos: [
      {en: "Did you sleep well?", es: "¿Dormiste bien?"},
      {en: "Did she call you?", es: "¿Te llamó?"},
      {en: "Where did you go?", es: "¿Adónde fuiste?"}
    ]
  },
  ejercicios: [
    {tipo: "huecos", texto: "___ you sleep well?", opciones: ["Did", "Do", "Was"], respuesta: "Did", traduccion_es: "¿Dormiste bien?", pista_es: "Pregunta en pasado: Did + persona + verbo."},
    {tipo: "elegir", texto: "Respuesta corta a «Did you like it?»", opciones: ["Yes, I did.", "Yes, I liked.", "Yes, I do it."], respuesta: "Yes, I did.", pista_es: "Se contesta con did: Yes, I did."},
    {tipo: "construir", texto: "¿Comiste pizza?", respuesta: "Did you eat pizza?", opciones: ["ate", "do", "pizzas"], pista_es: "Con did, el verbo va normal: eat (no ate)."},
    {tipo: "emparejar", pares: [{en: "Where?", es: "¿Dónde?"}, {en: "When?", es: "¿Cuándo?"}, {en: "What?", es: "¿Qué?"}, {en: "Who?", es: "¿Quién?"}, {en: "Why?", es: "¿Por qué?"}], pista_es: "Son las palabras para preguntar."},
    {tipo: "escuchar", respuesta: "Where did you go?", opciones: ["went", "when"], traduccion_es: "¿Adónde fuiste?", pista_es: "Where + did + you + go."},
    {tipo: "ordenar", texto: "¿Qué compraste?", respuesta: "What did you buy?", pista_es: "What + did + you + buy."},
    {tipo: "huecos", texto: "Did she ___ you?", opciones: ["call", "called", "calls"], respuesta: "call", traduccion_es: "¿Te llamó?", pista_es: "Con did, el verbo va sin -ed."},
    {tipo: "construir", texto: "¿Viste el lago?", respuesta: "Did you see the lake?", opciones: ["saw", "river", "do"], pista_es: "Did + you + see."},
    {tipo: "hablar", respuesta: "Did you have a good day?", traduccion_es: "¿Tuviste un buen día?", pista_es: "Una pregunta perfecta para Javi al volver del trabajo."},
    {tipo: "elegir", texto: "«No, I didn't» significa...", opciones: ["No, no lo hice", "No, no lo hago", "No, no puedo"], respuesta: "No, no lo hice", pista_es: "didn't = no (en pasado)."},
    {tipo: "escuchar", respuesta: "Did you see my glasses?", opciones: ["saw", "bag"], traduccion_es: "¿Has visto mis gafas?", pista_es: "glasses = gafas."}
  ],
  animo_es: "¡Ya puedes preguntarle a Javi qué tal su día en inglés! Esta semana estás que te sales."
},
{
  id: "base-5", titulo: "¿Has estado en Chicago?", emoji: "🌉", tema: "Experiencias de viaje",
  gramatica: {
    titulo: "Present perfect",
    explicacion_es: "Fórmula: Suj + HAVE/HAS + VERB (ed / 3ª col.) + Compl. Lo usamos para experiencias y cosas que empezaron en el pasado y siguen ahora. Con he, she, it va has. Ojo a la 3ª columna de tu lista: been, seen, eaten...",
    ejemplos: [
      {en: "I have been to Chicago.", es: "He estado en Chicago."},
      {en: "She has never seen snow.", es: "Ella nunca ha visto la nieve."},
      {en: "Have you eaten deep-dish pizza?", es: "¿Has comido pizza de Chicago?"}
    ]
  },
  ejercicios: [
    {tipo: "huecos", texto: "I have ___ to Chicago twice.", opciones: ["been", "was", "be"], respuesta: "been", traduccion_es: "He estado en Chicago dos veces.", pista_es: "Have + 3ª columna: be → was/were → been."},
    {tipo: "emparejar", texto: "Une cada verbo con su participio (3ª columna)", pares: [{en: "see", es: "seen"}, {en: "eat", es: "eaten"}, {en: "write", es: "written"}, {en: "speak", es: "spoken"}, {en: "take", es: "taken"}], pista_es: "Son participios irregulares de tu lista."},
    {tipo: "huecos", texto: "She ___ worked here for three years.", opciones: ["has", "have", "is"], respuesta: "has", traduccion_es: "Ella ha trabajado aquí tres años.", pista_es: "Con she va has."},
    {tipo: "construir", texto: "Nunca he visto la nieve.", respuesta: "I have never seen snow.", opciones: ["saw", "see", "has"], pista_es: "never va entre have y el participio."},
    {tipo: "elegir", texto: "¿Qué tiempo verbal es «They have bought a car»?", opciones: ["Past simple", "Present perfect", "Present continuous"], respuesta: "Present perfect", pista_es: "Have + participio (bought) = present perfect."},
    {tipo: "escuchar", respuesta: "Have you eaten yet?", opciones: ["ate", "did"], traduccion_es: "¿Has comido ya?", pista_es: "En la pregunta, have va delante: Have + you + eaten."},
    {tipo: "ordenar", texto: "Javi ha vivido en Chicago dos años.", respuesta: "Javi has lived in Chicago for two years.", pista_es: "for + tiempo = durante."},
    {tipo: "huecos", texto: "We haven't ___ the museum yet.", opciones: ["visited", "visit", "visiting"], respuesta: "visited", traduccion_es: "Todavía no hemos visitado el museo.", pista_es: "Verbo regular: participio con -ed. yet = todavía (al final)."},
    {tipo: "construir", texto: "¿Has hablado con él?", respuesta: "Have you spoken to him?", opciones: ["spoke", "did", "has"], pista_es: "speak → spoke → spoken."},
    {tipo: "hablar", respuesta: "I have learned a lot of English.", traduccion_es: "He aprendido mucho inglés.", pista_es: "¡Y es verdad!"},
    {tipo: "elegir", texto: "¿Cuál está bien?", opciones: ["I have went", "I have gone", "I have go"], respuesta: "I have gone", pista_es: "go → went → gone. Con have, siempre la 3ª columna."}
  ],
  animo_es: "¡El present perfect es de nivel alto y lo estás haciendo genial! Tu profesora estaría orgullosa."
},
{
  id: "base-6", titulo: "Estaba paseando cuando...", emoji: "🎶", tema: "Contar una historia",
  gramatica: {
    titulo: "Past continuous",
    explicacion_es: "Fórmula: Suj + WAS/WERE + VERB (-ing) + Compl. Sirve para algo que estaba pasando en un momento del pasado. Muchas veces lo interrumpe otra acción en past simple: I was walking when I saw Javi.",
    ejemplos: [
      {en: "I was dancing in the disco.", es: "Estaba bailando en la discoteca."},
      {en: "They weren't playing football.", es: "No estaban jugando al fútbol."},
      {en: "What were you doing at nine?", es: "¿Qué estabas haciendo a las nueve?"}
    ]
  },
  ejercicios: [
    {tipo: "huecos", texto: "We ___ having dinner when Javi called.", opciones: ["were", "was", "are"], respuesta: "were", traduccion_es: "Estábamos cenando cuando llamó Javi.", pista_es: "Con we, you, they va were."},
    {tipo: "elegir", texto: "¿Qué tiempo verbal es «She was reading a book»?", opciones: ["Past continuous", "Present continuous", "Past simple"], respuesta: "Past continuous", pista_es: "was + -ing = past continuous."},
    {tipo: "construir", texto: "Estaba lloviendo en Chicago.", respuesta: "It was raining in Chicago.", opciones: ["rained", "is", "were"], pista_es: "It va con was."},
    {tipo: "huecos", texto: "I was walking when I ___ my neighbor.", opciones: ["saw", "was seeing", "see"], respuesta: "saw", traduccion_es: "Iba andando cuando vi a mi vecina.", pista_es: "La acción que interrumpe va en past simple: see → saw."},
    {tipo: "emparejar", texto: "Une cada verbo con su pasado (2ª columna)", pares: [{en: "sing", es: "sang"}, {en: "swim", es: "swam"}, {en: "sit", es: "sat"}, {en: "sleep", es: "slept"}, {en: "wear", es: "wore"}], pista_es: "Son pasados irregulares de tu lista."},
    {tipo: "escuchar", respuesta: "They were watching a movie.", opciones: ["was", "watched"], traduccion_es: "Estaban viendo una película.", pista_es: "were + watching."},
    {tipo: "ordenar", texto: "¿Qué estabas haciendo ayer?", respuesta: "What were you doing yesterday?", pista_es: "Pregunta: What + were + you + doing."},
    {tipo: "construir", texto: "Ella no estaba durmiendo.", respuesta: "She wasn't sleeping.", opciones: ["weren't", "slept", "isn't"], pista_es: "Negativa: wasn't + -ing."},
    {tipo: "huecos", texto: "The phone rang while I ___ cooking.", opciones: ["was", "were", "am"], respuesta: "was", traduccion_es: "El teléfono sonó mientras cocinaba.", pista_es: "ring → rang. Con I va was."},
    {tipo: "hablar", respuesta: "I was waiting for the train.", traduccion_es: "Estaba esperando el tren.", pista_es: "Una frase muy útil en el metro de Chicago."},
    {tipo: "elegir", texto: "«When I arrived, they were eating» significa...", opciones: ["Cuando llegué, estaban comiendo", "Cuando llegué, comieron", "Cuando llego, están comiendo"], respuesta: "Cuando llegué, estaban comiendo", pista_es: "arrived = past simple; were eating = past continuous."}
  ],
  animo_es: "¡Ya puedes contar historias como una auténtica narradora! Mezclar dos tiempos en una frase tiene mucho mérito."
}
];
