// Marisalingo: entrega a la app la siguiente lección y prepara la próxima con Claude.
// POST {} -> { leccion, origen: "nueva" | "repaso" }
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import Anthropic from "npm:@anthropic-ai/sdk";
import { createClient } from "npm:@supabase/supabase-js@2";

const MAX_POR_DIA = 8; // tope de lecciones nuevas generadas al día (controla el coste)
const MODELO = "claude-opus-5-5";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

// Temas de la vida real que le sirven a Marisa (rotan por días)
const TEMAS = [
  "En el aeropuerto: facturar, control de seguridad, puerta de embarque",
  "En el avión y llegando a Chicago: inmigración y aduana",
  "En el hotel o en casa de la familia: presentarse y pedir cosas",
  "En una cafetería: pedir café, desayuno y pagar",
  "En un restaurante: reservar, pedir la comida, la cuenta y la propina",
  "De compras: tallas, precios, probarse ropa, devolver algo",
  "Pedir y entender direcciones por la ciudad",
  "Transporte: taxi, Uber, tren (the L) y autobús en Chicago",
  "La familia: hablar de hijos, nietos y parientes",
  "El tiempo y las estaciones: el frío de Chicago, el verano",
  "En la farmacia o el médico: explicar que algo duele",
  "Hacer turismo: museos, el lago, el río, entradas y horarios",
  "Charlas cortas con vecinos y desconocidos (small talk)",
  "Contar lo que hiciste ayer o el fin de semana",
  "Recuerdos de viajes pasados y vacaciones",
  "La casa y las tareas: cocinar, limpiar, el jardín",
  "Aficiones y tiempo libre: leer, pasear, series, música",
  "Comida y recetas: ingredientes, cantidades, gustos",
  "Hacer planes: quedar, invitar, aceptar y rechazar",
  "Por teléfono y videollamada: frases útiles",
  "Problemas en el viaje: maleta perdida, retraso, pedir ayuda",
  "Fiestas y celebraciones: cumpleaños, Navidad, Thanksgiving",
];

// Gramática según sus apuntes de clase (Verbal Tenses + lista de irregulares)
const GRAMATICA = [
  "Past simple con verbos regulares (-ed): afirmativa, negativa (didn't) y pregunta (Did...?)",
  "Past simple de verbos irregulares de su lista (2ª columna): went, saw, bought, took, made, said...",
  "Past continuous: was/were + verbo -ing (acciones en progreso en el pasado). I was dancing in the disco.",
  "Past simple frente a past continuous: When I was walking, I saw... (acción larga interrumpida)",
  "Present simple: rutinas y hábitos; 3ª persona con -s; don't/doesn't; Do/Does...?",
  "Present continuous: is/am/are + -ing (lo que pasa ahora); negativa y pregunta",
  "Present simple frente a present continuous",
  "Present perfect: have/has + participio (3ª columna). I have lived in Spain. Has she worked?",
  "Present perfect frente a past simple: I have been to Chicago / I went to Chicago last year",
  "Present perfect con ever, never, already, yet, for, since",
  "Will: predicciones, decisiones espontáneas, ofertas y promesas; won't; Will they...?",
  "Be going to: planes e intenciones; I'm not going to; Are you going to...?",
  "Will frente a be going to",
  "Past perfect: had + participio (algo pasó antes que otra cosa en el pasado). When we got there, they had already ordered.",
  "Participios irregulares de su lista (3ª columna): been, done, gone, seen, eaten, written, spoken, taken...",
  "Repaso de tiempos: identificar el tiempo verbal con las 4 preguntas de clase",
];

const SISTEMA = `Eres el profesor de inglés de Marisa, una mujer española de 60 años, dentro de su app de práctica "Marisalingo" (estilo Duolingo, con una Yorkshire Terrier llamada Zarita como mascota).
Marisa lleva 2 años con una profesora particular: nivel A2-B1. En clase está trabajando todos los tiempos verbales (past simple, past continuous, present simple, present continuous, present perfect, will, be going to, y ya empieza el past perfect) y estudia la lista de verbos irregulares con sus tres columnas (infinitive, past simple, past participle).
Su profesora le enseña a analizar cada frase con 4 preguntas: 1. ¿Qué tiempo es? 2. ¿Qué tipo es? 3. ¿Es afirmativa (+), negativa (-) o pregunta (?)? 4. ¿Cómo se formula? Y escribe las fórmulas así: "Suj + HAVE/HAS + VERB (ed / 3ª col.) + Compl", "Suj + WAS/WERE + VERB (-ing) + Compl". Usa ese mismo estilo y esas preguntas en las explicaciones cuando ayuden.
Verbos irregulares de su lista (úsalos mucho): be, become, begin, bite, break, bring, build, burn, buy, catch, choose, come, cost, cut, do, dream, drink, drive, draw, eat, fall, feel, fight, find, fly, forget, freeze, get, give, go, grow, have, hear, hide, hold, keep, know, learn, leave, let, lose, make, mean, meet, pay, put, read, ring, run, say, see, sell, send, sing, sit, sleep, speak, spend, swim, take, teach, tell, think, understand, wear, win, write.
Quiere el inglés para viajar, para visitar a su hijo Javi en Chicago, para defenderse sola, divertirse, mantener la cabeza activa y sentirse orgullosa.

Escribe UNA lección corta (unos 5 minutos) que se hace en el móvil o la tablet tocando botones:
- Explicación de gramática breve, clara y cariñosa EN ESPAÑOL (2 a 4 frases cortas), incluyendo la fórmula al estilo de su profesora, con 3 ejemplos.
- Entre 10 y 12 ejercicios que mezclen tipos. Incluye siempre 1 o 2 ejercicios de verbos irregulares de su lista (pasado o participio) y, a veces, uno de "¿Qué tiempo verbal es?" con las opciones en inglés (Past simple, Present perfect...). Frases cortas (4 a 11 palabras), útiles y de la vida real, con el vocabulario del tema del día.
- Inglés americano natural y correcto. Sin nombres de marcas. Puedes usar a Javi, Chicago, los nietos, etc. para que sea cercano.
- Empieza fácil y sube un poco. Repite varias veces las estructuras del día.
- Si se te dan fallos recientes, incluye 2 o 3 ejercicios que los repasen.

Tipos de ejercicio y cómo rellenar los campos (los que no se usan van como "" o []):
- "elegir": texto = pregunta en español o en inglés; opciones = 3 o 4 respuestas; respuesta = la correcta (idéntica a una de las opciones).
- "huecos": texto = frase en inglés con "___" en el hueco; opciones = 3 o 4 palabras; respuesta = la correcta (idéntica a una de las opciones); traduccion_es = la frase completa en español.
- "construir": texto = frase en español; respuesta = traducción en inglés; opciones = 2 a 4 palabras inglesas de distracción que NO estén en la respuesta.
- "ordenar": texto = frase en español; respuesta = frase en inglés (Marisa ordena sus palabras); opciones = [].
- "escuchar": respuesta = frase en inglés que la app leerá en voz alta; texto = ""; opciones = 2 o 3 palabras de distracción; traduccion_es = su traducción.
- "emparejar": pares = 5 parejas {en, es} de palabras o expresiones cortas (inglés y español); en ejercicios de irregulares también vale infinitivo y pasado o participio (en = "go", es = "went"); texto = instrucción corta en español (p. ej. "Une cada verbo con su pasado"); respuesta = "".
- "hablar": respuesta = frase en inglés para repetir en voz alta; traduccion_es = su traducción.
En "construir", "ordenar" y "escuchar" la respuesta se forma con fichas de palabras: no uses comas ni signos raros; solo el punto o la interrogación final; contracciones solo si son naturales (I'm, didn't).
Incluye al menos: 2 "construir", 1 "ordenar", 1 "escuchar", 1 "emparejar", 1 "hablar", 2 "huecos" y 1 "elegir".
pista_es: 1 frase en español que explica la respuesta (se ve tras contestar). Breve.
animo_es: un mensaje final de 1 o 2 frases en español, cariñoso y concreto sobre lo practicado, dirigido a Marisa (tutéala). Varía el estilo.`;

const ESQUEMA = {
  type: "object",
  additionalProperties: false,
  required: ["titulo", "emoji", "tema", "gramatica", "ejercicios", "animo_es"],
  properties: {
    titulo: { type: "string", description: "Título corto en español, máx. 5 palabras" },
    emoji: { type: "string" },
    tema: { type: "string" },
    gramatica: {
      type: "object",
      additionalProperties: false,
      required: ["titulo", "explicacion_es", "ejemplos"],
      properties: {
        titulo: { type: "string" },
        explicacion_es: { type: "string" },
        ejemplos: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            required: ["en", "es"],
            properties: { en: { type: "string" }, es: { type: "string" } },
          },
        },
      },
    },
    ejercicios: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["tipo", "texto", "respuesta", "opciones", "pares", "traduccion_es", "pista_es"],
        properties: {
          tipo: { type: "string", enum: ["elegir", "huecos", "construir", "ordenar", "escuchar", "emparejar", "hablar"] },
          texto: { type: "string" },
          respuesta: { type: "string" },
          opciones: { type: "array", items: { type: "string" } },
          pares: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["en", "es"],
              properties: { en: { type: "string" }, es: { type: "string" } },
            },
          },
          traduccion_es: { type: "string" },
          pista_es: { type: "string" },
        },
      },
    },
    animo_es: { type: "string" },
  },
};

function hoyMadrid(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
}

function diaDelAno(fecha: string): number {
  const d = new Date(fecha + "T12:00:00Z");
  return Math.floor((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 1)) / 86400000);
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();

// Arregla y descarta lo que la app no puede mostrar bien
function limpiar(l: any) {
  const ok: any[] = [];
  for (const e of l.ejercicios ?? []) {
    e.opciones = (e.opciones ?? []).map((o: string) => String(o).trim()).filter(Boolean);
    if (e.tipo === "elegir" || e.tipo === "huecos") {
      if (!e.opciones.some((o: string) => norm(o) === norm(e.respuesta))) e.opciones.push(e.respuesta);
      if (e.opciones.length < 2) continue;
    }
    if (e.tipo === "huecos" && !e.texto.includes("___")) continue;
    if (e.tipo === "emparejar" && (e.pares ?? []).length < 3) continue;
    if (["construir", "ordenar", "escuchar", "hablar"].includes(e.tipo)) {
      if (!norm(e.respuesta)) continue;
      const enRespuesta = new Set(norm(e.respuesta).split(" "));
      e.opciones = e.opciones.filter((o: string) => !enRespuesta.has(norm(o)));
    }
    ok.push(e);
  }
  l.ejercicios = ok;
  return l;
}

async function generar(): Promise<boolean> {
  const fecha = hoyMadrid();
  const { count } = await db.from("marisa_lecciones").select("id", { count: "exact", head: true }).eq("fecha", fecha);
  if ((count ?? 0) >= MAX_POR_DIA) return false;

  const { data: prog } = await db.from("marisa_progreso").select("data").eq("id", "marisa").maybeSingle();
  const p: any = prog?.data ?? {};
  const hechas: any[] = Array.isArray(p.lessons) ? p.lessons : [];
  const fallos: any[] = Array.isArray(p.errors) ? p.errors.slice(-12) : [];
  const { data: recientes } = await db.from("marisa_lecciones").select("titulo, contenido->>tema").order("id", { ascending: false }).limit(8);

  const n = diaDelAno(fecha);
  const k = count ?? 0;
  const tema = TEMAS[(n * 2 + k) % TEMAS.length];
  const gram = GRAMATICA[(n + k) % GRAMATICA.length];

  const contexto = [
    `Tema del día: ${tema}`,
    `Gramática de esta lección: ${gram}`,
    `Lecciones que ha completado en total: ${hechas.length}`,
    recientes?.length ? `Lecciones recientes (no repitas título ni frases): ${recientes.map((r: any) => r.titulo).join(" | ")}` : "",
    fallos.length
      ? `Fallos recientes de Marisa para repasar:\n${fallos.map((f: any) => `- ${f.q ?? ""} → correcto: ${f.a ?? ""}`).join("\n")}`
      : "Aún no hay fallos registrados.",
  ].filter(Boolean).join("\n");

  const client = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") });
  const peticion: any = {
    model: MODELO,
    max_tokens: 16000,
    output_config: { effort: "low", format: { type: "json_schema", schema: ESQUEMA } },
    system: SISTEMA,
    messages: [{ role: "user", content: contexto }],
  };
  let resp: any;
  try {
    resp = await client.beta.messages.create({ ...peticion, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" });
  } catch (err) {
    if (err instanceof Anthropic.BadRequestError) resp = await client.messages.create(peticion);
    else throw err;
  }
  if (resp.stop_reason !== "end_turn") throw new Error("Respuesta incompleta: " + resp.stop_reason);
  const texto = resp.content.filter((b: any) => b.type === "text").map((b: any) => b.text).join("");
  const leccion = limpiar(JSON.parse(texto));
  if (leccion.ejercicios.length < 6) throw new Error("Lección con pocos ejercicios");

  await db.from("marisa_lecciones").insert({ fecha, titulo: leccion.titulo, contenido: leccion, modelo: resp.model });
  return true;
}

async function siguientePendiente() {
  const { data } = await db.from("marisa_lecciones").select("id, contenido").is("usada_at", null).order("id").limit(1).maybeSingle();
  if (!data) return null;
  await db.from("marisa_lecciones").update({ usada_at: new Date().toISOString() }).eq("id", data.id);
  return { ...data.contenido, id: "ia-" + data.id };
}

async function repasoAntiguo() {
  const { data } = await db.from("marisa_lecciones").select("id, contenido").not("usada_at", "is", null).order("id", { ascending: false }).limit(30);
  if (!data?.length) return null;
  const r = data[Math.floor(Math.random() * data.length)];
  return { ...r.contenido, id: "ia-" + r.id + "-r" + Date.now() };
}

async function prepararSiguiente() {
  const { count } = await db.from("marisa_lecciones").select("id", { count: "exact", head: true }).is("usada_at", null);
  if ((count ?? 0) >= 1) return;
  try { await generar(); } catch (e) { console.error("No se pudo preparar la siguiente:", e); }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

  if (!Deno.env.get("ANTHROPIC_API_KEY")) return json({ error: "falta_clave" }, 503);

  try {
    let leccion = await siguientePendiente();
    let origen = "nueva";
    if (!leccion) {
      try {
        if (await generar()) leccion = await siguientePendiente();
      } catch (e) {
        console.error("Error generando:", e);
      }
    }
    if (!leccion) {
      leccion = await repasoAntiguo();
      origen = "repaso";
    }
    // Deja la próxima lista mientras Marisa hace esta
    EdgeRuntime.waitUntil(prepararSiguiente());
    if (!leccion) return json({ error: "sin_leccion" }, 503);
    return json({ leccion, origen });
  } catch (e) {
    console.error(e);
    return json({ error: "fallo" }, 500);
  }
});
