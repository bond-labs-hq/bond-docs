// Fuente única de versiones mostradas en el sitio (hero, arquitectura, píldora).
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