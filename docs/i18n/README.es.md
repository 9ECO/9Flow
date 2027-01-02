# 9Flow

[🇬🇧 English](../../README.md) · [🇨🇳 简体中文](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · 🇪🇸 **Español** · [🇧🇷 Português (Brasil)](README.pt-BR.md) · [🇷🇺 Русский](README.ru.md) · [🇩🇪 Deutsch](README.de.md) · [🇫🇷 Français](README.fr.md) · [🇻🇳 Tiếng Việt](README.vi.md) · [🇮🇩 Bahasa Indonesia](README.id.md) · [🇹🇭 ไทย](README.th.md) · [🇵🇭 Filipino](README.fil.md)

**Enséñale a tu navegador una vez y ejecútalo todos los días.**

> [!NOTE]
> Esta traducción puede ir por detrás del README en inglés, que es la fuente de verdad. Las mejoras mediante pull request son bienvenidas.

9Flow es un navegador gratuito y de código abierto para automatizar el trabajo en sitios web, escrito en Rust y hecho para la comunidad. Muéstrale una tarea una vez, guarda los pasos como un flujo (Flow) y vuelve a ejecutarlo siempre que lo necesites. Su misión es convertir los pasos manuales en pasos automáticos y precisos, y gastar menos tokens de IA en las ejecuciones posteriores.

9Flow se llamaba antes 9Agent.

> **Estado:** prototipo inicial, por ahora solo para macOS y compilado desde el código fuente. La versión para Windows está prevista. En [Prueba el prototipo](#try-the-prototype) se explica qué funciona hoy.

## Cómo funciona

1. **Enseña:** abre un sitio web y dile al agente qué hacer con tus propias palabras. Realiza cada paso en la página y tú corriges los que estén mal. También puedes crear un flujo a mano.
2. **Guarda:** los pasos, tus instrucciones y tus correcciones se convierten en un flujo.
3. **Ejecuta:** inicia el flujo tú mismo, ponle un horario o deja que otro agente lo llame. Los agentes pueden trabajar en varias pestañas a la vez, siguiendo los pasos que definiste.
4. **Comparte:** empaqueta un flujo para que otras personas puedan usarlo y adaptarlo.

## Objetivos de diseño

- **Repeticiones precisas:** reproducir los pasos recordados y llamar al modelo de IA solo cuando hace falta, para que las ejecuciones posteriores gasten menos tokens.
- **Trabajo visible:** mostrar cada acción en el navegador, con un cursor propio para cada agente.
- **Tú eliges los permisos:** decides en cada flujo qué acciones necesitan tu aprobación. Un flujo que recibes de otra persona no trae sus propios permisos.
- **Un navegador independiente:** construido sobre el motor web [Servo](https://servo.org), no sobre Chromium.
- **Datos locales:** los flujos y los informes se quedan en tu dispositivo. Las páginas que lee un agente se envían al modelo de IA que elijas.

<a id="try-the-prototype"></a>

## Prueba el prototipo

9Flow es un navegador propio sobre [Servo](https://servo.org), un motor web escrito principalmente en Rust. No usa Chromium. Servo todavía es joven, así que algunos sitios web se ven mal o no funcionan.

Necesitas [Rust](https://www.rust-lang.org/tools/install), Xcode y CMake. La primera compilación incluye el motor entero y tarda un buen rato.

```bash
cargo run -- --run flows/demo.toml   # three scripted agents, no API key needed
cargo run                            # the browser; your flows are on every new tab
cargo run -- --home .                # the same, with the flows of this repository
```

Para tener una aplicación en el Dock, ejecuta `scripts/bundle-mac.sh` y arrastra a Aplicaciones el `9Flow.app` que crea. Está firmada solo para tu Mac, así que no la pases a nadie todavía.

Tus flujos, informes y ajustes están en `~/Library/Application Support/9Flow`. `--home` usa otra carpeta.

La interfaz está por ahora en inglés y vietnamita, por lo que aquí los botones y opciones aparecen con su nombre en inglés.

- **La ventana** es la de un navegador normal: las pestañas arriba, la dirección debajo, y clara u oscura según tu sistema. Una pestaña nueva tiene un campo de búsqueda y los flujos de tu bot. Los botones junto a la dirección abren la lista de flujos, muestran todas las pestañas a la vez y llevan a los ajustes. El robot de arriba a la derecha es tu bot; haz clic en él para cambiar a otro. Un pequeño cursor en una pestaña indica que allí trabaja un agente. Por ahora los sitios web se muestran siempre en su versión clara, porque en modo oscuro el motor vuelve ilegibles las páginas sencillas.
- **Enseñar por chat:** abre un sitio web y haz clic en la burbuja redonda del robot. Di qué hacer con tus palabras y en tu idioma; el agente muestra cada paso en la página. Pulsa "Fix" (corregir) en un paso que esté mal y di qué cambiar; luego guarda todo como un flujo. Un paso guardado conserva lo que pediste, tus correcciones, en qué se hizo clic y a qué condujo. Arrastra la burbuja al borde izquierdo o derecho, o abre el chat a tamaño completo.
- **Tres lugares para el chat:** se elige en su parte superior. "Float" (flotante) es una ventana sobre la página, "Right side" (lado derecho) divide la ventana con una línea que puedes arrastrar, y "Own window" (ventana propia) da al chat una ventana como la de otra aplicación, junto al navegador o en una segunda pantalla. Muestra la misma conversación y, al cerrarla, el chat vuelve a flotar. 9Flow recuerda tu elección. Cerrado, el chat es la burbuja.
- **Constrúyelo como un árbol:** pulsa "Edit the steps" (editar los pasos) debajo de un flujo, o "Build by hand" (crear a mano), y arrastra los pasos a su sitio. Cada paso tiene sus propias instrucciones y notas. Un flujo puede dividirse según una condición: decide la IA, o deciden ciertas palabras de la página, lo que no necesita IA. También puede trabajar en hasta cinco pestañas a la vez y continuar cuando todas terminen. Un paso puede esperar, preguntarte antes u omitirse si no funciona. "Save and run" (guardar y ejecutar) lo ejecuta en pestañas reales, y los pasos que son iguales cada día se aprenden por el camino. "Undo" (deshacer) revierte cualquier cambio.
- **Mostrar es hacer:** mientras enseñas, el agente actúa en el sitio real. Aun así pregunta antes de clics como comprar o enviar.
- **Los flujos** son archivos en la carpeta `flows` de esa ubicación: una página de inicio y pasos en palabras sencillas para cada agente. Los agentes de un flujo trabajan al mismo tiempo, cada uno en su pestaña y con su cursor.
- **Ver cada paso:** marca "Keep a picture of every step" (guardar una imagen de cada paso) debajo de un flujo para obtener una página con cada paso, si funcionó, cuánto tardó y cómo se veía el sitio en ese momento, también si la ejecución falló. Es útil para probar un sitio web. Las imágenes se quedan en la carpeta `proofs` y nunca se envían.
- **Historial:** elige "History" (historial) en el menú junto a la dirección, o "See every run" (ver todas las ejecuciones) debajo de un flujo. Enumera todas las ejecuciones, también las programadas, con su coste, cada paso, el motivo del fallo, el informe y, si las guardas, las imágenes. Puedes mostrar solo un bot, un flujo o los problemas, y volver a ejecutar un flujo desde ahí. Las ejecuciones y sus imágenes se borran a los 30 días, plazo que puedes cambiar en los ajustes. Los informes se conservan, igual que la última ejecución correcta de cada flujo.
- **Bots:** 9Flow empieza con un bot, el principal. Haz clic en el robot de arriba a la derecha y luego en "New bot" (nuevo bot) para añadir otro, por ejemplo uno por cuenta o por tarea. Cada bot tiene sus propias cookies, sesiones y datos de sitios, así que dos bots pueden tener sesión en el mismo sitio como personas distintas y al mismo tiempo. Un flujo pertenece a un bot y se ejecuta con sus sesiones: elígelo junto a "Bot" debajo del flujo. En cuanto hay dos, un punto en cada pestaña lleva el color de su bot, y al apuntar a la pestaña se ve su nombre.
  - Quitar un bot borra sus sesiones para siempre. Pasa antes sus flujos a otro bot.
  - "Save to a file" (guardar en un archivo), en "Manage" (gestionar) del mismo menú, crea un archivo `.9bot` como copia de seguridad o para otro ordenador, cifrado con una contraseña que tú eliges: los flujos de este bot, tus respuestas en ellos y sus horarios. Las sesiones, las aprobaciones y los destinos de envío quedan fuera. "Add a bot from a file" (añadir un bot desde un archivo) muestra lo que contiene antes de añadirlo; sus horarios quedan en pausa hasta que los actives, y tienes que volver a iniciar sesión. Nadie puede abrir el archivo sin la contraseña.
  - Qué flujo pertenece a qué bot se guarda en `bots.toml`, nunca en el archivo del flujo, así que un flujo que compartes no lleva ni bot ni sesiones.
- **Anuncios y rastreadores:** "Block ads and trackers" (bloquear anuncios y rastreadores), en los ajustes, impide que las páginas carguen unos 100.000 hosts conocidos. Al principio está desactivado, porque 9Flow obtiene las listas de easylist.to cuando lo activas y después cada cuatro días.
- **Otra fuente cuando una falla:** marca un paso como uno que puede fallar, divide el flujo según lo que muestre la página y deja que el otro camino abra un segundo sitio.
- **Respetuoso con los sitios web:** las pestañas abren las páginas de un mismo sitio con un segundo de separación (se cambia en los ajustes). Cuando un sitio dice que hubo demasiadas solicitudes, todas las pestañas se alejan de él 30 segundos, luego 60 y luego 120, antes de que el paso falle. Ante un CAPTCHA el flujo se detiene y un aviso dice cuál te espera; 9Flow nunca resuelve ni esquiva uno.
- **Se aprende una vez y se repite sin IA:** un paso que es igual cada día se repite de memoria y no gasta tokens. "Abre el artículo más barato" se convierte en una regla, y un paso que lee una lista recuerda la posición de sus campos, como nombre y precio, si devuelven exactamente lo que vio la IA. Solo se pregunta a la IA donde ninguna regla encaja y para escribir el informe a partir de esos pocos valores. Marca "Report as plain tables" (informe en tablas sencillas) debajo de un flujo para prescindir de la IA también ahí. Con "Only what changed since the last run" (solo lo que cambió desde la última ejecución), ese informe contiene solo filas nuevas y desaparecidas, y una ejecución que no encuentra ninguna no envía nada. Si un botón ha desaparecido, o un clic no lleva adonde solía, la IA rehace ese único paso y el flujo recuerda la nueva forma. Tras cada ejecución ves cuánto tardó, cuántas veces se llamó a la IA y cuántos tokens gastó. Esto vale para los flujos hechos de pasos (`[[step]]`), que es lo que guarda la enseñanza; los flujos escritos como `[[agent]]` siempre usan la IA.
- **Horarios:** abre "Schedule" (horario) debajo de un flujo y elige horas, como `09:00, 17:30`, o cada cuántos minutos, y los días. Ahí también eliges qué pasa antes de pasos como comprar o enviar: esperarte, seguir adelante o rechazar. Los flujos se ejecutan mientras 9Flow está abierto, con o sin ventana, y el ordenador está despierto. Una hora perdida hace 12 horas como máximo se recupera una vez. Un flujo nunca empieza mientras su última ejecución sigue en marcha, y nunca vuelve a empezar desde cero tras un fallo del programa.
- **En segundo plano (Mac):** cierra la ventana y 9Flow sigue en la barra de menús si hay un flujo programado. Los flujos programados se ejecutan ahí en silencio. La ventana se abre sola, en la pestaña correcta y sin quitarte el teclado, solo cuando un flujo falla o te necesita, por ejemplo para permitir una compra. Si prefieres ver un flujo, marca "Show the window while it runs" (mostrar la ventana durante la ejecución). El icono de la barra de menús dice qué se está ejecutando y permite detenerlo o salir.
- **Abrir al iniciar sesión (Mac):** actívalo en los ajustes y 9Flow arrancará en la barra de menús cuando inicies sesión en tu ordenador. Está desactivado hasta que lo hagas. Los ajustes también tienen "Keep the computer awake while a flow runs" (mantener el ordenador despierto mientras se ejecuta un flujo). No puede despertar un ordenador en reposo ni uno con la tapa cerrada.
- **Red lenta o sin red:** si la primera página no se abre, se reintenta durante un minuto aproximadamente como máximo; después la ejecución se detiene y dice por qué, sin usar la IA.
- **Enviar el informe:** debajo de un flujo hecho de pasos, añade uno o más destinos: una carpeta, un webhook (Slack, Discord, n8n, Zapier, Make o el tuyo) o una aplicación como Slack, Gmail o Google Sheets mediante [Composio](https://composio.dev). Tú eliges el destino, el canal y el destinatario en 9Flow; un sitio web o la IA no pueden cambiarlos. Guardar un destino es tu aprobación, así que las ejecuciones posteriores envían sin preguntar. "Send a test" (enviar una prueba) permite probarlo antes. Si no está claro que un informe haya llegado, la ejecución lo dice y no lo envía dos veces.
  - Composio es opcional y es un servicio de otra empresa: guarda tus sesiones en esas aplicaciones y ve los informes que envías a través de él. Necesita tu propia clave de API, guardada en el llavero de macOS, y las aplicaciones se conectan en su sitio web.
  - Los destinos se guardan en `sends.toml`, que solo tu cuenta de usuario puede leer, y nunca en el archivo del flujo.
- **Compartir un flujo:** abre "Share" (compartir) debajo de un flujo y guárdalo como archivo `.9flow`. Sustituye por un campo de entrada lo que cambia de una persona a otra, como una ciudad; la otra persona lo rellena. El panel muestra qué sitios abre el flujo, qué escribe y qué botones con consecuencias pulsa. Tus sesiones, respuestas, aprobaciones, horario y destinos de envío nunca están en el archivo. Léelo antes de darlo: sí contiene tus pasos con tus propias palabras.
- **Añadir el flujo de otra persona:** pulsa "Add a flow from a file" (añadir un flujo desde un archivo) o arrastra el archivo a la ventana. Ves lo que hace antes de añadirlo. Siempre empieza con "Ask me first" (preguntarme antes).
- **Ejecuciones anteriores:** cada flujo muestra cuándo se ejecutó por última vez, si funcionó, cuánto costó y cuántas de sus diez últimas ejecuciones funcionaron. La lista completa está en `runs.jsonl`.
- **Las sesiones** se conservan entre arranques en la carpeta `profile` para el bot principal y en `bots/` para los demás, y solo tu cuenta de usuario puede abrirlas. En un Mac, 9Flow las cifra con una clave que guarda en tu llavero. macOS puede preguntar si 9Flow puede usar esa clave, por ejemplo tras una actualización: elige "Permitir siempre". Si dices que no, 9Flow se abre sin tus sesiones y las deja intactas. Sin la clave, por ejemplo en otro ordenador, no se pueden leer. Los informes y los flujos no se cifran. Las sesiones de un uso que terminó en fallo se pierden, porque se guardan al salir de 9Flow.
- **Nunca dos veces:** si una página no muestra si un paso como comprar o enviar funcionó, la ejecución se detiene y te avisa. No lo intenta de nuevo.
- **Los informes** se guardan en Markdown en `reports/`.
- **Idiomas:** inglés y vietnamita, en los ajustes, apartado "General". También puede seguir el idioma de tu ordenador. La IA responde en el idioma en que escribes, sea cual sea la elección. Para añadir un idioma, copia `lang/vi.toml`, traduce la parte derecha y añade una línea a `ALL` en `src/lang.rs`; `cargo test` dice qué falta. Los archivos de flujos, los registros y lo que reciben los agentes externos siguen en inglés, y quizá también los mensajes de error de las empresas de IA.
- **Modelos de IA:** los ajustes tienen su propia pantalla, en el menú junto a la dirección. En "AI models" (modelos de IA) eliges quién trabaja para ti cuando un flujo necesita un modelo: GPT, Claude, Gemini, Grok, DeepSeek, OpenRouter u Ollama, y cuál de sus modelos. Las listas vienen de los propios proveedores. Las páginas que lee un agente se envían al proveedor que elijas; con Ollama se quedan en tu ordenador.
  - **GPT** usa tu plan de ChatGPT, sin clave de API. Instala [Codex CLI](https://developers.openai.com/codex/cli) y pulsa "Continue with ChatGPT" (continuar con ChatGPT): la página de la propia OpenAI se abre en tu navegador y Codex guarda la sesión. 9Flow muestra la cuenta y cuánto del plan se ha usado.
  - **Los demás** usan una clave de API, que puedes guardar en el llavero de macOS o definir en el entorno (`ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `XAI_API_KEY`, `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`). Cada ejecución se cobra a tu cuenta con ellos.
  - **Ollama** no necesita clave. Da a sus modelos un contexto de 32k o más. Se respeta `OLLAMA_HOST`.
  - **Cuando se alcanza un límite**, puede continuar otro proveedor que elijas, pero solo si aún no se ha hecho nada en ese paso. Está desactivado hasta que elijas uno.
- **Movimiento:** cada flujo es "Natural" (suave, con pausas, fácil de seguir) o "Fast" (rápido), con una velocidad de 0.5 a 3. Se ajusta en el panel o en el archivo del flujo: `motion = { style = "fast", speed = 1.5 }`. Está ahí para que puedas mirar; no es una forma de eludir los controles antibots.
- **Tú decides qué necesita un sí:** de forma predeterminada, un agente pregunta antes de clics como comprar, enviar o borrar. En "Permissions" (permisos), elige para cada flujo: "Ask me first" (preguntarme antes), "Never ask" (no preguntar nunca: compra y envía por su cuenta) o "Read only" (solo lectura: rechaza esos pasos). Cuando pregunta, "Always in this Flow" (siempre en este flujo) permite ese único botón en ese sitio a partir de entonces. Tus elecciones se guardan en `approvals.toml`, nunca en el archivo del flujo, así que un flujo que das o recibes no las lleva.
- **Sitios:** enumera los sitios que puede abrir un flujo, o déjalo vacío para cualquier sitio público. Esto decide qué páginas se abren, no de dónde carga una página sus imágenes y scripts.
- **Siempre igual:** los agentes no pueden rellenar contraseñas ni datos de tarjetas, no pueden acceder a tu ordenador ni a tu red local, y se detienen ante un CAPTCHA para que lo completes tú.

## Úsalo desde otro agente

Los agentes de tu ordenador, como Claude Code o Codex, pueden usar tu 9Flow: listar y ejecutar tus flujos, estudiar un sitio web, crear un flujo, probarlo, reparar un paso y programarlo. Trabajan en el 9Flow que está en marcha, o inician uno, así que comparten su ventana, tus sesiones y tus decisiones. Compílalo primero con `cargo build` y luego elige una de las dos formas, o ambas:

```bash
# as an MCP server
claude mcp add 9flow -- "$PWD/target/debug/9flow" mcp
codex mcp add 9flow -- "$PWD/target/debug/9flow" mcp

# from a terminal
target/debug/9flow help
```

[`skills/9flow`](../../skills/9flow/SKILL.md) enseña a un agente a trabajar con él. Para Claude Code, copia esa carpeta en `~/.claude/skills/`.

- **Tú los dejas entrar.** La primera vez que llega un agente, 9Flow te pregunta en su ventana. En los ajustes puedes dejarlos entrar sin preguntar, o dejar que programen flujos sin preguntar. Los agentes se ponen su propio nombre, así que un nombre no prueba nada.
- **Después los flujos no les cuestan nada:** un agente muestra cada paso una vez y 9Flow lo repite de memoria. El modelo del propio agente es el que piensa, así que crear un flujo así no requiere otra cuenta de IA.
- **Lo que sigue en tus manos:** qué puede hacer un flujo sin preguntar y adónde envía su informe. Un flujo iniciado por un agente siempre pregunta antes de pasos como comprar o enviar, aunque le hayas dicho a 9Flow que no pregunte en ese flujo. Sí usa los destinos de envío que elegiste.
- Un agente necesita tu sí para cambiar un flujo que hiciste tú. Cualquier cambio quita el flujo de su horario, y un agente solo puede programar un flujo que haya funcionado en una prueba desde entonces. El panel muestra quién hizo un flujo y quién lo programó.
- Preguntas como "¿Hacer clic en Comprar ahora?" aparecen en la ventana de 9Flow, y solo tú puedes responderlas ahí. Algunos clientes abandonan un paso al cabo de un minuto. En Codex, aumenta `tool_timeout_sec` para este servidor. Un paso que el cliente abandonó se descarta, aunque lo permitas después.
- Las direcciones locales están bloqueadas. Para que un agente pruebe tu propio sitio, añade `--allow http://localhost:3000`. `--site example.com` lo limita a ese sitio, y `--read-only` hace que rechace pasos como comprar o enviar. `--home FOLDER` usa otros flujos.
- Solo pueden entrar programas de tu propia cuenta de usuario, mediante un archivo en la carpeta `profile`. No hay ningún puerto de red.

### Previsto

- **Ejecutar otros agentes dentro de 9Flow:** conectas los agentes que ya usas y los ejecutas en el navegador.
- **Windows,** y una aplicación para descargar en lugar de compilarla.

## Casos de uso

- **Compras:** comparar productos, precios y reseñas entre tiendas, y luego preparar o hacer un pedido dentro de los permisos que fijes
- **Captación de clientes:** encontrar clientes potenciales que encajen en un perfil y organizarlos en una lista
- **Investigación de mercado:** recopilar y resumir datos de mercado, tendencias y opiniones de clientes
- **Análisis de la competencia:** seguir y comparar los productos, precios y mensajes de los competidores
- **Pruebas de software y sitios web:** recorrer flujos de usuario, comprobar formularios y enlaces, e informar de los problemas con los pasos para reproducirlos
- **Trabajo repetitivo en varias pestañas:** enviar formularios en distintos sitios, planificar viajes y preparar solicitudes de empleo

## Límites conocidos

Los agentes de navegador pueden malinterpretar diseños complejos, repetir pasos o detenerse ante un CAPTCHA. Las páginas maliciosas también pueden intentar tomar el control de un agente (inyección de prompts). Servo todavía es joven, así que algunos sitios web pueden verse mal o no funcionar. Prueba un flujo nuevo mientras lo observas antes de dejar que se ejecute solo, sobre todo si envía, publica o paga algo.

Al recopilar datos sobre personas o empresas, respeta las condiciones de cada sitio y las leyes de privacidad aplicables. Prueba solo sitios web y software que sean tuyos o para los que tengas permiso.

## Comunidad

9Flow es un proyecto comunitario, no un producto comercial. Las ideas, los informes de errores y las contribuciones son bienvenidos en [GitHub Issues](https://github.com/9ECO/9Flow/issues) y mediante pull requests.

## Desarrollo

9Flow usa [Rust](https://www.rust-lang.org/tools/install) y Cargo. Consulta [Prueba el prototipo](#try-the-prototype) para compilarlo. Ejecuta `cargo test` y `cargo clippy` antes de enviar un cambio. Lo que se decidió, se probó y quedó abierto está en [docs/uss/servo-prototype.md](../uss/servo-prototype.md).

## Licencia

Publicado bajo la [licencia MIT](../../LICENSE). Servo es un proyecto aparte bajo la [MPL 2.0](../../vendor/LICENSE-MPL-2.0). Las cuatro partes de Servo que 9Flow modifica, con esos cambios, están en [vendor](../../vendor) bajo esa licencia, no bajo la MIT.
