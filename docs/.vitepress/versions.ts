// Fuente única de versiones del sitio. Hoy no se muestra en ninguna página (la píldora del
// hero se quitó); se mantiene para la futura sección de novedades con las release notes.
// Actualiza aquí al publicar una versión nueva y ejecuta `npm run build`:
// los md de contenido (novedades, referencia) también llevan versión explícita.
export const VERSIONS = {
	/** @bond-labs-hq/bond-orchestrator */
	orchestrator: "0.7.2",
	/** bond (CLI) */
	bondCli: "1.18.0",
	/** bond-app (app de escritorio) */
	bondApp: "1.3.2",
	/** herdr-core (hc) */
	hc: "0.1.22",
} as const;