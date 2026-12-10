import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, type DefaultTheme } from "vitepress";

const media = fileURLToPath(new URL("../public/media/", import.meta.url));

const REPO_DOCS = "https://github.com/bond-labs-hq/bond-docs";
const REPO_ORCH = "https://github.com/bond-labs-hq/bond-orchestrator";

const navEs: DefaultTheme.NavItem[] = [
	{ text: "Primeros pasos", link: "/getting-started" },
	{ text: "Recorrido visual", link: "/recorrido" },
	{ text: "Orquestador", link: "/orquestador" },
	{
		text: "Guías",
		items: [
			{ text: "Las piezas", link: "/piezas" },
			{ text: "Puesto y equipos", link: "/puesto-y-equipos" },
			{ text: "Hubs y decisiones", link: "/hubs-y-decisiones" },
			{ text: "Migración", link: "/migracion" },
		],
	},
	{ text: "Referencia", link: "/referencia" },
	{ text: "FAQ", link: "/faq-y-glosario" },
	{ text: "Novedades", link: "/novedades" },
];

const navEn: DefaultTheme.NavItem[] = [
	{ text: "Getting started", link: "/en/getting-started" },
	{ text: "Visual tour", link: "/en/recorrido" },
	{ text: "Orchestrator", link: "/en/orquestador" },
	{
		text: "Guides",
		items: [
			{ text: "The pieces", link: "/en/piezas" },
			{ text: "Workstation & teams", link: "/en/puesto-y-equipos" },
			{ text: "Hubs & decisions", link: "/en/hubs-y-decisiones" },
			{ text: "Migration", link: "/en/migracion" },
		],
	},
	{ text: "Reference", link: "/en/referencia" },
	{ text: "FAQ", link: "/en/faq-y-glosario" },
	{ text: "What's new", link: "/en/novedades" },
];

const sidebarEs: DefaultTheme.SidebarItem[] = [
	{
		text: "Empezar",
		items: [
			{ text: "Primeros pasos", link: "/getting-started" },
			{ text: "Recorrido visual", link: "/recorrido" },
			{ text: "El orquestador", link: "/orquestador" },
			{ text: "Las piezas", link: "/piezas" },
		],
	},
	{
		text: "Trabajo y equipos",
		items: [
			{ text: "Puesto de trabajo y equipos", link: "/puesto-y-equipos" },
			{ text: "Hubs, catálogos y decisiones", link: "/hubs-y-decisiones" },
		],
	},
	{
		text: "Referencia",
		items: [
			{ text: "Referencia CLI y config", link: "/referencia" },
			{ text: "FAQ y glosario", link: "/faq-y-glosario" },
			{ text: "Migración", link: "/migracion" },
			{ text: "Troubleshooting", link: "/troubleshooting" },
			{ text: "Novedades", link: "/novedades" },
		],
	},
];

const sidebarEn: DefaultTheme.SidebarItem[] = [
	{
		text: "Get started",
		items: [
			{ text: "Getting started", link: "/en/getting-started" },
			{ text: "Visual tour", link: "/en/recorrido" },
			{ text: "The orchestrator", link: "/en/orquestador" },
			{ text: "The pieces", link: "/en/piezas" },
		],
	},
	{
		text: "Workflow & teams",
		items: [
			{ text: "Workstation & teams", link: "/en/puesto-y-equipos" },
			{ text: "Hubs, catalogs & decisions", link: "/en/hubs-y-decisiones" },
		],
	},
	{
		text: "Reference",
		items: [
			{ text: "CLI & config reference", link: "/en/referencia" },
			{ text: "FAQ & glossary", link: "/en/faq-y-glosario" },
			{ text: "Migration", link: "/en/migracion" },
			{ text: "Troubleshooting", link: "/en/troubleshooting" },
			{ text: "What's new", link: "/en/novedades" },
		],
	},
];

export default defineConfig({
	base: "/bond-docs/",
	cleanUrls: true,
	appearance: "dark",
	srcExclude: ["decisions/**"],
	lang: "es",
	title: "bond",
	description:
		"Entorno de desarrollo agéntico opinionado: conecta tus issues de GitHub o Jira con runs agénticos aislados e itera con buenas prácticas de desarrollo multiagente. Bond, un harness basado en pi, trabaja con Claude Code, Codex, Copilot y Antigravity.",
	head: [
		["link", { rel: "icon", type: "image/svg+xml", href: "/bond-docs/favicon.svg" }],
		["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
		["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" }],
		[
			"link",
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
			},
		],
		["meta", { property: "og:type", content: "website" }],
		["meta", { property: "og:site_name", content: "bond" }],
		["meta", { property: "og:image", content: "/bond-docs/og.png" }],
		["meta", { name: "twitter:card", content: "summary_large_image" }],
		["meta", { name: "twitter:image", content: "/bond-docs/og.png" }],
	],
	markdown: {
		// Una captura de /media/ con pareja «-dark» sale dos veces: la clara y la oscura, y
		// custom.css enseña la del tema que haya elegido la persona.
		config(md) {
			const image = md.renderer.rules.image!;
			md.renderer.rules.image = (tokens, idx, options, env, self) => {
				const token = tokens[idx];
				const src = token.attrGet("src") ?? "";
				const m = src.match(/^\/media\/(.+)\.(webp|png|jpg)$/);
				if (!m || !existsSync(`${media}${m[1]}-dark.${m[2]}`)) return image(tokens, idx, options, env, self);
				token.attrSet("loading", "lazy");
				token.attrSet("class", "bond-light");
				const light = image(tokens, idx, options, env, self);
				token.attrSet("src", `/media/${m[1]}-dark.${m[2]}`);
				token.attrSet("class", "bond-dark");
				const dark = image(tokens, idx, options, env, self);
				token.attrSet("src", src);
				return light + dark;
			};
		},
	},
	themeConfig: {
		logo: { light: "/logo-light.svg", dark: "/logo-dark.svg", alt: "bond" },
		siteTitle: false,
		socialLinks: [{ icon: "github", link: "https://github.com/bond-labs-hq" }],
		externalLinkIcon: true,
		search: {
			provider: "local",
			options: {
				locales: {
					root: {
						translations: {
							button: { buttonText: "Buscar", buttonAriaLabel: "Buscar" },
							modal: {
								noResultsText: "Sin resultados para",
								resetButtonTitle: "Borrar búsqueda",
								footer: { selectText: "elegir", navigateText: "moverse", closeText: "cerrar" },
							},
						},
					},
				},
			},
		},
	},
	locales: {
		root: {
			label: "Español",
			lang: "es",
			themeConfig: {
				nav: navEs,
				sidebar: sidebarEs,
				outline: { level: [2, 3], label: "En esta página" },
				docFooter: { prev: "Anterior", next: "Siguiente" },
				darkModeSwitchLabel: "Tema",
				lightModeSwitchTitle: "Cambiar a claro",
				darkModeSwitchTitle: "Cambiar a oscuro",
				sidebarMenuLabel: "Menú",
				returnToTopLabel: "Volver arriba",
				langMenuLabel: "Idioma",
				editLink: {
					pattern: `${REPO_DOCS}/edit/main/docs/:path`,
					text: "Editar esta página en GitHub",
				},
				notFound: {
					title: "Esta página no existe",
					quote: "Puede que se haya movido o renombrado.",
					linkText: "Volver al inicio",
				},
				footer: {
					message: `MIT · <a href="${REPO_ORCH}">bond-orchestrator</a> · <a href="https://github.com/bond-labs-hq/bond">bond CLI</a> · <a href="https://github.com/bond-labs-hq/bond-app">Bond app</a>`,
					copyright: "bond · 007 · licence to code",
				},
			},
		},
		en: {
			label: "English",
			lang: "en-US",
			link: "/en/",
			description:
				"An opinionated agentic dev environment: link your GitHub or Jira issues to isolated agentic runs and iterate with multi-agent development best practices. Bond, a pi-based harness, works with Claude Code, Codex, Copilot and Antigravity.",
			themeConfig: {
				nav: navEn,
				sidebar: sidebarEn,
				outline: { level: [2, 3], label: "On this page" },
				editLink: {
					pattern: `${REPO_DOCS}/edit/main/docs/:path`,
					text: "Edit this page on GitHub",
				},
				footer: {
					message: `MIT · <a href="${REPO_ORCH}">bond-orchestrator</a> · <a href="https://github.com/bond-labs-hq/bond">bond CLI</a> · <a href="https://github.com/bond-labs-hq/bond-app">Bond app</a>`,
					copyright: "bond · 007 · licence to code",
				},
			},
		},
	},
});
