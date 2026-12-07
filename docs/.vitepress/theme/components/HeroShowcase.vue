<script setup lang="ts">
import { ref, computed } from "vue";
import { useData } from "vitepress";

const { lang } = useData();
const isEn = computed(() => lang.value.startsWith("en"));
const activeTab = ref<"board" | "run">("board");
</script>

<template>
	<div class="showcase-shell" role="region" :aria-label="isEn ? 'Bond orchestrator preview' : 'Vista previa de Bond y el orquestador'">
		<div class="showcase-glow" aria-hidden="true" />
		<div class="showcase-window">
			<!-- Top window bar -->
			<div class="showcase-titlebar">
				<div class="showcase-dots" aria-hidden="true">
					<span class="dot red" />
					<span class="dot yellow" />
					<span class="dot green" />
				</div>
				<div class="showcase-tabs" role="tablist">
					<button
						type="button"
						role="tab"
						:aria-selected="activeTab === 'board'"
						class="showcase-tab"
						:class="{ active: activeTab === 'board' }"
						@click="activeTab = 'board'"
					>
						<span class="tab-dot cyan" />
						bond-board
					</button>
					<button
						type="button"
						role="tab"
						:aria-selected="activeTab === 'run'"
						class="showcase-tab"
						:class="{ active: activeTab === 'run' }"
						@click="activeTab = 'run'"
					>
						<span class="tab-dot mint" />
						run · hc (t1..t2)
					</button>
				</div>
				<div class="showcase-status-pill">
					<span class="pulse" />
					<span>127.0.0.1:6969</span>
				</div>
			</div>

			<!-- Tab 1: Kanban Board -->
			<div v-if="activeTab === 'board'" class="showcase-board">
				<div class="board-col">
					<div class="col-head">
						<span class="col-name">Ready</span>
						<span class="col-count">1</span>
					</div>
					<div class="ticket-card">
						<div class="ticket-top">
							<span class="ticket-key">JIRA-418</span>
							<span class="pill-tag indigo">hub</span>
						</div>
						<div class="ticket-title">
							{{ isEn ? "Checkout webhook retry" : "Reintentos en webhook de pagos" }}
						</div>
						<div class="ticket-meta">
							<span>codex</span>
							<span>2 repos</span>
						</div>
					</div>
				</div>

				<div class="board-col col-active">
					<div class="col-head">
						<span class="col-name cyan">Running</span>
						<span class="col-count cyan">2</span>
					</div>
					<div class="ticket-card active-card">
						<div class="ticket-top">
							<span class="ticket-key">GH #142</span>
							<span class="pill-tag mint">docker</span>
						</div>
						<div class="ticket-title">
							{{ isEn ? "OAuth PKCE relay & tests" : "Relay OAuth PKCE y tests" }}
						</div>
						<div class="ticket-agents">
							<span class="agent-chip"><b>t1</b> gru · claude</span>
							<span class="agent-chip sub"><b>t2</b> kevin · pi</span>
						</div>
						<div class="ticket-progress">
							<div class="progress-bar" style="width: 72%" />
						</div>
					</div>

					<div class="ticket-card">
						<div class="ticket-top">
							<span class="ticket-key">feat/i18n</span>
							<span class="pill-tag cyan">verifying</span>
						</div>
						<div class="ticket-title">
							{{ isEn ? "Locale switcher sync" : "Sincronizar selector de idioma" }}
						</div>
						<div class="ticket-meta">
							<span>pi</span>
							<span>npm test…</span>
						</div>
					</div>
				</div>

				<div class="board-col">
					<div class="col-head">
						<span class="col-name amber">Waiting</span>
						<span class="col-count">1</span>
					</div>
					<div class="ticket-card">
						<div class="ticket-top">
							<span class="ticket-key">AZ-89</span>
							<span class="pill-tag amber">ask #1</span>
						</div>
						<div class="ticket-title">
							{{ isEn ? "Confirm schema migration?" : "¿Confirmar migración de esquema?" }}
						</div>
						<div class="ticket-meta">
							<span>agy</span>
							<span>{{ isEn ? "waiting input" : "espera respuesta" }}</span>
						</div>
					</div>
				</div>

				<div class="board-col">
					<div class="col-head">
						<span class="col-name mint">Finished</span>
						<span class="col-count mint">1</span>
					</div>
					<div class="ticket-card done-card">
						<div class="ticket-top">
							<span class="ticket-key">fix/sync</span>
							<span class="pill-tag green">PR #84</span>
						</div>
						<div class="ticket-title">
							{{ isEn ? "Clean stale worktree locks" : "Limpiar locks huérfanos" }}
						</div>
						<div class="ticket-meta">
							<span>verify 3/3 ✔</span>
							<span>feat/fix-sync</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Tab 2: Live Container & hc Terminals -->
			<div v-else class="showcase-run">
				<div class="run-sidebar">
					<div class="run-sidebar-label">{{ isEn ? "ACTIVE RUN" : "RUN ACTIVO" }}</div>
					<div class="run-machine">
						<span class="dot-live" />
						<span>bond-run-142</span>
					</div>
					<div class="run-sidebar-label mt">{{ isEn ? "AGENTS (hc ls)" : "AGENTES (hc ls)" }}</div>
					<div class="agent-row active">
						<span class="agent-state working" />
						<div class="agent-info">
							<span class="agent-name">t1 · gru</span>
							<span class="agent-sub">claude · {{ isEn ? "orchestrating" : "orquestando" }}</span>
						</div>
					</div>
					<div class="agent-row">
						<span class="agent-state done" />
						<div class="agent-info">
							<span class="agent-name">t2 · kevin</span>
							<span class="agent-sub">pi · feat/oauth-api</span>
						</div>
					</div>
					<div class="run-security-box">
						<div class="sec-title">stdin · loopback</div>
						<div class="sec-line">✔ {{ isEn ? "GH token on host only" : "Token GH solo en host" }}</div>
						<div class="sec-line">✔ FIFO /var/run/bond-app</div>
					</div>
				</div>

				<div class="run-terminal">
					<div class="term-bar">
						<span>t1 · gru [claude] — /workspace/repo</span>
						<span class="term-badge">bond-app-runner:p5</span>
					</div>
					<div class="term-body">
						<div class="t-line dim">$ bond team feat/oauth-api:pi</div>
						<div class="t-line mint">✔ {{ isEn ? "Worktree ready · delegated t2 (kevin)" : "Worktree listo · delegado t2 (kevin)" }}</div>
						<div class="t-line norm">[kevin] {{ isEn ? "Added PKCE verifier + unit tests (14/14 pass)" : "PKCE verifier + tests unitarios (14/14 pasan)" }}</div>
						<div class="t-line cyan">[gru] {{ isEn ? "Collecting report & requesting delivery…" : "Recogiendo informe y pidiendo entrega…" }}</div>
						<div class="t-line dim">$ bond-app pr</div>
						<div class="t-line yellow">▸ verify: npm test && npm run typecheck → OK (0)</div>
						<div class="t-line mint">✔ {{ isEn ? "Host pushed feat/oauth-api → PR #143 opened" : "Host empujó feat/oauth-api → PR #143 abierta" }}</div>
						<div class="t-line cursor">❯ <span class="blink">_</span></div>
					</div>
				</div>
			</div>

			<!-- Bottom bar -->
			<div class="showcase-footer">
				<span>{{ isEn ? "1 container / run" : "1 contenedor / run" }}</span>
				<span>·</span>
				<span>{{ isEn ? "credentials via stdin" : "credenciales por stdin" }}</span>
				<span>·</span>
				<span>{{ isEn ? "interactive preview — click tabs" : "vista interactiva — pulsa las pestañas" }}</span>
			</div>
		</div>
	</div>
</template>

<style scoped>
.showcase-shell {
	position: relative;
	width: 100%;
	max-width: 720px;
	margin: 0 auto;
}

.showcase-glow {
	position: absolute;
	inset: -16px;
	border-radius: 28px;
	background: radial-gradient(
		ellipse at 65% 35%,
		rgba(16, 229, 194, 0.16),
		rgba(6, 182, 212, 0.12) 40%,
		rgba(99, 102, 241, 0.12) 70%,
		transparent 80%
	);
	filter: blur(28px);
	pointer-events: none;
	z-index: 0;
}

.showcase-window {
	position: relative;
	z-index: 1;
	background: #0a101d;
	border: 1px solid rgba(148, 163, 184, 0.18);
	border-radius: 14px;
	overflow: hidden;
	box-shadow:
		0 24px 60px -16px rgba(0, 0, 0, 0.6),
		0 0 0 1px rgba(255, 255, 255, 0.04) inset;
	text-align: left;
	color: #e2e8f0;
	font-family: var(--vp-font-family-base);
}

.showcase-titlebar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	padding: 10px 14px;
	background: #0f172a;
	border-bottom: 1px solid rgba(148, 163, 184, 0.12);
}

.showcase-dots {
	display: flex;
	gap: 6px;
	flex-shrink: 0;
}

.dot {
	width: 10px;
	height: 10px;
	border-radius: 50%;
}
.dot.red { background: #ef4444; }
.dot.yellow { background: #f59e0b; }
.dot.green { background: #10b981; }

.showcase-tabs {
	display: flex;
	gap: 6px;
}

.showcase-tab {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	padding: 4px 10px;
	border-radius: 7px;
	font-family: var(--vp-font-family-mono);
	font-size: 11.5px;
	font-weight: 600;
	color: #94a3b8;
	background: transparent;
	border: 1px solid transparent;
	cursor: pointer;
	transition: all 140ms ease;
}

.showcase-tab:hover {
	color: #f8fafc;
	background: rgba(255, 255, 255, 0.05);
}

.showcase-tab.active {
	color: #f8fafc;
	background: rgba(16, 229, 194, 0.1);
	border-color: rgba(16, 229, 194, 0.35);
}

.tab-dot {
	width: 6px;
	height: 6px;
	border-radius: 50%;
}
.tab-dot.cyan { background: #22d3ee; }
.tab-dot.mint { background: #10e5c2; }

.showcase-status-pill {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	padding: 3px 9px;
	border-radius: 999px;
	background: rgba(16, 229, 194, 0.08);
	border: 1px solid rgba(16, 229, 194, 0.25);
	font-family: var(--vp-font-family-mono);
	font-size: 10.5px;
	color: #6ee7b7;
	flex-shrink: 0;
}

.pulse {
	width: 6px;
	height: 6px;
	border-radius: 50%;
	background: #10e5c2;
	box-shadow: 0 0 8px #10e5c2;
}

@media (max-width: 560px) {
	.showcase-status-pill {
		display: none;
	}
}

/* Board view */
.showcase-board {
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 10px;
	padding: 14px;
	min-height: 274px;
	background: linear-gradient(180deg, #090e1a 0%, #0b1221 100%);
}

@media (max-width: 639px) {
	.showcase-board {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}

.board-col {
	background: rgba(15, 23, 42, 0.55);
	border: 1px solid rgba(148, 163, 184, 0.1);
	border-radius: 10px;
	padding: 9px;
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.board-col.col-active {
	border-color: rgba(34, 211, 238, 0.28);
	background: rgba(15, 23, 42, 0.8);
}

.col-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-family: var(--vp-font-family-mono);
	font-size: 10.5px;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	color: #94a3b8;
	padding: 0 2px;
}

.col-name.cyan { color: #22d3ee; }
.col-name.amber { color: #fbbf24; }
.col-name.mint { color: #10e5c2; }

.col-count {
	padding: 1px 6px;
	border-radius: 999px;
	background: rgba(148, 163, 184, 0.12);
	font-size: 10px;
}
.col-count.cyan { background: rgba(34, 211, 238, 0.14); color: #22d3ee; }
.col-count.mint { background: rgba(16, 229, 194, 0.14); color: #10e5c2; }

.ticket-card {
	background: #111b2e;
	border: 1px solid rgba(148, 163, 184, 0.12);
	border-radius: 8px;
	padding: 8px 9px;
	display: flex;
	flex-direction: column;
	gap: 5px;
}

.ticket-card.active-card {
	border-color: rgba(16, 229, 194, 0.45);
	box-shadow: 0 0 18px -6px rgba(16, 229, 194, 0.3);
}

.ticket-card.done-card {
	border-color: rgba(16, 185, 129, 0.35);
}

.ticket-top {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 4px;
}

.ticket-key {
	font-family: var(--vp-font-family-mono);
	font-size: 10px;
	font-weight: 600;
	color: #94a3b8;
}

.pill-tag {
	font-family: var(--vp-font-family-mono);
	font-size: 9.5px;
	font-weight: 700;
	padding: 1px 6px;
	border-radius: 5px;
}
.pill-tag.mint { background: rgba(16, 229, 194, 0.15); color: #10e5c2; }
.pill-tag.cyan { background: rgba(34, 211, 238, 0.15); color: #38bdf8; }
.pill-tag.indigo { background: rgba(129, 140, 248, 0.18); color: #a5b4fc; }
.pill-tag.amber { background: rgba(245, 158, 11, 0.18); color: #fcd34d; }
.pill-tag.green { background: rgba(16, 185, 129, 0.18); color: #6ee7b7; }

.ticket-title {
	font-size: 11.5px;
	font-weight: 600;
	line-height: 1.35;
	color: #f1f5f9;
}

.ticket-meta {
	display: flex;
	justify-content: space-between;
	gap: 4px;
	font-family: var(--vp-font-family-mono);
	font-size: 9.5px;
	color: #64748b;
}

.ticket-agents {
	display: flex;
	flex-direction: column;
	gap: 3px;
}

.agent-chip {
	font-family: var(--vp-font-family-mono);
	font-size: 9.5px;
	color: #cbd5e1;
	background: rgba(16, 229, 194, 0.08);
	padding: 2px 6px;
	border-radius: 4px;
}
.agent-chip.sub {
	background: rgba(56, 189, 248, 0.08);
}

.ticket-progress {
	height: 4px;
	border-radius: 999px;
	background: rgba(148, 163, 184, 0.16);
	overflow: hidden;
	margin-top: 2px;
}

.progress-bar {
	height: 100%;
	border-radius: 999px;
	background: linear-gradient(90deg, #10e5c2, #22d3ee);
}

/* Run view */
.showcase-run {
	display: grid;
	grid-template-columns: 205px minmax(0, 1fr);
	min-height: 274px;
	background: #090e1a;
}

@media (max-width: 639px) {
	.showcase-run {
		grid-template-columns: 1fr;
	}
}

.run-sidebar {
	padding: 12px;
	background: #0c1322;
	border-right: 1px solid rgba(148, 163, 184, 0.12);
	display: flex;
	flex-direction: column;
	gap: 6px;
}

.run-sidebar-label {
	font-family: var(--vp-font-family-mono);
	font-size: 9.5px;
	font-weight: 700;
	letter-spacing: 0.08em;
	color: #64748b;
}
.run-sidebar-label.mt {
	margin-top: 6px;
}

.run-machine {
	display: flex;
	align-items: center;
	gap: 7px;
	font-family: var(--vp-font-family-mono);
	font-size: 11.5px;
	font-weight: 600;
	color: #f8fafc;
}

.dot-live {
	width: 7px;
	height: 7px;
	border-radius: 50%;
	background: #10e5c2;
}

.agent-row {
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 6px 8px;
	border-radius: 7px;
	background: rgba(255, 255, 255, 0.03);
	border: 1px solid transparent;
}
.agent-row.active {
	background: rgba(16, 229, 194, 0.08);
	border-color: rgba(16, 229, 194, 0.25);
}

.agent-state {
	width: 7px;
	height: 7px;
	border-radius: 50%;
	flex-shrink: 0;
}
.agent-state.working { background: #22d3ee; }
.agent-state.done { background: #10e5c2; }

.agent-info {
	display: flex;
	flex-direction: column;
	min-width: 0;
}
.agent-name {
	font-family: var(--vp-font-family-mono);
	font-size: 11px;
	font-weight: 600;
	color: #f1f5f9;
}
.agent-sub {
	font-family: var(--vp-font-family-mono);
	font-size: 9.5px;
	color: #94a3b8;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.run-security-box {
	margin-top: auto;
	padding: 8px;
	border-radius: 7px;
	background: rgba(16, 229, 194, 0.05);
	border: 1px solid rgba(16, 229, 194, 0.16);
	font-family: var(--vp-font-family-mono);
	font-size: 9.5px;
	color: #94a3b8;
	display: flex;
	flex-direction: column;
	gap: 3px;
}
.sec-title {
	color: #10e5c2;
	font-weight: 700;
}

.run-terminal {
	display: flex;
	flex-direction: column;
}

.term-bar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	padding: 8px 12px;
	background: #0e1627;
	border-bottom: 1px solid rgba(148, 163, 184, 0.1);
	font-family: var(--vp-font-family-mono);
	font-size: 10.5px;
	color: #94a3b8;
}

.term-badge {
	padding: 1px 6px;
	border-radius: 4px;
	background: rgba(129, 140, 248, 0.14);
	color: #a5b4fc;
	font-size: 9.5px;
}

.term-body {
	padding: 12px 14px;
	font-family: var(--vp-font-family-mono);
	font-size: 11.5px;
	line-height: 1.65;
	display: flex;
	flex-direction: column;
	gap: 2px;
}

.t-line.dim { color: #64748b; }
.t-line.norm { color: #cbd5e1; }
.t-line.mint { color: #10e5c2; }
.t-line.cyan { color: #38bdf8; }
.t-line.yellow { color: #fcd34d; }
.t-line.cursor { color: #22d3ee; margin-top: 4px; }

.blink {
	animation: blink 1.1s steps(2, start) infinite;
}

@keyframes blink {
	to {
		visibility: hidden;
	}
}

.showcase-footer {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 8px;
	padding: 8px 14px;
	background: #0d1424;
	border-top: 1px solid rgba(148, 163, 184, 0.1);
	font-family: var(--vp-font-family-mono);
	font-size: 10.5px;
	color: #64748b;
}
</style>
