// Banco de contenido de Marisalingo, basado en los apuntes de clase de Marisa
// (lámina "Verbal Tenses" y lista de verbos irregulares).
// Frases: "inglés con {correcta|incorrecta|incorrecta} = español". Lo que va entre llaves es el hueco.
window.BANCO = {
unidades: [
{
  id: "ps_reg", tiempo: "Past simple", titulo: "Past simple: verbos con -ed", emoji: "🕰️",
  formula: "Suj + VERB (ed / 2ª col.) + Compl",
  gramatica: {
    titulo: "Past simple (verbos regulares)",
    explicacion_es: "Acciones terminadas en el pasado. Fórmula: Suj + VERB (ed) + Compl. Negativa: Suj + DIDN'T + VERB (inf). Pregunta: DID + Suj + VERB (inf)? Después de didn't y did, el verbo vuelve a su forma normal.",
    ejemplos: [
      {en: "I danced in the disco.", es: "Bailé en la discoteca."},
      {en: "Sophie didn't dance.", es: "Sophie no bailó."},
      {en: "Did Sophie dance?", es: "¿Bailó Sophie?"}
    ]
  },
  frases: [
    "I {walked|walk|walking} to the park yesterday. = Ayer caminé hasta el parque.",
    "We {visited|visit|visiting} the museum last Sunday. = Visitamos el museo el domingo pasado.",
    "She {cooked|cook|cooks} paella for the family. = Ella cocinó paella para la familia.",
    "I {called|call|calling} my son last night. = Anoche llamé a mi hijo.",
    "They {watched|watch|watching} a movie on Friday. = Vieron una película el viernes.",
    "It {rained|rain|rains} a lot in Chicago. = Llovió mucho en Chicago.",
    "I {didn't like|didn't liked|not liked} the coffee. = No me gustó el café.",
    "We {didn't wait|didn't waited|not waited} for the bus. = No esperamos al autobús.",
    "She {didn't answer|didn't answered|not answered} the phone. = Ella no contestó el teléfono.",
    "{Did|Do|Was} you enjoy the trip? = ¿Disfrutaste del viaje?",
    "Did they {arrive|arrived|arriving} on time? = ¿Llegaron a tiempo?",
    "Did she {travel|traveled|travels} alone? = ¿Viajó sola?",
    "I {cleaned|clean|cleaning} the kitchen this morning. = Esta mañana limpié la cocina.",
    "We {played|play|plays} cards after dinner. = Jugamos a las cartas después de cenar.",
    "My grandson {opened|open|opens} his presents. = Mi nieto abrió sus regalos.",
    "I {studied|studyed|study} English for an hour. = Estudié inglés una hora.",
    "We {stayed|stay|staied} at a small hotel. = Nos quedamos en un hotel pequeño.",
    "The plane {landed|land|lands} at six o'clock. = El avión aterrizó a las seis.",
    "I {didn't understand|didn't understood|not understand} the question. = No entendí la pregunta.",
    "Javi {picked|pick|picks} me up at the airport. = Javi me recogió en el aeropuerto.",
    "We {walked|walk|walks} along the lake. = Paseamos junto al lago.",
    "{Did|Does|Were} you call the doctor? = ¿Llamaste al médico?",
    "She {loved|love|loves} the city. = A ella le encantó la ciudad.",
    "I {tried|tryed|try} a new recipe. = Probé una receta nueva.",
    "They {didn't visit|didn't visited|not visited} the tower. = No visitaron la torre."
  ]
},
{
  id: "ps_irr", tiempo: "Past simple", titulo: "Past simple: verbos irregulares", emoji: "✈️",
  formula: "Suj + VERB (2ª col.) + Compl",
  gramatica: {
    titulo: "Past simple (verbos irregulares)",
    explicacion_es: "Muchos verbos no llevan -ed: usan la 2ª columna de tu lista (go → went, buy → bought). Pero ojo: con didn't y did el verbo vuelve al infinitivo. I went → I didn't go → Did I go?",
    ejemplos: [
      {en: "I went to the park.", es: "Fui al parque."},
      {en: "I didn't go.", es: "No fui."},
      {en: "Did I go?", es: "¿Fui?"}
    ]
  },
  frases: [
    "Last year I {went|go|gone} to Chicago. = El año pasado fui a Chicago.",
    "We {bought|buyed|brought} presents for the kids. = Compramos regalos para los niños.",
    "She {took|taked|taken} a taxi to the hotel. = Ella cogió un taxi al hotel.",
    "I {saw|seen|see} the lake from the plane. = Vi el lago desde el avión.",
    "They {ate|eated|eaten} pizza for dinner. = Cenaron pizza.",
    "I {met|meeted|meet} Javi's friends. = Conocí a los amigos de Javi.",
    "We {had|haved|has} a great time. = Lo pasamos genial.",
    "He {said|sayed|says} hello in English. = Él dijo hola en inglés.",
    "I {wrote|writed|written} a postcard. = Escribí una postal.",
    "She {spoke|speaked|spoken} to the waiter. = Ella habló con el camarero.",
    "I {didn't buy|didn't bought|not bought} a coat. = No compré un abrigo.",
    "We {didn't see|didn't saw|not saw} the river. = No vimos el río.",
    "Did you {sleep|slept|sleeped} well? = ¿Dormiste bien?",
    "Did she {find|found|finded} her keys? = ¿Encontró sus llaves?",
    "I {lost|losed|lose} my umbrella. = Perdí mi paraguas.",
    "We {drove|drived|driven} to the beach. = Fuimos en coche a la playa.",
    "The kids {drank|drinked|drunk} hot chocolate. = Los niños bebieron chocolate caliente.",
    "I {forgot|forgeted|forgotten} my glasses. = Se me olvidaron las gafas.",
    "She {felt|feeled|fell} tired after the flight. = Ella se sintió cansada después del vuelo.",
    "We {paid|payed|pay} with a card. = Pagamos con tarjeta.",
    "I {sent|sended|send} a photo to my sister. = Le mandé una foto a mi hermana.",
    "He {told|telled|tell} me a funny story. = Él me contó una historia graciosa.",
    "I {understood|understanded|understand} everything! = ¡Lo entendí todo!",
    "We {flew|flied|flown} from Madrid to Chicago. = Volamos de Madrid a Chicago.",
    "She {wore|weared|worn} a red dress. = Ella llevaba un vestido rojo."
  ]
},
{
  id: "was_were", tiempo: "Past simple", titulo: "Was / were", emoji: "🌤️",
  formula: "Suj + WAS / WERE + Compl",
  gramatica: {
    titulo: "Was / were: el pasado de to be",
    explicacion_es: "To be (ser/estar) en pasado tiene dos formas: WAS con I, he, she, it y WERE con you, we, they. Negativa: wasn't / weren't. Pregunta: Was she...? Were you...?",
    ejemplos: [
      {en: "The weather was cold.", es: "Hacía frío."},
      {en: "We were very happy.", es: "Estábamos muy contentas."},
      {en: "Were you tired?", es: "¿Estabas cansada?"}
    ]
  },
  frases: [
    "The flight {was|were|is} very long. = El vuelo fue muy largo.",
    "We {were|was|are} at home all day. = Estuvimos en casa todo el día.",
    "The museum {was|were|be} amazing. = El museo era impresionante.",
    "The kids {were|was|is} very excited. = Los niños estaban muy emocionados.",
    "I {was|were|am} tired after the trip. = Estaba cansada después del viaje.",
    "It {wasn't|weren't|isn't} expensive. = No era caro.",
    "They {weren't|wasn't|aren't} at the party. = No estaban en la fiesta.",
    "{Was|Were|Did} the food good? = ¿Estaba buena la comida?",
    "{Were|Was|Did} you happy in Chicago? = ¿Estabas contenta en Chicago?",
    "My mother {was|were|is} a teacher. = Mi madre era profesora.",
    "The streets {were|was|is} full of snow. = Las calles estaban llenas de nieve.",
    "It {was|were|is} my birthday yesterday. = Ayer fue mi cumpleaños.",
    "The hotel {wasn't|weren't|didn't} near the center. = El hotel no estaba cerca del centro.",
    "We {were|was|did} very lucky. = Tuvimos mucha suerte.",
    "{Was|Were|Is} the weather nice? = ¿Hizo buen tiempo?",
    "Javi {was|were|is} at work. = Javi estaba en el trabajo.",
    "The tickets {were|was|is} cheap. = Las entradas eran baratas.",
    "I {wasn't|weren't|didn't} hungry. = No tenía hambre.",
    "Where {were|was|did} you last night? = ¿Dónde estabas anoche?",
    "The concert {was|were|is} wonderful. = El concierto fue maravilloso.",
    "My feet {were|was|is} cold. = Tenía los pies fríos.",
    "It {was|were|did} a beautiful day. = Fue un día precioso.",
    "Who {was|were|did} at the door? = ¿Quién estaba en la puerta?",
    "You {were|was|is} right. = Tenías razón."
  ]
},
{
  id: "pc", tiempo: "Past continuous", titulo: "Past continuous", emoji: "💃",
  formula: "Suj + WAS / WERE + VERB (-ing) + Compl",
  gramatica: {
    titulo: "Past continuous",
    explicacion_es: "Acciones que estaban en progreso en el pasado. Fórmula: Suj + WAS/WERE + VERB (-ing) + Compl. Negativa: wasn't/weren't + -ing. Pregunta: Was/Were + Suj + -ing?",
    ejemplos: [
      {en: "I was dancing in the disco.", es: "Estaba bailando en la discoteca."},
      {en: "They weren't playing football.", es: "No estaban jugando al fútbol."},
      {en: "Was I dancing?", es: "¿Estaba bailando?"}
    ]
  },
  frases: [
    "I {was reading|were reading|was read} a book. = Estaba leyendo un libro.",
    "We {were walking|was walking|were walk} by the river. = Estábamos paseando junto al río.",
    "She {was cooking|were cooking|was cook} dinner. = Ella estaba haciendo la cena.",
    "The kids {were playing|was playing|were play} in the snow. = Los niños estaban jugando en la nieve.",
    "It {was snowing|were snowing|was snow} all morning. = Estuvo nevando toda la mañana.",
    "I {wasn't sleeping|weren't sleeping|wasn't sleep} at midnight. = No estaba durmiendo a medianoche.",
    "They {weren't listening|wasn't listening|weren't listen} to me. = No me estaban escuchando.",
    "{Were|Was|Did} you working yesterday? = ¿Estabas trabajando ayer?",
    "What {were|was|did} you doing at nine? = ¿Qué estabas haciendo a las nueve?",
    "{Was|Were|Did} it raining in Madrid? = ¿Estaba lloviendo en Madrid?",
    "Javi {was waiting|were waiting|was wait} for me. = Javi me estaba esperando.",
    "We {were having|was having|were have} breakfast. = Estábamos desayunando.",
    "I {was talking|were talking|was talk} to my neighbor. = Estaba hablando con mi vecina.",
    "The baby {was crying|were crying|was cry} all night. = El bebé estuvo llorando toda la noche.",
    "She {was wearing|were wearing|was wear} a blue coat. = Ella llevaba un abrigo azul.",
    "We {were watching|was watching|were watch} the news. = Estábamos viendo las noticias.",
    "I {was looking|were looking|was look} for my keys. = Estaba buscando mis llaves.",
    "They {were singing|was singing|were sing} in the street. = Estaban cantando en la calle.",
    "He {wasn't driving|weren't driving|wasn't drive} fast. = Él no conducía rápido.",
    "{Were|Was|Did} they waiting for the train? = ¿Estaban esperando el tren?",
    "The sun {was shining|were shining|was shine} in the morning. = Por la mañana brillaba el sol.",
    "I {was thinking|were thinking|was think} about you. = Estaba pensando en ti.",
    "My grandchildren {were sleeping|was sleeping|were sleep} on the sofa. = Mis nietos estaban durmiendo en el sofá.",
    "We {were learning|was learning|were learn} new words. = Estábamos aprendiendo palabras nuevas."
  ]
},
{
  id: "ps_vs_pc", titulo: "Estaba haciendo algo cuando...", emoji: "📞",
  formula: "WAS/WERE + -ing (acción larga) + WHEN + 2ª col. (acción corta)",
  gramatica: {
    titulo: "Past continuous + past simple",
    explicacion_es: "Para contar historias: la acción larga va en past continuous y la que la interrumpe va en past simple. I was cooking (larga) when the phone rang (corta). Con while va la acción larga: while I was cooking.",
    ejemplos: [
      {en: "I was cooking when the phone rang.", es: "Estaba cocinando cuando sonó el teléfono."},
      {en: "She fell while she was running.", es: "Se cayó mientras corría."},
      {en: "We were sleeping when Javi arrived.", es: "Estábamos durmiendo cuando llegó Javi."}
    ]
  },
  frases: [
    "I was cooking when the phone {rang|ringed|was ringing}. = Estaba cocinando cuando sonó el teléfono.",
    "We {were walking|walked|are walking} when it started to rain. = Íbamos paseando cuando empezó a llover.",
    "She {was reading|read|reads} when I arrived. = Ella estaba leyendo cuando llegué.",
    "The kids were playing when Javi {came|come|was coming} home. = Los niños estaban jugando cuando Javi llegó a casa.",
    "I {saw|was seeing|see} an old friend while I was shopping. = Vi a una vieja amiga mientras compraba.",
    "He {fell|felt|was falling} while he was running. = Se cayó mientras corría.",
    "We were having dinner when the lights {went|goed|were going} out. = Estábamos cenando cuando se fue la luz.",
    "I {was sleeping|slept|sleep} when you called. = Estaba durmiendo cuando llamaste.",
    "It was snowing when we {left|leaved|were leaving} the hotel. = Estaba nevando cuando salimos del hotel.",
    "While I {was waiting|waited|wait} for the bus I met Ana. = Mientras esperaba el autobús me encontré con Ana.",
    "She {broke|breaked|was breaking} a glass while she was washing up. = Rompió un vaso mientras fregaba.",
    "They were watching TV when I {knocked|knock|was knocking} on the door. = Estaban viendo la tele cuando llamé a la puerta.",
    "I {lost|losed|was losing} my glove while I was walking. = Perdí mi guante mientras paseaba.",
    "We were talking when the waiter {brought|bringed|was bringing} the food. = Estábamos hablando cuando el camarero trajo la comida.",
    "What were you doing when I {called|call|was calling}? = ¿Qué estabas haciendo cuando llamé?",
    "I {was driving|drove|drive} when I heard the news. = Estaba conduciendo cuando oí la noticia.",
    "The plane {landed|land|was landing} while we were sleeping. = El avión aterrizó mientras dormíamos.",
    "She {cut|cutted|was cutting} her finger while she was cooking. = Se cortó el dedo mientras cocinaba.",
    "I was taking a shower when the doorbell {rang|rung|was ringing}. = Me estaba duchando cuando sonó el timbre.",
    "We {were having|had|have} coffee when Javi texted me. = Estábamos tomando café cuando Javi me escribió.",
    "He was sleeping when the alarm {went|gone|was going} off. = Estaba durmiendo cuando sonó la alarma.",
    "I {found|finded|was finding} some money while I was cleaning. = Encontré dinero mientras limpiaba.",
    "They {were dancing|danced|dance} when the music stopped. = Estaban bailando cuando paró la música.",
    "I met my husband while I {was working|worked|work} in Madrid. = Conocí a mi marido mientras trabajaba en Madrid."
  ]
},
{
  id: "pres_s", tiempo: "Present simple", titulo: "Present simple", emoji: "🏫",
  formula: "Suj + VERB (Ø / -s) + Compl",
  gramatica: {
    titulo: "Present simple",
    explicacion_es: "Rutinas, hábitos y hechos generales. Fórmula: Suj + VERB (Ø/-s) + Compl. Con he, she, it el verbo lleva -s. Negativa: don't / doesn't + VERB. Pregunta: Do / Does + Suj + VERB?",
    ejemplos: [
      {en: "I work in a school.", es: "Trabajo en un colegio."},
      {en: "She works in a school.", es: "Ella trabaja en un colegio."},
      {en: "Does she work?", es: "¿Trabaja ella?"}
    ]
  },
  frases: [
    "I {drink|drinks|drinking} coffee every morning. = Bebo café todas las mañanas.",
    "Javi {lives|live|living} in Chicago. = Javi vive en Chicago.",
    "We {go|goes|going} to the market on Saturdays. = Vamos al mercado los sábados.",
    "She {speaks|speak|speaking} three languages. = Ella habla tres idiomas.",
    "My husband {reads|read|reading} the newspaper. = Mi marido lee el periódico.",
    "I {don't eat|doesn't eat|don't eats} meat on Fridays. = No como carne los viernes.",
    "He {doesn't like|don't like|doesn't likes} cold weather. = A él no le gusta el frío.",
    "{Do|Does|Are} you like Chicago? = ¿Te gusta Chicago?",
    "{Does|Do|Is} she work on Sundays? = ¿Trabaja ella los domingos?",
    "The store {opens|open|opening} at nine. = La tienda abre a las nueve.",
    "It {snows|snow|snowing} a lot in winter. = Nieva mucho en invierno.",
    "My grandchildren {love|loves|loving} ice cream. = A mis nietos les encanta el helado.",
    "I {walk|walks|walking} every afternoon. = Paseo todas las tardes.",
    "She {doesn't drive|don't drive|doesn't drives} in the city. = Ella no conduce por la ciudad.",
    "What time {does|do|is} the train leave? = ¿A qué hora sale el tren?",
    "We {don't watch|doesn't watch|don't watches} much TV. = No vemos mucho la tele.",
    "My English teacher {gives|give|giving} me homework. = Mi profesora de inglés me pone deberes.",
    "{Do|Does|Is} they speak Spanish? = ¿Hablan español?",
    "The bus {stops|stop|stopping} here. = El autobús para aquí.",
    "I {usually go|usually goes|go usually} to bed at eleven. = Normalmente me acuesto a las once.",
    "Javi {calls|call|calling} me every Sunday. = Javi me llama todos los domingos.",
    "Where {do|does|are} you live? = ¿Dónde vives?",
    "My sister {doesn't|don't|isn't} live near me. = Mi hermana no vive cerca de mí.",
    "I {always have|always has|have always} breakfast at home. = Siempre desayuno en casa."
  ]
},
{
  id: "pres_c", tiempo: "Present continuous", titulo: "Present continuous", emoji: "📖",
  formula: "Suj + IS / AM / ARE + VERB (-ing) + Compl",
  gramatica: {
    titulo: "Present continuous",
    explicacion_es: "Acciones que están ocurriendo ahora. Fórmula: Suj + IS/AM/ARE + VERB (-ing) + Compl. I am, you/we/they are, he/she/it is. Negativa: I'm not, isn't, aren't. Pregunta: Am I...? Is she...? Are you...?",
    ejemplos: [
      {en: "I am reading a book.", es: "Estoy leyendo un libro."},
      {en: "They are playing football.", es: "Están jugando al fútbol."},
      {en: "Am I reading?", es: "¿Estoy leyendo?"}
    ]
  },
  frases: [
    "I {am learning|is learning|am learn} English. = Estoy aprendiendo inglés.",
    "Javi {is working|are working|is work} right now. = Javi está trabajando ahora mismo.",
    "We {are waiting|is waiting|are wait} for the train. = Estamos esperando el tren.",
    "It {is raining|are raining|is rain} outside. = Está lloviendo fuera.",
    "The kids {are sleeping|is sleeping|are sleep} now. = Los niños están durmiendo ahora.",
    "I {am not watching|not am watching|am not watch} TV. = No estoy viendo la tele.",
    "She {isn't listening|aren't listening|isn't listen} to me. = Ella no me está escuchando.",
    "{Are|Is|Do} you having fun? = ¿Te lo estás pasando bien?",
    "{Is|Are|Does} he cooking dinner? = ¿Está él haciendo la cena?",
    "What {are|is|do} you doing? = ¿Qué estás haciendo?",
    "I {am wearing|is wearing|am wear} my new coat. = Llevo puesto mi abrigo nuevo.",
    "We {are staying|is staying|are stay} with my son. = Nos estamos quedando en casa de mi hijo.",
    "My granddaughter {is drawing|are drawing|is draw} a dog. = Mi nieta está dibujando un perro.",
    "They {aren't coming|isn't coming|aren't come} today. = Hoy no vienen.",
    "The sun {is shining|are shining|is shine} today. = Hoy brilla el sol.",
    "Where {are|is|do} you going? = ¿Adónde vas?",
    "I {am looking|is looking|am look} for the bathroom. = Estoy buscando el baño.",
    "Zarita {is sleeping|are sleeping|is sleep} on the sofa. = Zarita está durmiendo en el sofá.",
    "We {are having|is having|are have} lunch. = Estamos comiendo.",
    "{Is|Are|Does} it snowing in Chicago? = ¿Está nevando en Chicago?",
    "I {am reading|is reading|am read} a great book. = Estoy leyendo un libro estupendo.",
    "My phone {isn't working|aren't working|isn't work}. = Mi móvil no funciona.",
    "Who {is|are|does} talking? = ¿Quién está hablando?",
    "You {are doing|is doing|are do} very well! = ¡Lo estás haciendo muy bien!"
  ]
},
{
  id: "s_vs_c", titulo: "¿Siempre o ahora?", emoji: "⏰",
  formula: "Siempre: VERB (Ø/-s) · Ahora: IS/AM/ARE + -ing",
  gramatica: {
    titulo: "Present simple o present continuous",
    explicacion_es: "Hazte la pregunta 1 de clase: ¿qué tiempo es? Si es una rutina (every day, usually, always) usa present simple. Si está pasando ahora (now, right now, today) usa present continuous.",
    ejemplos: [
      {en: "I drink tea every day.", es: "Bebo té todos los días."},
      {en: "I am drinking coffee now.", es: "Ahora estoy bebiendo café."},
      {en: "She usually walks, but today she is driving.", es: "Normalmente camina, pero hoy conduce."}
    ]
  },
  frases: [
    "I {walk|am walking|walks} every morning. = Paseo todas las mañanas.",
    "Look! It {is snowing|snows|snow}! = ¡Mira! ¡Está nevando!",
    "Javi usually {works|is working|work} from home. = Javi normalmente trabaja desde casa.",
    "Right now he {is working|works|work} in the office. = Ahora mismo está trabajando en la oficina.",
    "We {have|are having|has} dinner at nine every day. = Cenamos a las nueve todos los días.",
    "Shh! The baby {is sleeping|sleeps|sleep}. = ¡Chis! El bebé está durmiendo.",
    "She {doesn't drink|isn't drinking|don't drink} coffee. She prefers tea. = Ella no bebe café. Prefiere té.",
    "I {am reading|read|reads} a book about Chicago at the moment. = Ahora mismo estoy leyendo un libro sobre Chicago.",
    "My grandson {plays|is playing|play} soccer on Saturdays. = Mi nieto juega al fútbol los sábados.",
    "Today he {is playing|plays|play} a big game. = Hoy está jugando un partido importante.",
    "It {rains|is raining|rain} a lot in April. = Llueve mucho en abril.",
    "What {are|do|does} you doing right now? = ¿Qué estás haciendo ahora mismo?",
    "What {do|are|does} you do on Sundays? = ¿Qué haces los domingos?",
    "I {always go|am always going|always goes} to class on Tuesdays. = Siempre voy a clase los martes.",
    "We {are visiting|visit|visits} Javi this week. = Esta semana estamos visitando a Javi.",
    "He {is wearing|wears|wear} a hat today. = Hoy lleva un sombrero.",
    "My sister {lives|is living|live} in Valencia. = Mi hermana vive en Valencia.",
    "Listen! Someone {is singing|sings|sing}. = ¡Escucha! Alguien está cantando.",
    "I {don't usually eat|am not usually eating|doesn't usually eat} breakfast. = Normalmente no desayuno.",
    "The kids {are watching|watch|watches} cartoons now. = Los niños están viendo dibujos ahora.",
    "The train {leaves|is leaving|leave} at 8 every day. = El tren sale a las 8 todos los días.",
    "Zarita {sleeps|is sleeping|sleep} a lot. = Zarita duerme mucho.",
    "I {am cooking|cook|cooks} so I can't talk now. = Estoy cocinando, así que ahora no puedo hablar.",
    "She {takes|is taking|take} the bus to work. = Ella va al trabajo en autobús."
  ]
},
{
  id: "pp", tiempo: "Present perfect", titulo: "Present perfect", emoji: "🌉",
  formula: "Suj + HAVE / HAS + VERB (ed / 3ª col.) + Compl",
  gramatica: {
    titulo: "Present perfect",
    explicacion_es: "Acciones que empezaron en el pasado y siguen teniendo relevancia ahora, y experiencias de la vida. Fórmula: Suj + HAVE/HAS + VERB (ed / 3ª col.) + Compl. Has con he, she, it. Negativa: haven't / hasn't. Pregunta: Have / Has + Suj + participio?",
    ejemplos: [
      {en: "I have lived in Spain.", es: "He vivido en España."},
      {en: "She has worked for three years.", es: "Ella ha trabajado tres años."},
      {en: "Has she worked?", es: "¿Ha trabajado ella?"}
    ]
  },
  frases: [
    "I {have visited|has visited|have visit} Chicago twice. = He visitado Chicago dos veces.",
    "She {has worked|have worked|has work} here for ten years. = Ella ha trabajado aquí diez años.",
    "We {have lived|has lived|have live} in this house for a long time. = Hemos vivido en esta casa mucho tiempo.",
    "Javi {has called|have called|has call} me today. = Javi me ha llamado hoy.",
    "I {haven't finished|hasn't finished|haven't finish} my homework. = No he terminado los deberes.",
    "He {hasn't arrived|haven't arrived|hasn't arrive} yet. = Todavía no ha llegado.",
    "{Have|Has|Did} you tried this cake? = ¿Has probado esta tarta?",
    "{Has|Have|Is} she started her new job? = ¿Ha empezado ella su nuevo trabajo?",
    "I {have learned|has learned|have learn} a lot of English. = He aprendido mucho inglés.",
    "My grandson {has grown|have grown|has grew} a lot. = Mi nieto ha crecido mucho.",
    "We {have booked|has booked|have book} our flights. = Hemos reservado los vuelos.",
    "They {have cleaned|has cleaned|have clean} the house. = Han limpiado la casa.",
    "It {has rained|have rained|has rain} all week. = Ha llovido toda la semana.",
    "I {have cooked|has cooked|have cook} dinner for everyone. = He hecho la cena para todos.",
    "She {hasn't watched|haven't watched|hasn't watch} the movie. = Ella no ha visto la película.",
    "{Have|Has|Do} they arrived? = ¿Han llegado?",
    "I {have changed|has changed|have change} my phone. = He cambiado de móvil.",
    "We {have walked|has walked|have walk} ten kilometers today. = Hoy hemos andado diez kilómetros.",
    "My son {has moved|have moved|has move} to a new apartment. = Mi hijo se ha mudado a un piso nuevo.",
    "You {have improved|has improved|have improve} so much! = ¡Has mejorado muchísimo!",
    "I {have used|has used|have use} the app every day. = He usado la app todos los días.",
    "The kids {have played|has played|have play} all afternoon. = Los niños han jugado toda la tarde.",
    "{Has|Have|Did} Javi answered your message? = ¿Te ha contestado Javi al mensaje?",
    "I {have practiced|has practiced|have practice} my pronunciation. = He practicado la pronunciación."
  ]
},
{
  id: "part", tiempo: "Present perfect", titulo: "La 3ª columna: participios", emoji: "📋",
  formula: "Suj + HAVE / HAS + VERB (3ª col.) + Compl",
  gramatica: {
    titulo: "Participios irregulares (3ª columna)",
    explicacion_es: "En el present perfect, los verbos irregulares usan la 3ª columna de tu lista: see → saw → seen, eat → ate → eaten, go → went → gone. ¡Nunca la 2ª columna después de have o has!",
    ejemplos: [
      {en: "I have seen that movie.", es: "He visto esa película."},
      {en: "She has eaten sushi.", es: "Ella ha comido sushi."},
      {en: "We have been to Chicago.", es: "Hemos estado en Chicago."}
    ]
  },
  frases: [
    "I have {been|was|be} to Chicago. = He estado en Chicago.",
    "She has {seen|saw|see} the lake. = Ella ha visto el lago.",
    "We have {eaten|ate|eat} too much. = Hemos comido demasiado.",
    "Have you {done|did|do} your homework? = ¿Has hecho los deberes?",
    "He has {gone|went|go} to the store. = Se ha ido a la tienda.",
    "I have {written|wrote|write} a letter to Javi. = Le he escrito una carta a Javi.",
    "They have {bought|buyed|buy} a new car. = Se han comprado un coche nuevo.",
    "I have {forgotten|forgot|forget} his name. = Se me ha olvidado su nombre.",
    "She has {spoken|spoke|speak} to the doctor. = Ella ha hablado con el médico.",
    "We have {taken|took|take} lots of photos. = Hemos hecho muchas fotos.",
    "I have {lost|losed|lose} my keys again. = He vuelto a perder las llaves.",
    "Have you ever {flown|flew|fly} to New York? = ¿Has volado alguna vez a Nueva York?",
    "He has {broken|broke|break} his glasses. = Se le han roto las gafas.",
    "I have never {driven|drove|drive} in America. = Nunca he conducido en América.",
    "The price has {risen|rose|rise} a lot. = El precio ha subido mucho.",
    "We have {known|knew|know} each other for years. = Nos conocemos desde hace años.",
    "Have you {met|meet|meeted} my son? = ¿Conoces a mi hijo?",
    "She has {sent|send|sended} me a present. = Ella me ha mandado un regalo.",
    "I have {read|readed|reading} this book twice. = He leído este libro dos veces.",
    "They have {won|win|winned} the game! = ¡Han ganado el partido!",
    "I haven't {slept|sleep|sleeped} very well. = No he dormido muy bien.",
    "Has the movie {begun|began|begin}? = ¿Ha empezado la película?",
    "I have {found|find|finded} a nice restaurant. = He encontrado un restaurante bonito.",
    "We have {drunk|drank|drink} all the coffee. = Nos hemos bebido todo el café.",
    "She has {chosen|chose|choose} a dress. = Ella ha elegido un vestido."
  ]
},
{
  id: "pp_vs_ps", titulo: "¿He ido o fui?", emoji: "🗓️",
  formula: "Cuándo exacto: 2ª col. · Sin cuándo: HAVE/HAS + 3ª col.",
  gramatica: {
    titulo: "Present perfect o past simple",
    explicacion_es: "Si dices CUÁNDO pasó (yesterday, last year, in 2020, ago) usa past simple. Si no dices cuándo, o sigue siendo importante ahora, usa present perfect. I have been to Chicago. / I went to Chicago last year.",
    ejemplos: [
      {en: "I have been to Chicago.", es: "He estado en Chicago."},
      {en: "I went to Chicago last year.", es: "Fui a Chicago el año pasado."},
      {en: "She has lost her keys.", es: "Ha perdido las llaves (y no las tiene)."}
    ]
  },
  frases: [
    "I {went|have gone|have went} to Chicago last year. = Fui a Chicago el año pasado.",
    "I {have been|was|have was} to Chicago three times. = He estado en Chicago tres veces.",
    "We {saw|have seen|have saw} the lake yesterday. = Vimos el lago ayer.",
    "She {has never seen|never saw|has never saw} snow. = Ella nunca ha visto la nieve.",
    "Javi {moved|has moved|has moving} to Chicago in 2022. = Javi se mudó a Chicago en 2022.",
    "I {have lost|lost|have lose} my glasses. I can't read! = He perdido las gafas. ¡No puedo leer!",
    "They {arrived|have arrived|have arrive} two hours ago. = Llegaron hace dos horas.",
    "{Have|Did|Has} you ever eaten deep dish pizza? = ¿Has comido alguna vez pizza de Chicago?",
    "{Did|Have|Has} you eat pizza last night? = ¿Cenaste pizza anoche?",
    "I {met|have met|have meet} my husband in 1985. = Conocí a mi marido en 1985.",
    "We {have finished|finished|have finish} the lesson. Let's rest! = Hemos terminado la lección. ¡A descansar!",
    "She {called|has called|has call} me this morning at nine. = Me llamó esta mañana a las nueve.",
    "I {have never flown|never flew|have never flew} in first class. = Nunca he volado en primera.",
    "My grandson {was born|has been born|is born} in March. = Mi nieto nació en marzo.",
    "He {has broken|broke|has broke} his leg, so he can't walk. = Se ha roto la pierna, así que no puede andar.",
    "We {bought|have bought|have buy} this house twenty years ago. = Compramos esta casa hace veinte años.",
    "I {have read|read|have readed} all the Harry Potter books. = He leído todos los libros de Harry Potter.",
    "When {did|have|has} you arrive? = ¿Cuándo llegaste?",
    "It {snowed|has snowed|has snow} a lot last winter. = Nevó mucho el invierno pasado.",
    "I {have studied|studied|have study} English for two years. = Llevo dos años estudiando inglés.",
    "Javi {sent|has sent|has send} me a photo yesterday. = Javi me mandó una foto ayer.",
    "{Has|Did|Have} she ever been to Paris? = ¿Ha estado ella alguna vez en París?",
    "I {forgot|have forgotten|have forgot} my umbrella at the restaurant last night. = Anoche me dejé el paraguas en el restaurante.",
    "We {have known|knew|have knew} them since 1990. = Los conocemos desde 1990."
  ]
},
{
  id: "pp_adv", tiempo: "Present perfect", titulo: "Ever, never, already, yet", emoji: "✅",
  formula: "HAVE/HAS + ever/never/already + 3ª col. · ... yet",
  gramatica: {
    titulo: "Present perfect con ever, never, already, yet, for y since",
    explicacion_es: "Ever = alguna vez (preguntas). Never = nunca. Already = ya (va antes del participio). Yet = ya / todavía (al final, en preguntas y negativas). For + cantidad de tiempo (for two years). Since + momento de inicio (since 2020).",
    ejemplos: [
      {en: "Have you ever been to New York?", es: "¿Has estado alguna vez en Nueva York?"},
      {en: "I have already eaten.", es: "Ya he comido."},
      {en: "She hasn't called yet.", es: "Todavía no ha llamado."}
    ]
  },
  frases: [
    "Have you {ever|never|yet} tried pancakes? = ¿Has probado alguna vez las tortitas?",
    "I have {never|ever|yet} seen a baseball game. = Nunca he visto un partido de béisbol.",
    "We have {already|yet|ever} bought the tickets. = Ya hemos comprado las entradas.",
    "She hasn't arrived {yet|already|ever}. = Todavía no ha llegado.",
    "Have you finished {yet|already|never}? = ¿Has terminado ya?",
    "I have lived here {for|since|ago} thirty years. = Vivo aquí desde hace treinta años.",
    "Javi has lived in Chicago {since|for|ago} 2022. = Javi vive en Chicago desde 2022.",
    "I have known her {since|for|ago} we were children. = La conozco desde que éramos niñas.",
    "We have been married {for|since|ago} forty years. = Llevamos cuarenta años casados.",
    "I have {already|yet|ever} done my lesson today. = Ya he hecho mi lección de hoy.",
    "He has {never|ever|yet} been to Spain. = Él nunca ha estado en España.",
    "Has she {ever|never|already} driven in the snow? = ¿Ha conducido alguna vez con nieve?",
    "I haven't cooked dinner {yet|already|never}. = Todavía no he hecho la cena.",
    "They have {already|yet|ever} left. = Ya se han ido.",
    "I have studied English {for|since|ago} two years. = Llevo dos años estudiando inglés.",
    "She has worked there {since|for|ago} January. = Ella trabaja allí desde enero.",
    "Have you {ever|yet|since} lost your passport? = ¿Has perdido alguna vez el pasaporte?",
    "I have {never|ever|already} eaten a hot dog. = Nunca me he comido un perrito caliente.",
    "Has the bus come {yet|already|ever}? = ¿Ha llegado ya el autobús?",
    "We haven't seen him {since|for|ago} Christmas. = No lo vemos desde Navidad.",
    "It has been cold {for|since|ago} a week. = Lleva una semana haciendo frío.",
    "I have {already|yet|never} packed my suitcase. = Ya he hecho la maleta.",
    "Have you {ever|never|yet} been on TV? = ¿Has salido alguna vez en la tele?",
    "My grandchildren haven't woken up {yet|already|never}. = Mis nietos todavía no se han despertado."
  ]
},
{
  id: "will", tiempo: "Will", titulo: "Futuro con will", emoji: "🔮",
  formula: "Suj + WILL + VERB (inf) + Compl",
  gramatica: {
    titulo: "Will",
    explicacion_es: "Para predicciones, decisiones espontáneas (las que tomas en el momento), ofertas y promesas. Fórmula: Suj + WILL + VERB (inf) + Compl. Negativa: won't. Pregunta: Will + Suj + VERB?",
    ejemplos: [
      {en: "I will have a test.", es: "Tendré un examen."},
      {en: "I won't go.", es: "No iré."},
      {en: "Will they come?", es: "¿Vendrán?"}
    ]
  },
  frases: [
    "I think it {will rain|will rains|wills rain} tomorrow. = Creo que mañana lloverá.",
    "I {will help|will helping|will helps} you with your bags. = Te ayudo con las maletas.",
    "I promise I {will call|will calling|will called} you. = Te prometo que te llamaré.",
    "She {won't come|won't comes|willn't come} to the party. = Ella no vendrá a la fiesta.",
    "{Will|Do|Are} you be at home tonight? = ¿Estarás en casa esta noche?",
    "The phone is ringing. I {will answer|will answers|am answer} it! = Suena el teléfono. ¡Ya lo cojo yo!",
    "You {will love|will loves|will loving} Chicago. = Te va a encantar Chicago.",
    "I {will have|will has|will having} the chicken, please. = Tomaré el pollo, por favor.",
    "Don't worry, I {won't forget|won't forgot|won't forgets}. = Tranquilo, no se me olvidará.",
    "{Will|Does|Is} it be cold in Chicago? = ¿Hará frío en Chicago?",
    "We {will see|will saw|will seeing} you soon. = Os veremos pronto.",
    "I'm tired. I think I {will go|will went|will goes} to bed. = Estoy cansada. Creo que me voy a la cama.",
    "Maybe they {will visit|will visited|will visits} us in summer. = Quizá nos visiten en verano.",
    "It {won't take|won't took|won't takes} long. = No tardará mucho.",
    "I {will send|will sent|will sends} you the photos. = Te mandaré las fotos.",
    "{Will|Do|Does} you help me, please? = ¿Me ayudas, por favor?",
    "The flight {will arrive|will arrives|will arrived} at five. = El vuelo llegará a las cinco.",
    "I {will speak|will spoke|will speaks} English in Chicago! = ¡Hablaré inglés en Chicago!",
    "It's hot. I {will open|will opens|will opened} the window. = Hace calor. Abro la ventana.",
    "He {won't be|won't is|won't was} late. = No llegará tarde.",
    "I think you {will pass|will passed|will passes} the test. = Creo que aprobarás el examen.",
    "We {will meet|will met|will meets} at the airport. = Nos veremos en el aeropuerto.",
    "Who {will|does|is} cook dinner? = ¿Quién hará la cena?",
    "I {will remember|will remembered|will remembers} this trip forever. = Recordaré este viaje siempre."
  ]
},
{
  id: "going", tiempo: "Be going to", titulo: "Be going to: mis planes", emoji: "🧳",
  formula: "Suj + AM / IS / ARE + GOING TO + VERB (inf) + Compl",
  gramatica: {
    titulo: "Be going to",
    explicacion_es: "Para planes e intenciones, y predicciones basadas en evidencias (lo que ves). Fórmula: Suj + AM/IS/ARE + GOING TO + VERB (inf) + Compl. Negativa: I'm not going to. Pregunta: Are you going to...?",
    ejemplos: [
      {en: "I am going to Spain.", es: "Voy a ir a España."},
      {en: "We are not going to the party.", es: "No vamos a ir a la fiesta."},
      {en: "Are you going to go to the party?", es: "¿Vas a ir a la fiesta?"}
    ]
  },
  frases: [
    "I {am going to visit|is going to visit|am going visit} Javi in spring. = Voy a visitar a Javi en primavera.",
    "We {are going to stay|is going to stay|are going stay} for two weeks. = Nos vamos a quedar dos semanas.",
    "She {is going to learn|are going to learn|is going learn} to swim. = Ella va a aprender a nadar.",
    "Look at those clouds! It {is going to rain|are going to rain|is going rain}. = ¡Mira esas nubes! Va a llover.",
    "I {am not going to buy|not am going to buy|am not going buy} a new phone. = No me voy a comprar un móvil nuevo.",
    "{Are|Is|Do} you going to cook tonight? = ¿Vas a cocinar esta noche?",
    "What {are|is|do} you going to do tomorrow? = ¿Qué vas a hacer mañana?",
    "They {are going to get|is going to get|are going get} married. = Se van a casar.",
    "I {am going to take|is going to take|am going take} lots of photos. = Voy a hacer muchas fotos.",
    "He {isn't going to come|aren't going to come|isn't going come} today. = Hoy no va a venir.",
    "We {are going to see|is going to see|are going see} a show. = Vamos a ver un espectáculo.",
    "Be careful! You {are going to fall|is going to fall|are going fall}! = ¡Cuidado! ¡Te vas a caer!",
    "I {am going to practice|is going to practice|am going practice} every day. = Voy a practicar todos los días.",
    "{Is|Are|Does} Javi going to pick us up? = ¿Va a venir Javi a recogernos?",
    "My granddaughter {is going to start|are going to start|is going start} school. = Mi nieta va a empezar el colegio.",
    "We {aren't going to rent|isn't going to rent|aren't going rent} a car. = No vamos a alquilar un coche.",
    "I {am going to wear|is going to wear|am going wear} my new dress. = Me voy a poner el vestido nuevo.",
    "Where {are|is|do} you going to stay? = ¿Dónde te vas a quedar?",
    "She {is going to have|are going to have|is going have} a baby. = Ella va a tener un bebé.",
    "I {am going to call|is going to call|am going call} my sister later. = Luego voy a llamar a mi hermana.",
    "They {are going to visit|is going to visit|are going visit} the museum. = Van a visitar el museo.",
    "I {am going to pack|is going to pack|am going pack} my suitcase tonight. = Esta noche voy a hacer la maleta.",
    "{Are|Is|Will} we going to eat out? = ¿Vamos a comer fuera?",
    "I {am going to speak|is going to speak|am going speak} only English in Chicago! = ¡En Chicago voy a hablar solo inglés!"
  ]
},
{
  id: "will_vs_going", titulo: "¿Will o going to?", emoji: "🤔",
  formula: "Decisión ahora: WILL · Plan decidido: AM/IS/ARE + GOING TO",
  gramatica: {
    titulo: "Will o be going to",
    explicacion_es: "Usa WILL para decisiones espontáneas (en ese momento), ofertas, promesas y opiniones (I think...). Usa GOING TO para planes ya decididos y cuando ves que algo va a pasar.",
    ejemplos: [
      {en: "The phone is ringing. I will answer it.", es: "Suena el teléfono. Ya lo cojo yo."},
      {en: "I am going to visit Javi in May.", es: "Voy a visitar a Javi en mayo (ya lo he decidido)."},
      {en: "Look! He is going to fall.", es: "¡Mira! Se va a caer."}
    ]
  },
  frases: [
    "We bought the tickets. We {are going to fly|will fly|flies} in May. = Compramos los billetes. Vamos a volar en mayo.",
    "Oh, there's no milk! I {will buy|am going to buy|buys} some. = ¡Vaya, no hay leche! Ya compro yo.",
    "I think you {will like|are liking|liked} the city. = Creo que te gustará la ciudad.",
    "Look at the sky! It {is going to snow|will snowing|snows}. = ¡Mira el cielo! Va a nevar.",
    "Your bag looks heavy. I {will carry|am carrying|carried} it. = Tu bolsa parece pesada. Te la llevo yo.",
    "Next summer we {are going to visit|will visiting|visited} Italy. = El verano que viene vamos a visitar Italia.",
    "I promise I {will write|am writing|wrote} to you. = Te prometo que te escribiré.",
    "She {is going to study|will studying|studies} English next year. She has decided. = Va a estudiar inglés el año que viene. Lo ha decidido.",
    "Wait, I {will help|am helping|helped} you! = ¡Espera, que te ayudo!",
    "Maybe it {will be|is going be|was} sunny tomorrow. = Quizá mañana haga sol.",
    "I {am going to make|will making|makes} paella on Sunday. I have the rice. = El domingo voy a hacer paella. Ya tengo el arroz.",
    "I'm cold. I {will close|am going close|closed} the window. = Tengo frío. Cierro la ventana.",
    "They {are going to move|will moving|moves} to a new house in June. = Se van a mudar a una casa nueva en junio.",
    "Don't worry. I {won't tell|am not telling|didn't tell} anyone. = Tranquila. No se lo diré a nadie.",
    "Be careful! That glass {is going to fall|will falling|falls}! = ¡Cuidado! ¡Ese vaso se va a caer!",
    "I think Javi {will call|is calling|called} tonight. = Creo que Javi llamará esta noche.",
    "We {are going to have|will having|has} a party for my birthday. = Vamos a hacer una fiesta por mi cumpleaños.",
    "The restaurant is full. We {will try|are trying|tried} another one. = El restaurante está lleno. Probaremos otro.",
    "I {am going to start|will starting|starts} yoga classes next week. = La semana que viene voy a empezar clases de yoga.",
    "I'm sure you {will pass|are passing|passed} your exam. = Seguro que apruebas el examen.",
    "What {are|will|do} you going to do this weekend? = ¿Qué vas a hacer este fin de semana?",
    "The kids are hungry. I {will make|am making|made} some sandwiches. = Los niños tienen hambre. Hago unos sándwiches.",
    "He {is going to retire|will retiring|retires} next year. = Se va a jubilar el año que viene.",
    "I don't think it {will rain|is raining|rained} today. = No creo que llueva hoy."
  ]
},
{
  id: "pastperf", tiempo: "Past perfect", titulo: "Past perfect", emoji: "⏪",
  formula: "Suj + HAD + VERB (ed / 3ª col.) + Compl",
  gramatica: {
    titulo: "Past perfect",
    explicacion_es: "Para una acción que pasó ANTES que otra acción en el pasado. Fórmula: Suj + HAD + VERB (ed / 3ª col.) + Compl. Es igual para todas las personas. When we got to the restaurant, our friends had already ordered.",
    ejemplos: [
      {en: "When we arrived, the movie had started.", es: "Cuando llegamos, la película ya había empezado."},
      {en: "She was tired because she hadn't slept.", es: "Estaba cansada porque no había dormido."},
      {en: "Had you been there before?", es: "¿Habías estado allí antes?"}
    ]
  },
  frases: [
    "When we got there, they {had already ordered|have already ordered|had already order}. = Cuando llegamos, ya habían pedido.",
    "He felt nervous because he {had never flown|has never flown|had never flew} before. = Estaba nervioso porque nunca había volado.",
    "She was exhausted because she {hadn't slept|haven't slept|hadn't sleep} well. = Estaba agotada porque no había dormido bien.",
    "The train {had left|has left|had leave} when we arrived. = El tren se había ido cuando llegamos.",
    "I couldn't pay because I {had lost|have lost|had lose} my wallet. = No pude pagar porque había perdido la cartera.",
    "{Had|Have|Did} you been to Chicago before? = ¿Habías estado en Chicago antes?",
    "We {had finished|have finished|had finish} dinner when Javi called. = Habíamos terminado de cenar cuando llamó Javi.",
    "I recognized her because I {had seen|have seen|had saw} her photo. = La reconocí porque había visto su foto.",
    "They were happy because they {had won|have won|had win} the game. = Estaban contentos porque habían ganado el partido.",
    "She {hadn't eaten|haven't eaten|hadn't ate} breakfast, so she was hungry. = No había desayunado, así que tenía hambre.",
    "When I woke up, my husband {had gone|has gone|had went} to work. = Cuando me desperté, mi marido se había ido a trabajar.",
    "I {had never seen|have never seen|had never saw} so much snow. = Nunca había visto tanta nieve.",
    "The store {had closed|has closed|had close} when we got there. = La tienda había cerrado cuando llegamos.",
    "He told me he {had bought|has bought|had buy} a new car. = Me dijo que se había comprado un coche nuevo.",
    "We were late because we {had missed|have missed|had miss} the bus. = Llegamos tarde porque habíamos perdido el autobús.",
    "I {had forgotten|have forgotten|had forgot} my umbrella, so I got wet. = Se me había olvidado el paraguas, así que me mojé.",
    "When I called, she {had already left|has already left|had already leave}. = Cuando llamé, ella ya se había ido.",
    "{Had|Has|Did} they eaten before the party? = ¿Habían comido antes de la fiesta?",
    "I knew the city because I {had been|have been|had was} there before. = Conocía la ciudad porque había estado antes.",
    "The kids {had fallen|have fallen|had fell} asleep when we got home. = Los niños se habían dormido cuando llegamos a casa.",
    "She cried because she {had broken|has broken|had broke} her favorite cup. = Lloró porque había roto su taza favorita.",
    "We {hadn't booked|haven't booked|hadn't book} a table, so we waited. = No habíamos reservado mesa, así que esperamos.",
    "By the time I arrived, the class {had started|has started|had start}. = Cuando llegué, la clase ya había empezado.",
    "I was proud because I {had understood|have understood|had understand} everything. = Estaba orgullosa porque lo había entendido todo."
  ]
}
],

// Orden en que se van alternando los temas (vuelve a empezar al terminar)
orden: ["ps_reg", "ps_irr", "was_were", "pc", "ps_vs_pc", "pres_s", "pres_c", "s_vs_c", "pp", "part", "pp_vs_ps", "pp_adv", "will", "going", "will_vs_going", "pastperf"],

// Su lista de verbos irregulares: infinitivo, past simple, past participle, significado
irregulares: [
  ["be", "was/were", "been", "ser / estar"], ["become", "became", "become", "convertirse"], ["begin", "began", "begun", "empezar"],
  ["bite", "bit", "bitten", "morder"], ["break", "broke", "broken", "romper"], ["bring", "brought", "brought", "traer"],
  ["build", "built", "built", "construir"], ["burn", "burnt", "burnt", "quemar"], ["buy", "bought", "bought", "comprar"],
  ["catch", "caught", "caught", "coger"], ["choose", "chose", "chosen", "elegir"], ["come", "came", "come", "venir"],
  ["cost", "cost", "cost", "costar"], ["cut", "cut", "cut", "cortar"], ["do", "did", "done", "hacer"],
  ["dream", "dreamt", "dreamt", "soñar"], ["drink", "drank", "drunk", "beber"], ["drive", "drove", "driven", "conducir"],
  ["draw", "drew", "drawn", "dibujar"], ["eat", "ate", "eaten", "comer"], ["fall", "fell", "fallen", "caer"],
  ["feel", "felt", "felt", "sentir"], ["fight", "fought", "fought", "luchar"], ["find", "found", "found", "encontrar"],
  ["fly", "flew", "flown", "volar"], ["forget", "forgot", "forgotten", "olvidar"], ["freeze", "froze", "frozen", "congelar"],
  ["get", "got", "got", "obtener"], ["give", "gave", "given", "dar"], ["go", "went", "gone", "ir"],
  ["grow", "grew", "grown", "crecer"], ["have", "had", "had", "tener"], ["hear", "heard", "heard", "oír"],
  ["hide", "hid", "hidden", "esconder"], ["hold", "held", "held", "sujetar"], ["keep", "kept", "kept", "guardar"],
  ["know", "knew", "known", "saber"], ["learn", "learnt", "learnt", "aprender"], ["leave", "left", "left", "irse"],
  ["let", "let", "let", "dejar"], ["lose", "lost", "lost", "perder"], ["make", "made", "made", "hacer"],
  ["mean", "meant", "meant", "significar"], ["meet", "met", "met", "conocer"], ["pay", "paid", "paid", "pagar"],
  ["put", "put", "put", "poner"], ["read", "read", "read", "leer"], ["ring", "rang", "rung", "sonar"],
  ["run", "ran", "run", "correr"], ["say", "said", "said", "decir"], ["see", "saw", "seen", "ver"],
  ["sell", "sold", "sold", "vender"], ["send", "sent", "sent", "enviar"], ["sing", "sang", "sung", "cantar"],
  ["sit", "sat", "sat", "sentarse"], ["sleep", "slept", "slept", "dormir"], ["speak", "spoke", "spoken", "hablar"],
  ["spend", "spent", "spent", "gastar"], ["swim", "swam", "swum", "nadar"], ["take", "took", "taken", "coger / llevar"],
  ["teach", "taught", "taught", "enseñar"], ["tell", "told", "told", "contar"], ["think", "thought", "thought", "pensar"],
  ["understand", "understood", "understood", "entender"], ["wear", "wore", "worn", "llevar puesto"], ["win", "won", "won", "ganar"],
  ["write", "wrote", "written", "escribir"]
],

// Vocabulario para viajar y para el día a día
vocab: [
  {tema: "En el aeropuerto", pares: [["flight", "vuelo"], ["boarding pass", "tarjeta de embarque"], ["gate", "puerta de embarque"], ["suitcase", "maleta"], ["passport", "pasaporte"], ["delay", "retraso"], ["luggage", "equipaje"], ["arrivals", "llegadas"], ["window seat", "asiento de ventanilla"], ["customs", "aduana"]]},
  {tema: "En el restaurante", pares: [["the check", "la cuenta"], ["tip", "propina"], ["waiter", "camarero"], ["menu", "carta"], ["dessert", "postre"], ["napkin", "servilleta"], ["to go", "para llevar"], ["fork", "tenedor"], ["knife", "cuchillo"], ["spoon", "cuchara"]]},
  {tema: "En la ciudad", pares: [["street", "calle"], ["corner", "esquina"], ["block", "manzana"], ["downtown", "centro"], ["traffic light", "semáforo"], ["subway", "metro"], ["sidewalk", "acera"], ["bridge", "puente"], ["left", "izquierda"], ["right", "derecha"]]},
  {tema: "De compras", pares: [["price", "precio"], ["cheap", "barato"], ["expensive", "caro"], ["size", "talla"], ["fitting room", "probador"], ["receipt", "ticket"], ["cash", "efectivo"], ["sale", "rebajas"], ["store", "tienda"], ["bag", "bolsa"]]},
  {tema: "La familia", pares: [["grandson", "nieto"], ["granddaughter", "nieta"], ["daughter-in-law", "nuera"], ["son-in-law", "yerno"], ["husband", "marido"], ["niece", "sobrina"], ["nephew", "sobrino"], ["cousin", "primo"], ["aunt", "tía"], ["uncle", "tío"]]},
  {tema: "El tiempo", pares: [["snow", "nieve"], ["cold", "frío"], ["windy", "ventoso"], ["sunny", "soleado"], ["cloudy", "nublado"], ["umbrella", "paraguas"], ["gloves", "guantes"], ["scarf", "bufanda"], ["coat", "abrigo"], ["ice", "hielo"]]},
  {tema: "En el hotel", pares: [["room", "habitación"], ["key", "llave"], ["towel", "toalla"], ["pillow", "almohada"], ["blanket", "manta"], ["elevator", "ascensor"], ["front desk", "recepción"], ["floor", "planta"], ["breakfast", "desayuno"], ["check out", "dejar la habitación"]]},
  {tema: "En la farmacia", pares: [["headache", "dolor de cabeza"], ["cough", "tos"], ["fever", "fiebre"], ["pill", "pastilla"], ["cold", "resfriado"], ["sore throat", "dolor de garganta"], ["prescription", "receta"], ["allergy", "alergia"], ["doctor", "médico"], ["it hurts", "me duele"]]},
  {tema: "En casa", pares: [["kitchen", "cocina"], ["bedroom", "dormitorio"], ["bathroom", "baño"], ["living room", "salón"], ["garden", "jardín"], ["stairs", "escaleras"], ["fridge", "nevera"], ["oven", "horno"], ["washing machine", "lavadora"], ["sofa", "sofá"]]},
  {tema: "La comida", pares: [["chicken", "pollo"], ["beef", "ternera"], ["fish", "pescado"], ["vegetables", "verduras"], ["bread", "pan"], ["cheese", "queso"], ["eggs", "huevos"], ["rice", "arroz"], ["salad", "ensalada"], ["cake", "tarta"]]},
  {tema: "Aficiones", pares: [["to read", "leer"], ["to walk", "pasear"], ["to sing", "cantar"], ["to dance", "bailar"], ["to cook", "cocinar"], ["to paint", "pintar"], ["to swim", "nadar"], ["to travel", "viajar"], ["to knit", "hacer punto"], ["to garden", "cuidar el jardín"]]},
  {tema: "Frases útiles", pares: [["Excuse me", "Perdone"], ["Could you repeat?", "¿Puede repetir?"], ["Slowly, please", "Despacio, por favor"], ["How much is it?", "¿Cuánto cuesta?"], ["Where is...?", "¿Dónde está...?"], ["I don't understand", "No entiendo"], ["Of course", "Claro"], ["You're welcome", "De nada"], ["Nice to meet you", "Encantada"], ["See you later", "Hasta luego"]]},
  {tema: "Transporte", pares: [["train", "tren"], ["bus stop", "parada de autobús"], ["ticket", "billete"], ["taxi", "taxi"], ["platform", "andén"], ["round trip", "ida y vuelta"], ["one way", "solo ida"], ["to get on", "subir"], ["to get off", "bajar"], ["station", "estación"]]},
  {tema: "Fiestas", pares: [["birthday", "cumpleaños"], ["Christmas", "Navidad"], ["gift", "regalo"], ["candles", "velas"], ["party", "fiesta"], ["wedding", "boda"], ["New Year's Eve", "Nochevieja"], ["turkey", "pavo"], ["Thanksgiving", "Acción de Gracias"], ["fireworks", "fuegos artificiales"]]},
  {tema: "Ropa", pares: [["shirt", "camisa"], ["pants", "pantalones"], ["dress", "vestido"], ["shoes", "zapatos"], ["skirt", "falda"], ["sweater", "jersey"], ["boots", "botas"], ["jacket", "chaqueta"], ["hat", "sombrero"], ["socks", "calcetines"]]},
  {tema: "Días y tiempo", pares: [["yesterday", "ayer"], ["tomorrow", "mañana"], ["last week", "la semana pasada"], ["next year", "el año que viene"], ["ago", "hace"], ["tonight", "esta noche"], ["weekend", "fin de semana"], ["always", "siempre"], ["never", "nunca"], ["sometimes", "a veces"]]}
]
};
