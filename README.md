# TaskChain – Organizador de tareas con Solana

TaskChain es un proyecto educativo que muestra, de forma sencilla, cómo organizar tareas y cómo una parte de esa información puede registrarse en la blockchain de Solana.

## ¿Qué puede hacer?
- Crear tareas con título y descripción.
- Elegir prioridad (alta, normal o baja).
- Agregar una fecha límite.
- Ver todas las tareas, las pendientes o las completadas.
- Marcar una tarea como completada o eliminarla.
- En el programa de Solana: crear una tarea y permitir que su propietario la marque como completada.

## ¿Cómo está organizado?
- `app/`: pantalla web de demostración, hecha con HTML, CSS y JavaScript. No necesita instalar programas para abrirla.
- `programs/task_chain/src/lib.rs`: contrato inteligente escrito en Rust para Solana.
- `tests/`: pruebas automáticas del contrato.
- `Anchor.toml` y `Cargo.toml`: configuración del proyecto.

## Probar la pantalla (la forma más fácil)
1. Descarga el repositorio o abre la carpeta `app`.
2. Haz doble clic en `index.html` o ábrelo con Chrome.
3. Escribe una tarea y pulsa **Crear tarea**.
4. Prueba los filtros y marca una tarea como completada.

La pantalla guarda sus datos en el almacenamiento local del navegador. Si borras los datos del navegador, la lista de demostración puede desaparecer. Esta pantalla todavía no se conecta al contrato de Solana.

## ¿Cómo funciona la parte de Solana?
El programa usa Anchor:
- `create_task`: crea una cuenta para la tarea y guarda su dueño, número, título, estado y fecha.
- `complete_task`: permite al dueño marcar la tarea como completada.
- Las cuentas PDA hacen que cada tarea tenga una dirección derivada de su dueño y número.

## Requisitos para compilar y desplegar
Necesitas una computadora con Rust, Solana CLI, Anchor CLI, Node.js y Yarn. La configuración puede variar según las versiones. Consulta las guías oficiales:
- Solana: https://solana.com/docs
- Anchor: https://www.anchor-lang.com/docs
- GitHub: https://docs.github.com/

## Preparar el programa
1. Abre una terminal en la carpeta principal.
2. Instala las dependencias de JavaScript con `yarn install`.
3. Configura Solana para Devnet: `solana config set --url devnet`.
4. Genera o configura la clave del programa con Anchor. El mismo Program ID debe aparecer en `declare_id!` dentro de `lib.rs` y en `Anchor.toml`.
5. Compila con `anchor build`.
6. Ejecuta las pruebas según la configuración de Anchor: `anchor test`.
7. Cuando compile y las pruebas pasen, despliega con `anchor deploy`.
8. Guarda el Program ID real y la dirección de la transacción de despliegue como evidencia.

## Evidencias para la entrega
Agrega capturas reales de:
- La pantalla web funcionando.
- Las pruebas ejecutadas correctamente.
- El despliegue en Devnet.
- El Program ID visible en Solana Explorer.

## Estado actual
El proyecto incluye una interfaz web de demostración y el código inicial del programa Anchor. No se debe afirmar que el contrato está probado, desplegado o conectado a la interfaz hasta completar esos pasos y guardar sus evidencias.
