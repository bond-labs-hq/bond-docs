# El orquestador

El producto: bond-orchestrator, el orquestador local de runs. Esta página crece en la fase
P2 del plan; su estructura queda fijada aquí.

## Contenido previsto

1. **Modelo**: ticket → run → hub-contenedor Docker; un agente por repo; API local en
   loopback con token de instalación (`~/.bond-app/token`).
2. **Tablero**: columnas Ready, Running, Waiting, Finished y Error; filtros y contadores.
3. **Runs**: vida de un run (arranque, consola, reconciliación, cancelación), delegados
   dentro del run y entrega por rama.
4. **Ajustes y asistente**: orquestador, agentes y credenciales, GitHub, Azure DevOps y
   Jira, imagen y modo avanzado; `bond-orchestrator service` y vigilancia desde Bond.
5. **Operación**: `bond-orchestrator status`, `doctor` y `update`; estado de la instalación.
6. **Referencia de comandos**.
