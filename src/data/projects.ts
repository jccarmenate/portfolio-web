import type { ImageMetadata } from 'astro';
import type { SvgComponent } from 'astro/types';
import type { Localized } from '../i18n/ui';

import techRagCover from '../assets/projects/tech-rag.png';
import multiagentCover from '../assets/projects/multiagent-code-generator.png';
import guildworkCover from '../assets/projects/guildwork.png';
import matcomGuardCover from '../assets/projects/matcom-guard.png';
import populationCover from '../assets/projects/population-simulation.png';
import hexarenaCover from '../assets/projects/hexarena.svg';
import hulkIdeCover from '../assets/projects/hulk-ide.png';
import captivePortalDiagram from '../assets/diagrams/captive-portal.svg';
import linkChatDiagram from '../assets/diagrams/link-chat.svg';
import multiagentGraph from '../assets/diagrams/multiagent-graph.svg';
import techRagArch from '../assets/diagrams/tech-rag-arch.svg';
import multiagentDashboard from '../assets/projects/gallery/multiagent-dashboard.png';
import multiagentLogs from '../assets/projects/gallery/multiagent-logs.png';
import techRagResults from '../assets/projects/gallery/tech-rag-results.png';
import techRagAnswer from '../assets/projects/gallery/tech-rag-answer.png';
import guildworkProjectDetail from '../assets/projects/gallery/guildwork-project-detail.png';
import guildworkTeam from '../assets/projects/gallery/guildwork-team.png';
import guildworkAnalytics from '../assets/projects/gallery/guildwork-analytics.png';
import relayCover from '../assets/projects/relay.png';
import relayCollab from '../assets/projects/gallery/relay-collab.png';
import relayGraph from '../assets/projects/gallery/relay-graph.png';
import relaySheet from '../assets/projects/gallery/relay-sheet.png';
import relayCalendar from '../assets/projects/gallery/relay-calendar.png';
import docdriftDiagram from '../assets/diagrams/docdrift.svg';

/**
 * What the preview window shows. Screenshots are real captures from each
 * repo's README; diagrams are drawn from the README's own architecture notes
 * and are labelled as such, so nothing pretends to be a UI it isn't.
 */
export type ProjectCover =
  | { kind: 'screenshot'; src: ImageMetadata; alt: Localized }
  | { kind: 'vector'; src: ImageMetadata; alt: Localized }
  | { kind: 'diagram'; src: SvgComponent; alt: Localized };

export interface ProjectImage {
  src: ImageMetadata;
  alt: Localized;
  caption: Localized;
}

export interface CaseStudy {
  description: Localized;
  problem: Localized;
  architecture: Localized;
  diagram?: { src: SvgComponent; alt: Localized };
  table?: { caption: Localized; head: Localized<string[]>; rows: Localized<string[][]> };
  decisions: { title: Localized; body: Localized }[];
  validation: Localized<string[]>;
  gallery: ProjectImage[];
}

export interface Project {
  slug: string;
  title: string;
  /** `owner/name` on GitHub. */
  repo: string;
  /** One line for cards: what it is and what it's for (≤110 chars). */
  summary: Localized;
  /** Shown on wide featured cards. */
  highlights?: Localized<string[]>;
  stack: string[];
  featured?: boolean;
  /** Team size, when it wasn't a solo project. */
  team?: number;
  demo?: string;
  cover: ProjectCover;
  caseStudy?: CaseStudy;
}

export const repoUrl = (project: Project) => `https://github.com/${project.repo}`;

export const projects: Project[] = [
  {
    slug: 'multiagent-code-generator',
    title: 'Multiagent Code Generator',
    repo: 'jccarmenate/multiagent-code-generator',
    featured: true,
    summary: {
      es: 'Convierte una especificación en una app full-stack: 8 agentes LangGraph que se autocorrigen en un sandbox.',
      en: 'Turns a written spec into a full-stack app with 8 LangGraph agents that fix their own errors in a sandbox.',
    },
    highlights: {
      es: [
        'Sandbox Docker sin red, sin root y sin socket de Docker, con límites de CPU y memoria.',
        'Autocorrección ante fallos reales de pytest/build, acotada por circuit breaker y tope de iteraciones.',
        'Panel en vivo por WebSocket; depurado con ejecuciones reales de extremo a extremo.',
      ],
      en: [
        'Docker sandbox with no network, no root and no Docker socket, plus CPU and memory limits.',
        'Self-correction on real pytest/build failures, bounded by a circuit breaker and an iteration cap.',
        'Live WebSocket dashboard; debugged with real end-to-end runs.',
      ],
    },
    stack: ['Python', 'LangGraph', 'FastAPI', 'Docker', 'React', 'WebSockets'],
    cover: {
      kind: 'screenshot',
      src: multiagentCover,
      alt: {
        es: 'Panel en vivo del generador multiagente: ejecución SUCCEEDED, agentes en estado DONE y logs del sandbox.',
        en: 'Live dashboard of the multi-agent generator: a SUCCEEDED run, agents marked DONE, and sandbox logs.',
      },
    },
    caseStudy: {
      description: {
        es: 'Multiagent Code Generator: 8 agentes LangGraph convierten una especificación en una app FastAPI + React, la prueban en Docker aislado y se autocorrigen.',
        en: 'Multiagent Code Generator: 8 LangGraph agents turn a spec into a FastAPI + React app, test it in an isolated Docker sandbox and fix their own errors.',
      },
      problem: {
        es: 'Generar una app full-stack (FastAPI + React) desde una especificación en lenguaje natural no basta: el código que escribe un LLM hay que ejecutarlo y probarlo de verdad, sin poner en riesgo la máquina, y corregirlo hasta que pase. Además, el proceso debía verse en directo.',
        en: "Generating a full-stack app (FastAPI + React) from a natural-language spec isn't enough: LLM-written code has to be actually run and tested, without putting the host at risk, and fixed until it passes. The process also had to be visible live.",
      },
      architecture: {
        es: 'Un grafo de LangGraph reparte el trabajo entre 8 agentes: spec_analyst, architect, db_designer, backend_coder, frontend_coder, test_writer, docker_executor (no es un LLM: ejecuta pytest y npm run build en contenedores aislados) y reviewer, que decide qué agente reintenta. Cada evento se guarda en SQLite y se emite por WebSocket a un panel React que reproduce el historial al reconectar.',
        en: 'A LangGraph graph splits the work across 8 agents: spec_analyst, architect, db_designer, backend_coder, frontend_coder, test_writer, docker_executor (not an LLM: it runs pytest and npm run build in isolated containers) and reviewer, which decides which agent retries. Every event is stored in SQLite and streamed over WebSocket to a React dashboard that replays history on reconnect.',
      },
      diagram: {
        src: multiagentGraph,
        alt: {
          es: 'Grafo de agentes: seis agentes en cadena, docker_executor, reviewer con reintentos y finalización.',
          en: 'Agent graph: six chained agents, docker_executor, reviewer with retries, and finalization.',
        },
      },
      decisions: [
        {
          title: { es: 'Grafo explícito, no un supervisor libre', en: 'Explicit graph, not a free-form supervisor' },
          body: {
            es: 'Casi lineal y con un bucle de corrección acotado, para que el comportamiento sea predecible en una demo en vivo.',
            en: 'Mostly linear with a bounded correction loop, so behavior stays predictable in a live demo.',
          },
        },
        {
          title: { es: 'Un único contrato', en: 'A single contract' },
          body: {
            es: 'El architect produce un ArchitecturePlan (rutas y formas de datos) que leen tanto backend como frontend. Los coders rellenan un esqueleto fijo y nunca inventan la estructura.',
            en: 'The architect produces an ArchitecturePlan (routes and data shapes) that both backend and frontend read. Coders fill a fixed skeleton and never invent the structure.',
          },
        },
        {
          title: { es: 'Sandbox endurecido', en: 'Hardened sandbox' },
          body: {
            es: 'Contenedores hermanos, no Docker-in-Docker: el código generado nunca ve el socket de Docker. Imágenes precompiladas que elige el proyecto, nunca el LLM, network_mode=none, límites de CPU, memoria y procesos, usuario no root, cap_drop=ALL y un reaper que elimina contenedores huérfanos.',
            en: 'Sibling containers, not Docker-in-Docker: generated code never sees the Docker socket. Pre-built images chosen by the project (never by the LLM), network_mode=none, CPU, memory and process limits, a non-root user, cap_drop=ALL and a reaper that removes orphaned containers.',
          },
        },
        {
          title: { es: 'Bucle con frenos', en: 'A loop with brakes' },
          body: {
            es: 'Un circuit breaker corta cuando reaparece el mismo fallo (mismo objetivo de arreglo y misma firma de error) y MAX_ITERATIONS (4 por defecto) pone el tope. Que la salud del backend va primero lo impone el código, no el modelo.',
            en: 'A circuit breaker stops when the same failure (same fix target and error signature) recurs, and MAX_ITERATIONS (default 4) caps it. Backend health taking priority is enforced in code, not left to the model.',
          },
        },
      ],
      validation: {
        es: [
          'Tests de routing, reviewer y prompts, más CI separada para backend y frontend.',
          'Test de integración del WebSocket: al conectar reproduce el historial guardado, en orden.',
          'Ejecuciones reales de extremo a extremo hasta llegar a succeeded con ambos sandboxes en verde.',
          'Esas ejecuciones destaparon bugs que los tests con stubs no veían (rutas duplicadas /api/api, un reviewer que nunca devolvía el fallo al backend, tests que asumían CRUD inexistente). Los de enrutado y del reviewer quedaron con test de regresión; los arreglos de prompts fueron cambios de prompt sin test automático.',
        ],
        en: [
          'Routing, reviewer and prompt tests, plus separate backend and frontend CI.',
          'WebSocket integration test: on connect it replays the stored history in order.',
          'Real end-to-end runs until reaching succeeded with both sandboxes green.',
          "Those runs exposed bugs stubbed tests missed (doubled /api/api routes, a reviewer that never routed back to the backend, tests assuming CRUD that didn't exist). The routing and reviewer bugs got regression tests; the prompt fixes were prompt changes with no automated test.",
        ],
      },
      gallery: [
        {
          src: multiagentDashboard,
          alt: {
            es: 'Panel completo: grafo de agentes, logs, árbol de archivos generados y resultados de tests.',
            en: 'Full dashboard: agent graph, logs, generated file tree and test results.',
          },
          caption: {
            es: 'Ejecución real sin editar con un modelo local (Ollama, qwen2.5-coder:7b): el bucle de autocorrección detectó y corrigió un bug real del backend.',
            en: 'A real, unedited run on a local model (Ollama, qwen2.5-coder:7b): the self-correction loop caught and fixed a real backend bug.',
          },
        },
        {
          src: multiagentLogs,
          alt: {
            es: 'Logs de la iteración 1 con el diagnóstico del reviewer, los tests de backend y el build de frontend superados.',
            en: "Iteration 1 logs with the reviewer's diagnosis, passing backend tests and frontend build.",
          },
          caption: {
            es: 'El reviewer diagnostica el fallo, backend_coder reescribe los archivos y el sandbox confirma: tests superados y build correcto.',
            en: 'The reviewer diagnoses the failure, backend_coder rewrites the files, and the sandbox confirms: tests passed, build OK.',
          },
        },
      ],
    },
  },
  {
    slug: 'relay',
    title: 'Relay',
    repo: 'jccarmenate/live-cooperating-dashboard',
    featured: true,
    summary: {
      es: 'Pizarra colaborativa en tiempo real sobre CRDTs y Durable Objects: tablero, hojas, grafos y calendario.',
      en: 'Real-time collaborative whiteboard on CRDTs and Durable Objects: boards, sheets, graphs and calendars.',
    },
    highlights: {
      es: [
        'Convergencia probada con tests basados en propiedades: tres réplicas, comandos concurrentes en desorden, mismo estado.',
        'Sin cuentas: enlaces con clave HMAC de edición o lectura, validada en el servidor.',
        '1.000+ tests unitarios y de integración y 66 escenarios Playwright con varios navegadores.',
      ],
      en: [
        'Convergence tested with property-based tests: three replicas, concurrent commands in random order, same state.',
        'No accounts: room links carry an HMAC edit or view key, enforced on the server.',
        '1,000+ unit and integration tests and 66 multi-browser Playwright scenarios.',
      ],
    },
    stack: ['TypeScript', 'Yjs', 'Cloudflare Workers', 'Next.js', 'Playwright'],
    cover: {
      kind: 'screenshot',
      src: relayCover,
      alt: {
        es: 'Pizarra de Relay con una retrospectiva de sprint, notas adhesivas y el cursor de otro usuario en vivo.',
        en: "Relay board with a sprint retrospective, sticky notes and another user's live cursor.",
      },
    },
    caseStudy: {
      description: {
        es: 'Relay: pizarra colaborativa en tiempo real con CRDTs sobre Cloudflare Durable Objects, convergencia probada con tests de propiedades y 66 escenarios Playwright.',
        en: 'Relay: a real-time collaborative whiteboard with CRDTs on Cloudflare Durable Objects, convergence proven by property tests and 66 Playwright scenarios.',
      },
      problem: {
        es: 'Varias personas editando el mismo lienzo a la vez, sin crear cuentas, sin que las ediciones concurrentes se pisen y sin que un cliente hostil pueda estropear la sala. Además tenía que caber en planes gratuitos, sin tarjeta.',
        en: 'Several people editing the same canvas at once, with no accounts, without concurrent edits clobbering each other and without a hostile client being able to wreck the room. It also had to fit in free plans, with no credit card.',
      },
      architecture: {
        es: 'El documento es un CRDT (Yjs) y todo lo demás es una función pura de él. Un paquete central independiente de la plataforma contiene el esquema, los comandos, la máquina de estados de las herramientas, las fórmulas, los algoritmos de grafos y el calendario. Un Worker de Cloudflare comprueba la clave y enruta a un Durable Object por sala, que sincroniza por WebSocket y guarda el estado en SQLite. El cliente Next.js renderiza en un SVG propio y conserva una copia en IndexedDB.',
        en: 'The document is a CRDT (Yjs) and everything else is a pure function of it. A platform-neutral core package holds the schema, commands, tool state machine, formulas, graph algorithms and calendar. A Cloudflare Worker checks the key and routes to one Durable Object per room, which syncs over WebSocket and persists to SQLite. The Next.js client renders with a hand-written SVG renderer and keeps a copy in IndexedDB.',
      },
      decisions: [
        {
          title: { es: 'Una sola vía de escritura', en: 'A single write path' },
          body: {
            es: 'Cada cambio es un comando tipado dentro de una transacción Yjs con un origen. Se prueba sin React y decide qué alcanza el deshacer, que es por usuario.',
            en: 'Every change is a typed command inside a Yjs transaction tagged with an origin. It is testable without React and decides exactly what per-user undo can reach.',
          },
        },
        {
          title: { es: 'Normalizar al leer', en: 'Normalize on read' },
          body: {
            es: 'Conectores huérfanos, padres borrados o empates de orden se resuelven al leer el documento, así que ninguna réplica tiene que reparar nada.',
            en: 'Orphaned connectors, deleted parents and ordering ties are resolved when the document is read, so no replica ever has to repair anything.',
          },
        },
        {
          title: { es: 'Desconfiar del cliente', en: 'Distrust the client' },
          body: {
            es: 'La sala inspecciona cada mensaje antes de aplicarlo: la presencia pertenece a la conexión que la reclamó, hay límites de tamaño y un token bucket por conexión.',
            en: 'The room inspects every frame before applying it: presence belongs to the connection that claimed it, with size caps and a per-connection token bucket.',
          },
        },
        {
          title: { es: 'Hibernar sin perder la presencia', en: 'Hibernate without losing presence' },
          body: {
            es: 'La sala se duerme cuando nadie habla y se reconstruye desde lo que cada WebSocket lleva adjunto, así que una sala inactiva no consume cuota.',
            en: 'The room sleeps when nobody speaks and rebuilds from what each WebSocket carries as an attachment, so an idle room uses no quota.',
          },
        },
      ],
      validation: {
        es: [
          '1.000+ tests unitarios, de propiedades y de integración; los del servidor corren contra wrangler dev real.',
          'Convergencia con fast-check sobre tres réplicas; la CI nocturna ejecuta 10.000 casos.',
          '66 escenarios Playwright con navegadores independientes, incluidos móvil táctil y tablet.',
          'El despliegue está preparado (cabeceras, páginas de error y guía) pero aún sin publicar.',
        ],
        en: [
          '1,000+ unit, property and integration tests; the server ones run against a real wrangler dev.',
          'fast-check convergence tests over three replicas; the nightly CI run executes 10,000 cases.',
          '66 Playwright scenarios with independent browsers, including touch phone and tablet.',
          'Deployment is prepared (headers, error pages and guide) but not published yet.',
        ],
      },
      gallery: [
        {
          src: relayCollab,
          alt: {
            es: 'Dos vistas de la misma sala de Relay, cada una con el cursor de la otra persona.',
            en: "Two views of the same Relay room, each showing the other person's cursor.",
          },
          caption: {
            es: 'Dos usuarios anónimos en la misma sala: notas y cursores se sincronizan en vivo.',
            en: 'Two anonymous users in one room: notes and cursors sync live.',
          },
        },
        {
          src: relaySheet,
          alt: {
            es: 'Página de hoja de cálculo compartida vista por dos usuarios, con el rango seleccionado del otro marcado.',
            en: "A shared spreadsheet page seen by two users, with the peer's selected range outlined.",
          },
          caption: {
            es: 'Hojas de cálculo con motor de fórmulas propio; se ve qué celda tiene seleccionada cada persona.',
            en: 'Spreadsheet pages with a hand-written formula engine; you see which cell each person has selected.',
          },
        },
        {
          src: relayGraph,
          alt: {
            es: 'Grafo de tres nodos con el panel de algoritmos y la ruta más corta A → B → C de coste 5.',
            en: 'A three-node graph with the algorithms panel and the shortest path A → B → C, cost 5.',
          },
          caption: {
            es: 'La ruta más corta (Dijkstra) se pinta solo para quien la ejecuta: el resultado no se sincroniza.',
            en: 'The shortest path (Dijkstra) is drawn only for whoever ran it: the result is never synced.',
          },
        },
        {
          src: relayCalendar,
          alt: {
            es: 'Calendario compartido: el editor de un evento semanal a las 09:00 y la vista mensual de otra persona.',
            en: "A shared calendar: the editor for a weekly 09:00 event and another person's month view.",
          },
          caption: {
            es: 'Un standup semanal a las 09:00 en Madrid aparece a las 03:00 en La Habana, con confirmaciones en vivo.',
            en: 'A weekly 09:00 standup in Madrid shows at 03:00 in Havana, with live RSVPs.',
          },
        },
      ],
    },
  },
  {
    slug: 'tech-rag',
    title: 'Tech RAG',
    repo: 'jccarmenate/tech-rag-information-retrieval-system',
    featured: true,
    summary: {
      es: 'Buscador RAG con índice invertido y red bayesiana propios: cita sus fuentes y se evalúa con métricas IR.',
      en: 'RAG search engine with its own inverted index and Bayesian network: cites sources, evaluated with IR metrics.',
    },
    highlights: {
      es: [
        'Red de inferencia bayesiana (Turtle & Croft) e índice invertido propios, más búsqueda vectorial en ChromaDB; el RAG une los resultados de ambos.',
        'Evaluado con P@k, MAP, MRR y nDCG sobre qrels propios congelados (15 consultas, corpus de 22 documentos).',
        '120+ tests y CI del frontend en GitHub Actions; proveedor de LLM intercambiable (Ollama o Claude).',
      ],
      en: [
        'Custom Bayesian inference network (Turtle & Croft) and inverted index, plus ChromaDB vector search; the RAG pipeline merges both result sets.',
        'Evaluated with P@k, MAP, MRR and nDCG on frozen custom qrels (15 queries, 22-document corpus).',
        '120+ tests and frontend CI on GitHub Actions; swappable LLM provider (Ollama or Claude).',
      ],
    },
    stack: ['Python', 'FastAPI', 'ChromaDB', 'React', 'Docker'],
    cover: {
      kind: 'screenshot',
      src: techRagCover,
      alt: {
        es: 'Interfaz de Tech RAG: búsqueda con el modelo «Bayesian Inference Network», respuesta RAG con citas numeradas y recomendaciones.',
        en: 'Tech RAG interface: a query using the Bayesian Inference Network model, a RAG answer with numbered citations, and recommendations.',
      },
    },
    caseStudy: {
      description: {
        es: 'Tech RAG: buscador RAG hecho desde cero con red de inferencia bayesiana, ChromaDB y respuestas con citas. Evaluado con MAP y nDCG; 120+ tests.',
        en: 'Tech RAG: a RAG search engine built from scratch with a Bayesian inference network, ChromaDB and cited answers. Evaluated with MAP and nDCG; 120+ tests.',
      },
      problem: {
        es: 'Responder preguntas técnicas con información actual de GitHub, Hacker News, StackExchange, Dev.to y arXiv, citando sus fuentes. Es un proyecto personal para construir desde cero cada módulo de un sistema de recuperación de información (adquisición, indexado, recuperación, ranking, RAG y evaluación) sin frameworks de orquestación.',
        en: 'Answer technical questions with current information from GitHub, Hacker News, StackExchange, Dev.to and arXiv, citing its sources. A personal project to build every module of an information retrieval system (acquisition, indexing, retrieval, ranking, RAG and evaluation) from scratch, with no orchestration framework.',
      },
      architecture: {
        es: 'Conectores a 5 APIs, refrescados con APScheduler, alimentan SQLite, un índice invertido propio con TF-IDF y ChromaDB con embeddings. Dos recuperadores (una red de inferencia bayesiana y uno vectorial) alimentan un ranker (relevancia, recencia, autoridad y feedback) y el pipeline RAG, que genera respuestas citadas con Ollama o Anthropic. FastAPI expone la API y una SPA en React (servida por nginx) la consume; CLIP añade búsqueda de imágenes.',
        en: 'Connectors to 5 APIs, refreshed with APScheduler, feed SQLite, a custom TF-IDF inverted index and ChromaDB embeddings. Two retrievers (a Bayesian inference network and a vector one) feed a ranker (relevance, recency, authority and feedback) and the RAG pipeline, which generates cited answers with Ollama or Anthropic. FastAPI exposes the API and a React SPA (served by nginx) consumes it; CLIP adds image search.',
      },
      diagram: {
        src: techRagArch,
        alt: {
          es: 'Arquitectura: 5 fuentes, índice invertido y ChromaDB, red de inferencia bayesiana y recuperador vectorial, RAG y ranker, FastAPI y React.',
          en: 'Architecture: 5 sources, inverted index and ChromaDB, Bayesian inference network and vector retriever, RAG and ranker, FastAPI and React.',
        },
      },
      decisions: [
        {
          title: { es: 'Un recuperador no trivial', en: 'A non-trivial retriever' },
          body: {
            es: 'Una red de inferencia bayesiana (Turtle & Croft, 1991) con noisy-OR sobre nodos documento → término → consulta, seleccionable junto a la búsqueda vectorial.',
            en: 'A Bayesian inference network (Turtle & Croft, 1991) with noisy-OR over document → term → query nodes, selectable alongside vector search.',
          },
        },
        {
          title: { es: 'LLM intercambiable sin tocar código', en: 'Swappable LLM without code changes' },
          body: {
            es: 'Usa Ollama en local por defecto (coste cero) y Anthropic si existe ANTHROPIC_API_KEY.',
            en: 'Local Ollama by default (zero cost), Anthropic when ANTHROPIC_API_KEY is set.',
          },
        },
        {
          title: { es: 'Si el corpus se queda corto, busca en la web', en: 'Web search when the corpus falls short' },
          body: {
            es: 'Detecta insuficiencia por volumen, calidad o cobertura, consulta DuckDuckGo e indexa lo encontrado para futuras consultas.',
            en: 'Detects insufficiency by volume, quality or coverage, queries DuckDuckGo and indexes the results for future queries.',
          },
        },
        {
          title: { es: 'Evaluación reproducible', en: 'Reproducible evaluation' },
          body: {
            es: 'Las métricas se calculan sobre un corpus y unos qrels propios congelados, independientes del corpus vivo.',
            en: 'Metrics run against a frozen custom corpus and qrels, independent of the live corpus.',
          },
        },
      ],
      validation: {
        es: [
          'Precision@k, Recall@k, MAP, MRR y nDCG (scripts/evaluate.py o POST /api/evaluation/run) sobre 15 consultas y un corpus de 22 documentos, solo para el recuperador bayesiano.',
          'Módulo de fidelidad del RAG con LLM-as-judge, implementado y con tests (aún no integrado en scripts/evaluate.py).',
          'Más de 120 tests en pytest; Vitest y Testing Library en el frontend.',
          'CI en GitHub Actions para el frontend (lint, tipos y tests).',
        ],
        en: [
          'Precision@k, Recall@k, MAP, MRR and nDCG (scripts/evaluate.py or POST /api/evaluation/run) over 15 queries and a 22-document corpus, for the Bayesian retriever only.',
          'RAG-faithfulness module using an LLM judge: implemented and unit-tested, not yet wired into scripts/evaluate.py.',
          '120+ pytest tests; Vitest and Testing Library on the frontend.',
          'GitHub Actions CI for the frontend (lint, types and tests).',
        ],
      },
      gallery: [
        {
          src: techRagResults,
          alt: {
            es: 'Resultados rankeados de arXiv con porcentaje de coincidencia, barra de relevancia y botones de voto.',
            en: 'Ranked arXiv results with match percentage, relevance bar and vote buttons.',
          },
          caption: {
            es: 'Cada resultado muestra su puntuación; los votos realimentan el ranking y las recomendaciones.',
            en: 'Each result shows its score; votes feed back into ranking and recommendations.',
          },
        },
        {
          src: techRagAnswer,
          alt: {
            es: 'Panel de respuesta RAG con citas numeradas y la lista de fuentes enlazadas.',
            en: 'RAG answer panel with numbered citations and the linked source list.',
          },
          caption: {
            es: 'La respuesta enlaza sus fuentes con citas numeradas; el prompt le pide avisar cuando no cubren la pregunta.',
            en: "The answer links its sources with numbered citations; the prompt asks it to say when they don't cover the question.",
          },
        },
      ],
    },
  },
  {
    slug: 'guildwork',
    title: 'GuildWork',
    repo: 'jccarmenate/GuildWork',
    featured: true,
    summary: {
      es: 'Gestor de proyectos con 3 roles, permisos comprobados en el servidor y JWT con rotación y detección de reuso.',
      en: 'Project manager with 3 roles, server-enforced permissions and JWT auth with rotation and reuse detection.',
    },
    highlights: {
      es: [
        'Access token de 15 min en memoria y refresh de 30 días en cookie httpOnly, guardado solo como hash SHA-256.',
        'Reutilizar un refresh token revoca todas las sesiones del usuario.',
        'Matriz de permisos cubierta por tests; 404 en vez de 403 en el detalle de proyecto, para no revelar qué existe.',
      ],
      en: [
        '15-minute in-memory access token and 30-day httpOnly refresh cookie, stored only as a SHA-256 hash.',
        "Reusing a refresh token revokes all of the user's sessions.",
        "Permission matrix covered by tests; 404 instead of 403 on project detail, so it doesn't reveal what exists.",
      ],
    },
    stack: ['TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'React'],
    cover: {
      kind: 'screenshot',
      src: guildworkCover,
      alt: {
        es: 'Dashboard de GuildWork con indicadores y gráfico de bugs por severidad (datos de demostración).',
        en: 'GuildWork dashboard with KPIs and a bugs-by-severity chart (demo data).',
      },
    },
    caseStudy: {
      description: {
        es: 'GuildWork: gestor de proyectos con 3 roles, permisos en el servidor cubiertos por tests, access JWT y refresh opaco rotativo con detección de reuso.',
        en: 'GuildWork: project manager with 3 roles, server-enforced permissions covered by tests, access JWT plus rotating opaque refresh token with reuse detection.',
      },
      problem: {
        es: 'Gestor de proyectos modelado sobre una consultora de software (proyecto personal, con datos de demostración): Admins y PMs llevan clientes, proyectos y bugs, y cada Developer solo ve lo que tiene asignado. El foco es la seguridad: que robar un token sirva de poco, que las sesiones se puedan revocar y que los permisos se apliquen en el servidor.',
        en: "A project manager modelled on a software consultancy (a personal project with demo data): Admins and PMs run clients, projects and bugs, while each Developer only sees what they're assigned. The focus is security: a stolen token should be worth little, sessions must be revocable, and permissions enforced server-side.",
      },
      architecture: {
        es: 'Monorepo con npm workspaces. El backend usa Express + TypeScript y PostgreSQL vía Prisma, con handlers finos, módulos de auth y autorización testables por separado y validación con zod. El frontend usa React + Vite, TanStack Query y Recharts; su wrapper de fetch captura un 401, hace un refresco silencioso por cookie y repite la petición una sola vez. Incluye auditoría, informes PDF y emails.',
        en: 'npm-workspaces monorepo. The backend uses Express + TypeScript and PostgreSQL via Prisma, with thin handlers, independently testable auth and authorization modules, and zod validation. The frontend uses React + Vite, TanStack Query and Recharts; its fetch wrapper catches a 401, silently refreshes via cookie and replays the request exactly once. Includes an audit log, PDF reports and emails.',
      },
      table: {
        caption: {
          es: 'Extracto de la matriz de autorización (se aplica en el servidor)',
          en: 'Excerpt of the authorization matrix (enforced server-side)',
        },
        head: {
          es: ['Acción', 'Admin', 'PM', 'Developer'],
          en: ['Action', 'Admin', 'PM', 'Developer'],
        },
        rows: {
          es: [
            ['Gestionar clientes', '✓', '✓', '403'],
            ['Ver el detalle de un proyecto', '✓', '✓', 'Solo si está asignado (si no, 404)'],
            ['Reasignar un bug o cambiar su severidad', '✓', '✓', '403, incluso en sus propios bugs'],
            ['Cambiar el rol de un usuario', '✓', '403', '403'],
            ['Ver analíticas', '✓', '✓', '403'],
          ],
          en: [
            ['Manage clients', '✓', '✓', '403'],
            ["View a project's detail", '✓', '✓', 'Only if assigned (404 otherwise)'],
            ['Reassign a bug or change its severity', '✓', '✓', '403, even on their own bugs'],
            ["Change a user's role", '✓', '403', '403'],
            ['View analytics', '✓', '✓', '403'],
          ],
        },
      },
      decisions: [
        {
          title: { es: 'Access token solo en memoria (15 min)', en: 'Access token in memory only (15 min)' },
          body: {
            es: 'Nunca en localStorage: lo que un XSS puede leer del almacenamiento persistente equivale a una sesión robada.',
            en: 'Never in localStorage: anything XSS can read from persistent storage is a stolen session.',
          },
        },
        {
          title: {
            es: 'Refresh opaco de 30 días en cookie httpOnly',
            en: 'Opaque 30-day refresh in an httpOnly cookie',
          },
          body: {
            es: 'Con SameSite=Strict. El servidor solo guarda su hash SHA-256, así que un volcado de la base de datos no sirve para reutilizarlo.',
            en: "With SameSite=Strict. The server stores only its SHA-256 hash, so a database dump can't be replayed.",
          },
        },
        {
          title: { es: 'Rotación con detección de reuso', en: 'Rotation with reuse detection' },
          body: {
            es: 'Cada refresco revoca el token anterior. Presentar uno ya revocado se trata como robo y revoca todos los tokens del usuario.',
            en: "Each refresh revokes the previous token. Presenting an already-revoked one is treated as theft and revokes all of the user's tokens.",
          },
        },
        {
          title: { es: '403 frente a 404', en: '403 vs 404' },
          body: {
            es: '403 significa «tu rol no puede» y 404 «no existe para ti», así que un Developer no puede sondear qué proyectos existen. La UI oculta acciones, pero la puerta real es el servidor.',
            en: "403 means “your role can't” and 404 “doesn't exist for you”, so a Developer can't probe which projects exist. The UI hides actions, but the server is the real gate.",
          },
        },
      ],
      validation: {
        es: [
          'La suite del backend (Vitest, Prisma mockeado) prioriza la matriz de autorización: misma petición y respuesta correcta para Admin, PM y Developer.',
          'Cubre la restricción por campo en bugs y la detección de reuso del refresh token.',
          'Frontend probado con Vitest y Testing Library.',
          'Configuración de producción: cookie Secure, redirección HTTPS de respaldo y noindex (app privada).',
        ],
        en: [
          'The backend suite (Vitest, mocked Prisma) prioritizes the authorization matrix: same request, correct response for Admin, PM and Developer.',
          'Covers the per-field bug restriction and refresh-token reuse detection.',
          'Frontend tested with Vitest and Testing Library.',
          'Production configuration: Secure cookie, a backstop HTTPS redirect and noindex (private app).',
        ],
      },
      gallery: [
        {
          src: guildworkProjectDetail,
          alt: {
            es: 'Detalle de proyecto: desarrolladores asignados, skills requeridas y bugs con comentarios (datos de demostración).',
            en: 'Project detail: assigned developers, required skills and bugs with comments (demo data).',
          },
          caption: {
            es: 'Bugs con comentarios en hilo, adjuntos e informe PDF por proyecto.',
            en: 'Bugs with threaded comments, attachments and a per-project PDF report.',
          },
        },
        {
          src: guildworkTeam,
          alt: {
            es: 'Tabla del equipo con seniority, skills, mentor, carga de trabajo y selector de rol (datos de demostración).',
            en: 'Team table with seniority, skills, mentor, workload and role selector (demo data).',
          },
          caption: {
            es: 'Solo un Admin puede cambiar roles, y cada cambio queda en el log de auditoría.',
            en: 'Only an Admin can change roles, and every change is recorded in the audit log.',
          },
        },
        {
          src: guildworkAnalytics,
          alt: {
            es: 'Analíticas: bugs por severidad, top performers y porcentaje de proyectos completados (datos de demostración).',
            en: 'Analytics: bugs by severity, top performers and project completion rates (demo data).',
          },
          caption: {
            es: 'Analíticas visibles solo para Admin y PM (403 para Developer).',
            en: 'Analytics visible only to Admin and PM (403 for Developers).',
          },
        },
      ],
    },
  },
  {
    slug: 'docdrift',
    title: 'DocDrift',
    repo: 'jccarmenate/DocDrift',
    summary: {
      es: 'Detecta la documentación que un cambio de código acaba de romper: determinista, sin LLM.',
      en: 'Finds the documentation a code change just made wrong: deterministic, with no LLM.',
    },
    stack: ['Python', 'tree-sitter', 'GitHub Actions'],
    cover: {
      kind: 'diagram',
      src: docdriftDiagram,
      alt: {
        es: 'Diagrama de DocDrift: las afirmaciones del Markdown y los símbolos del código se comparan en BASE y HEAD.',
        en: 'DocDrift diagram: claims in Markdown and code symbols are compared at BASE and HEAD.',
      },
    },
    caseStudy: {
      description: {
        es: 'DocDrift: herramienta de CI que detecta documentación rota por un cambio de código, de forma determinista, con tree-sitter y sin LLM.',
        en: 'DocDrift: a CI tool that finds documentation broken by a code change, deterministically, with tree-sitter and no LLM.',
      },
      problem: {
        es: 'El código cambia y la documentación se queda atrás sin que nadie lo note. Preguntarle a un modelo de lenguaje «¿este doc sigue siendo correcto?» no es reproducible; DocDrift trata la documentación como afirmaciones comprobables sobre el código: que una función existe, que acepta un argumento, que un import de un ejemplo sigue resolviendo.',
        en: 'Code changes and the docs fall behind unnoticed. Asking a language model "does this doc still look accurate?" is not reproducible; DocDrift treats documentation as checkable claims about code: that a function exists, that it takes an argument, that an example\'s import still resolves.',
      },
      architecture: {
        es: 'Indexa con tree-sitter las funciones, clases y métodos de Python en dos revisiones, extrae del Markdown las menciones y bloques de ejemplo, y resuelve cada una como correcta, rota o no verificable. La comparación entre BASE y HEAD decide qué rompió este cambio. Se ejecuta por línea de comandos, sin clave de API ni red.',
        en: 'It indexes Python functions, classes and methods at two revisions with tree-sitter, extracts mentions and example blocks from Markdown, and resolves each one as ok, broken or unresolvable. Comparing BASE and HEAD decides what this change broke. It runs from the command line, with no API key and no network.',
      },
      diagram: {
        src: docdriftDiagram,
        alt: {
          es: 'Markdown y código Python alimentan el resolver, que clasifica cada afirmación según su estado en BASE y HEAD.',
          en: 'Markdown and Python code feed the resolver, which classifies each claim by its state at BASE and HEAD.',
        },
      },
      decisions: [
        {
          title: { es: 'Determinista, sin LLM', en: 'Deterministic, no LLM' },
          body: {
            es: 'La misma entrada da siempre el mismo resultado, sin coste y sin depender de un proveedor.',
            en: 'The same input always gives the same result, at no cost and with no provider to depend on.',
          },
        },
        {
          title: { es: 'Tres estados, no dos', en: 'Three states, not two' },
          body: {
            es: 'Una mención a una librería externa no está rota: es no verificable. Sin ese tercer estado, cada llamada a la librería estándar parecería un símbolo borrado.',
            en: 'A mention of a third-party library is not broken: it is unresolvable. Without that third state, every standard-library call would look like a deleted symbol.',
          },
        },
        {
          title: { es: 'Solo bloquea lo que tú rompes', en: 'Block only what you broke' },
          body: {
            es: 'La deuda anterior se lista aparte y no hace fallar la build; así sirve en un repositorio con años de documentación atrasada.',
            en: 'Pre-existing debt is listed separately and never fails the build, so it works on a repository with years of stale docs.',
          },
        },
        {
          title: { es: 'Tres códigos de salida', en: 'Three exit codes' },
          body: {
            es: '0 sin roturas nuevas, 1 rotura introducida, 2 no se pudo ejecutar: un fallo de la herramienta nunca parece un hallazgo.',
            en: '0 nothing new broke, 1 breakage introduced, 2 it could not run: a crash never looks like a finding.',
          },
        },
      ],
      validation: {
        es: [
          '100+ tests en pytest y CI en GitHub Actions.',
          'Probado sobre Tech RAG (20 commits): sus 10 hallazgos resultaron falsos positivos de una clase ya identificada (nombres sueltos que nunca fueron funciones); antes eran 16.',
          'Por eso la comprobación sobre sus propios pull requests es informativa y no bloquea hasta que exista un archivo de exclusiones.',
          'Límites actuales: solo código Python y documentación Markdown.',
        ],
        en: [
          '100+ pytest tests and GitHub Actions CI.',
          'Run against Tech RAG (20 commits): its 10 findings were all false positives of one identified class (bare names that were never functions), down from 16.',
          'So the check on its own pull requests is advisory, not blocking, until a suppression file exists.',
          'Current limits: Python code and Markdown docs only.',
        ],
      },
      gallery: [],
    },
  },
  {
    slug: 'captive-portal',
    title: 'Captive Portal',
    repo: 'jccarmenate/Captive-Portal',
    team: 2,
    summary: {
      es: 'Portal cautivo, como el Wi-Fi de un hotel: iptables/ipset por IP+MAC, nginx con TLS y login con PBKDF2.',
      en: 'Captive portal, like hotel Wi-Fi: iptables/ipset per IP+MAC, nginx TLS and a PBKDF2 login with rate limits.',
    },
    stack: ['Python', 'nginx', 'iptables', 'dnsmasq'],
    cover: {
      kind: 'diagram',
      src: captivePortalDiagram,
      alt: {
        es: 'Diagrama del flujo del portal cautivo: cliente, iptables, nginx con TLS, login con PBKDF2, ipset por IP y MAC, e internet.',
        en: 'Captive portal flow diagram: client, iptables, nginx with TLS, PBKDF2 login, ipset keyed on IP and MAC, and internet.',
      },
    },
  },
  {
    slug: 'link-chat',
    title: 'Link-Chat',
    repo: 'jccarmenate/Link-Chat',
    team: 2,
    summary: {
      es: 'Chat P2P sin servidor: protocolo propio sobre Ethernet (AF_PACKET, CRC16) y app Flutter cifrada.',
      en: 'P2P chat with no server: a custom raw-Ethernet protocol (AF_PACKET, CRC16) and an encrypted Flutter app.',
    },
    stack: ['Python', 'Flutter/Dart', 'Docker'],
    cover: {
      kind: 'diagram',
      src: linkChatDiagram,
      alt: {
        es: 'Diagrama de la trama Ethernet de Link-Chat: MAC destino y origen, EtherType 0x88B5, carga cifrada con ChaCha20-Poly1305 y CRC16.',
        en: 'Link-Chat Ethernet frame diagram: destination and source MAC, EtherType 0x88B5, ChaCha20-Poly1305 encrypted payload, and CRC16.',
      },
    },
  },
  {
    slug: 'matcom-guard',
    title: 'MatCom Guard',
    repo: 'jccarmenate/MatCom-Guard',
    team: 3,
    summary: {
      es: 'Monitor de seguridad en C que vigila USB, procesos y puertos en tiempo real, con interfaz GTK multihilo.',
      en: 'Real-time security monitor in C that watches USB devices, processes and ports, with a multithreaded GTK UI.',
    },
    stack: ['C', 'GTK+3', 'pthreads'],
    cover: {
      kind: 'screenshot',
      src: matcomGuardCover,
      alt: {
        es: 'Monitor de procesos de MatCom Guard: lista de procesos con PID, CPU, memoria y estado.',
        en: 'MatCom Guard process monitor: process list with PID, CPU, memory, and status.',
      },
    },
  },
  {
    slug: 'population-simulation',
    title: 'Population Simulation',
    repo: 'jccarmenate/Population-Simulation',
    summary: {
      es: 'Simulador de población y epidemias (modelo SEIR) vectorizado con NumPy, con app interactiva en Streamlit.',
      en: 'Population and epidemic simulator (SEIR model) vectorized with NumPy, with an interactive Streamlit app.',
    },
    stack: ['Python', 'NumPy', 'Streamlit'],
    cover: {
      kind: 'screenshot',
      src: populationCover,
      alt: {
        es: 'App de Streamlit: curvas de expuestos, infecciosos y recuperados del modelo SEIR a lo largo de 100 años.',
        en: 'Streamlit app: exposed, infectious, and recovered curves from the SEIR model over 100 years.',
      },
    },
  },
  {
    slug: 'hexarena',
    title: 'HexArena',
    repo: 'jccarmenate/HexArena',
    summary: {
      es: 'Hex para Windows en un único .exe, con IA MCTS + RAVE adaptada de un proyecto universitario; local y en red.',
      en: 'Hex for Windows in one .exe, with an MCTS + RAVE AI adapted from a university project; local and networked.',
    },
    stack: ['Python', 'pywebview'],
    cover: {
      kind: 'vector',
      src: hexarenaCover,
      alt: {
        es: 'Tablero de Hex 7×7 con un camino rojo ganador que une los bordes superior e inferior.',
        en: '7×7 Hex board with a winning red path connecting the top and bottom edges.',
      },
    },
  },
  {
    slug: 'hulk-ide',
    title: 'HULK IDE',
    repo: 'jccarmenate/hulk-ide',
    summary: {
      es: 'IDE personal para HULK (LSP + VS Code) sobre el compilador Rust/LLVM hecho en equipo de 3.',
      en: 'Personal HULK IDE (LSP + VS Code) on top of a Rust/LLVM compiler built by a team of 3.',
    },
    stack: ['Rust', 'TypeScript', 'LLVM', 'LSP'],
    cover: {
      kind: 'screenshot',
      src: hulkIdeCover,
      alt: {
        es: 'Terminal con hulk-cli sobre LLVM 17: código HULK con una jerarquía de figuras y las áreas calculadas.',
        en: 'Terminal running hulk-cli on LLVM 17: HULK source with a shape hierarchy and the computed areas.',
      },
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
