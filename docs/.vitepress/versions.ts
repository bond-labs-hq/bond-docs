// Fuente única de versiones del sitio: la usan las tarjetas de «Las piezas del ecosistema» de la
// portada y la usará la futura sección de novedades con las release notes.
// Actualiza aquí al publicar una versión nueva y ejecuta `npm run build`:
// los md de contenido (novedades, referencia) también llevan versión explícita.
export const VERSIONS = {
	/** @bond-labs-hq/bond-orchestrator */
	orchestrator: "0.7.2",
	/** bond (CLI) */
	bondCli: "1.18.0",
	/** bond-app (app de escritorio) */
	bondApp: "1.3.3",
	/** herdr-core (hc): la que fijan bond-app (CORE_VERSION) y la imagen del runner (HC_VERSION) */
	hc: "0.1.22",
} as const;