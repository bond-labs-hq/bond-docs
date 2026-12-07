import { defineConfig } from "vitepress";

// Web de bond-docs: castellano en la raíz, inglés en /en/. La fuente es este docs/;
// VitePress comprueba los enlaces internos al construir (un enlace roto falla el build).
const navEs = [
	{ text: "Primeros pasos", link: "/getting-started" },
	{ text: "Orquestador", link: "/orquestador" },
	{ text: "Piezas", link: "/piezas" },
	{ text: "Novedades", link: "/novedades" },
];

const navEn = [
	{ text: "Getting started", link: "/getting-started" },
	{ text: "Orchestrator", link: "/orquestador" },
	{ text: "Pieces", link: "/piezas" },
	{ text: "What's new", link: "/novedades" },
];

const sidebarEs = [
	{
		text: "Guía",
		items: [
			{ text: "Primeros pasos", link: "/getting-started" },
			{ text: "El orquestador", link: "/orquestador" },
			{ text: "Las piezas", link: "/piezas" },
		],
	},
	{
		text: "Referencia",
		items: [
			{ text: "Migración", link: "/migracion" },
			{ text: "Troubleshooting", link: "/troubleshooting" },
			{ text: "Novedades", link: "/novedades" },
		],
	},
];

const sidebarEn = [
	{
		text: "Guide",
		items: [
			{ text: "Getting started", link: "/getting-started" },
			{ text: "The orchestrator", link: "/orquestador" },
			{ text: "The pieces", link: "/piezas" },
		],
	},
	{
		text: "Reference",
		items: [
			{ text: "Migration", link: "/migracion" },
			{ text: "Troubleshooting", link: "/troubleshooting" },
			{ text: "What's new", link: "/novedades" },
		],
	},
];

export default defineConfig({
	base: "/bond-docs/",
	lang: "es",
	title: "bond",
	description:
		"bond-orchestrator: lanza tickets en runs aislados, un contenedor Docker por run y un agente por repo. bond, hc y la app de escritorio Bond son las piezas.",
	head: [["link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }]],
	themeConfig: {
		// logo según el modo (claro/oscuro) que elija la persona
		logo: { light: "/logo-light.svg", dark: "/logo-dark.svg" },
		socialLinks: [{ icon: "github", link: "https://github.com/bond-labs-hq" }],
		externalLinkIcon: true,
		search: { provider: "local" },
	},
	locales: {
		root: {
			label: "Español",
			lang: "es",
			themeConfig: { nav: navEs, sidebar: sidebarEs },
		},
		en: {
			label: "English",
			lang: "en-US",
			themeConfig: { nav: navEn, sidebar: sidebarEn },
		},
	},
});