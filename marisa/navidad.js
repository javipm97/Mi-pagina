// Especial de Navidad de Marisalingo. Se activa solo hasta la fecha de NAVIDAD_HASTA (index.html).
window.BANCO_NAVIDAD = {
unidades: [
{
  id: "nav_pasado", titulo: "Lo que hicimos en Navidad", emoji: "🎄",
  formula: "Suj + VERB (ed / 2ª col.) + Compl",
  gramatica: {
    titulo: "Contar la Navidad en past simple",
    explicacion_es: "Para contar lo que hicimos en Nochebuena o el día de Navidad usamos el past simple: Suj + VERB (ed / 2ª col.) + Compl. ¡Muchos verbos navideños son irregulares! eat → ate, give → gave, sing → sang, make → made.",
    ejemplos: [
      {en: "We ate turkey on Christmas Eve.", es: "Comimos pavo en Nochebuena."},
      {en: "The kids sang Christmas carols.", es: "Los niños cantaron villancicos."},
      {en: "Santa gave me a present.", es: "Papá Noel me dio un regalo."}
    ]
  },
  frases: [
    "We {ate|eated|eaten} turkey on Christmas Eve. = Comimos pavo en Nochebuena.",
    "The kids {sang|singed|sung} Christmas carols. = Los niños cantaron villancicos.",
    "Santa {gave|gived|given} me a beautiful present. = Papá Noel me dio un regalo precioso.",
    "I {made|maked|make} cookies for the family. = Hice galletas para la familia.",
    "We {decorated|decorate|decorates} the tree together. = Decoramos el árbol juntos.",
    "My grandson {opened|open|opens} his presents in the morning. = Mi nieto abrió sus regalos por la mañana.",
    "I {wrote|writed|written} a letter to the Three Kings. = Escribí una carta a los Reyes Magos.",
    "Javi {called|call|calls} us on Christmas Day. = Javi nos llamó el día de Navidad.",
    "We {didn't go|didn't went|not went} out on Christmas Eve. = No salimos en Nochebuena.",
    "{Did|Do|Were} you get many presents? = ¿Te dieron muchos regalos?",
    "It {snowed|snow|snows} on Christmas morning. = Nevó la mañana de Navidad.",
    "We {drank|drinked|drunk} champagne after dinner. = Bebimos cava después de cenar.",
    "I {bought|buyed|brought} a sweater for my husband. = Le compré un jersey a mi marido.",
    "The family {was|were|is} all together. = La familia estaba toda junta.",
    "We {watched|watch|watching} a Christmas movie. = Vimos una película de Navidad.",
    "I {wrapped|wrap|wraps} the presents last night. = Anoche envolví los regalos.",
    "The kids {left|leaved|leave} milk and cookies for Santa. = Los niños le dejaron leche y galletas a Papá Noel.",
    "We {were singing|was singing|were sing} when the doorbell rang. = Estábamos cantando cuando sonó el timbre.",
    "I {felt|feeled|fell} very happy with my family. = Me sentí muy feliz con mi familia.",
    "At midnight we {ate|eated|eaten} twelve grapes. = A medianoche nos comimos doce uvas."
  ]
},
{
  id: "nav_presente", titulo: "Preparando la Navidad", emoji: "🎅",
  formula: "Suj + IS / AM / ARE + VERB (-ing) + Compl",
  gramatica: {
    titulo: "Preparativos: present simple y continuous",
    explicacion_es: "Las tradiciones (lo que hacemos todos los años) van en present simple: We eat turrón every Christmas. Lo que estamos haciendo ahora mismo va en present continuous: Suj + IS/AM/ARE + VERB (-ing) + Compl.",
    ejemplos: [
      {en: "We always eat turrón at Christmas.", es: "Siempre comemos turrón en Navidad."},
      {en: "I am wrapping the presents.", es: "Estoy envolviendo los regalos."},
      {en: "Is it snowing in Chicago?", es: "¿Está nevando en Chicago?"}
    ]
  },
  frases: [
    "I {am wrapping|is wrapping|am wrap} the presents. = Estoy envolviendo los regalos.",
    "We {are decorating|is decorating|are decorate} the Christmas tree. = Estamos decorando el árbol de Navidad.",
    "It {is snowing|are snowing|is snow} in Chicago right now. = Ahora mismo está nevando en Chicago.",
    "The kids {are writing|is writing|are write} their letters to Santa. = Los niños están escribiendo sus cartas a Papá Noel.",
    "We always {eat|eats|eating} turrón at Christmas. = Siempre comemos turrón en Navidad.",
    "My sister {makes|make|making} the best Christmas dinner. = Mi hermana hace la mejor cena de Navidad.",
    "The lights in the street {are shining|is shining|are shine}. = Las luces de la calle están brillando.",
    "I {am cooking|is cooking|am cook} the turkey. = Estoy cocinando el pavo.",
    "{Do|Does|Are} you celebrate Christmas Eve or Christmas Day? = ¿Celebráis la Nochebuena o el día de Navidad?",
    "In Spain the Three Kings {bring|brings|bringing} the presents. = En España los Reyes Magos traen los regalos.",
    "In America Santa {comes|come|coming} down the chimney. = En América Papá Noel baja por la chimenea.",
    "We {are listening|is listening|are listen} to Christmas music. = Estamos escuchando música navideña.",
    "{Are|Is|Do} the kids sleeping? Santa is coming! = ¿Están durmiendo los niños? ¡Viene Papá Noel!",
    "Javi {doesn't eat|don't eat|doesn't eats} turrón in Chicago. = Javi no come turrón en Chicago.",
    "We {sing|sings|singing} carols every Christmas Eve. = Cantamos villancicos todas las Nochebuenas.",
    "I {am wearing|is wearing|am wear} my Christmas sweater. = Llevo puesto mi jersey de Navidad.",
    "The house {smells|smell|smelling} of cinnamon and cookies. = La casa huele a canela y a galletas.",
    "Everyone {is laughing|are laughing|is laugh} at the table. = Todos se están riendo en la mesa.",
    "What {are|is|do} you cooking for Christmas? = ¿Qué estás cocinando para Navidad?",
    "My grandchildren {love|loves|loving} Christmas. = A mis nietos les encanta la Navidad."
  ]
},
{
  id: "nav_futuro", titulo: "Nochevieja y Reyes", emoji: "🎆",
  formula: "Suj + AM / IS / ARE + GOING TO + VERB (inf) + Compl",
  gramatica: {
    titulo: "Planes y propósitos: going to y will",
    explicacion_es: "Para los planes de Nochevieja y Reyes usamos be going to: Suj + AM/IS/ARE + GOING TO + VERB (inf). Para los propósitos de Año Nuevo y las promesas usamos will: I will practice English every day!",
    ejemplos: [
      {en: "We are going to eat the grapes.", es: "Vamos a comernos las uvas."},
      {en: "I will practice English every day.", es: "Practicaré inglés todos los días."},
      {en: "What are the Three Kings going to bring?", es: "¿Qué van a traer los Reyes?"}
    ]
  },
  frases: [
    "We {are going to eat|is going to eat|are going eat} the grapes at midnight. = Vamos a comernos las uvas a medianoche.",
    "I {will practice|will practices|will practiced} English every day next year. = El año que viene practicaré inglés todos los días.",
    "The Three Kings {are going to bring|is going to bring|are going bring} lots of presents. = Los Reyes van a traer muchos regalos.",
    "I {am going to wear|is going to wear|am going wear} a red dress on New Year's Eve. = En Nochevieja me voy a poner un vestido rojo.",
    "We {are going to watch|is going to watch|are going watch} the fireworks. = Vamos a ver los fuegos artificiales.",
    "This year I {will travel|will travels|will traveled} to Chicago. = Este año viajaré a Chicago.",
    "{Are|Is|Will} you going to stay up late? = ¿Vas a quedarte despierta hasta tarde?",
    "I think it {will be|will is|will was} a wonderful year. = Creo que será un año maravilloso.",
    "The kids {are going to see|is going to see|are going see} the parade. = Los niños van a ver la cabalgata.",
    "I {won't eat|won't eats|willn't eat} so many sweets. = No comeré tantos dulces.",
    "We {are going to have|is going to have|are going have} roscón for breakfast. = Vamos a desayunar roscón.",
    "I promise I {will call|will calls|will called} you at midnight. = Te prometo que te llamaré a medianoche.",
    "What {are|is|do} you going to ask the Three Kings for? = ¿Qué les vas a pedir a los Reyes?",
    "My New Year's resolution {is|are|be} to speak more English. = Mi propósito de Año Nuevo es hablar más inglés.",
    "We {are going to toast|is going to toast|are going toast} with champagne. = Vamos a brindar con cava.",
    "I {will be|will am|will is} braver this year. = Este año seré más valiente.",
    "{Will|Do|Are} you visit us in the new year? = ¿Nos visitarás en el año nuevo?",
    "Javi {is going to celebrate|are going to celebrate|is going celebrate} in Chicago. = Javi lo va a celebrar en Chicago.",
    "I {am going to find|is going to find|am going find} the bean in the roscón! = ¡Me va a tocar el haba del roscón!",
    "Happy New Year! I {will miss|will misses|will missed} you all. = ¡Feliz Año Nuevo! Os echaré de menos a todos."
  ]
}
],
orden: ["nav_pasado", "nav_presente", "nav_futuro"],
vocab: [
  {tema: "La Navidad", pares: [["Christmas tree", "árbol de Navidad"], ["Christmas Eve", "Nochebuena"], ["present", "regalo"], ["star", "estrella"], ["lights", "luces"], ["carol", "villancico"], ["snowman", "muñeco de nieve"], ["chimney", "chimenea"], ["reindeer", "reno"], ["sleigh", "trineo"]]},
  {tema: "La cena de Navidad", pares: [["turkey", "pavo"], ["grapes", "uvas"], ["cookies", "galletas"], ["champagne", "cava"], ["cinnamon", "canela"], ["chestnuts", "castañas"], ["shrimp", "gambas"], ["dessert", "postre"], ["toast", "brindis"], ["leftovers", "sobras"]]},
  {tema: "Año Nuevo y Reyes", pares: [["New Year's Eve", "Nochevieja"], ["fireworks", "fuegos artificiales"], ["midnight", "medianoche"], ["resolution", "propósito"], ["the Three Kings", "los Reyes Magos"], ["parade", "cabalgata"], ["crown", "corona"], ["wish", "deseo"], ["Happy New Year", "Feliz Año Nuevo"], ["Merry Christmas", "Feliz Navidad"]]},
  {tema: "Adornos y abrigo", pares: [["ornament", "adorno"], ["wreath", "corona de adviento"], ["candle", "vela"], ["ribbon", "lazo"], ["wrapping paper", "papel de regalo"], ["mittens", "manoplas"], ["scarf", "bufanda"], ["snowflake", "copo de nieve"], ["fireplace", "chimenea (hogar)"], ["stocking", "calcetín navideño"]]}
]
};
