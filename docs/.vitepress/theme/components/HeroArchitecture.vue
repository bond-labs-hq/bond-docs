<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";
import { VERSIONS } from "../../versions";

const { lang } = useData();
const isEn = computed(() => lang.value.startsWith("en"));
</script>

<template>
	<div
		class="arch-card"
		role="region"
		:aria-label="isEn ? 'bond-orchestrator architecture overview' : 'Esquema de arquitectura de bond-orchestrator'"
	>
		<div class="arch-glow" aria-hidden="true" />
		<div class="arch-frame">
			<div class="arch-header">
				<span class="arch-kicker">
					{{ isEn ? "ARCHITECTURE · LOCAL HOST" : "ARQUITECTURA · ANFITRIÓN LOCAL" }}
				</span>
				<span class="arch-badge">127.0.0.1:6969</span>
			</div>

			<!-- Host layer -->
			<div class="arch-row-two">
				<div class="arch-node">
					<div class="node-title">Bond <span class="node-ver">v{{ VERSIONS.bondApp }}</span></div>
					<div class="node-sub">
						{{ isEn ? "Desktop app · bond-board & consoles" : "App de escritorio · tablero y consolas" }}
					</div>
				</div>
				<div class="arch-arrow-h" aria-hidden="true">⇄ token 0600</div>
				<div class="arch-node accent">
					<div class="node-title">bond-orchestrator <span class="node-ver">v{{ VERSIONS.orchestrator }}</span></div>
					<div class="node-sub">
						{{ isEn ? "Local API · queue · host git push" : "API local · cola · git push desde host" }}
					</div>
				</div>
			</div>

			<!-- Secure boundary -->
			<div class="arch-bridge">
				<span>docker exec (hc)</span>
				<span class="sep">·</span>
				<span>{{ isEn ? "credentials via stdin" : "credenciales por stdin" }}</span>
				<span class="sep">·</span>
				<span>FIFO /var/run/bond-app/pr.fifo</span>
			</div>

			<!-- Isolated container -->
			<div class="arch-container">
				<div class="container-head">
					<span class="dot-live" />
					<span class="container-name">bond-app-runner:p5</span>
					<span class="container-tag">
						{{ isEn ? "1 isolated container / run" : "1 contenedor aislado / run" }}
					</span>
				</div>
				<div class="container-grid">
					<div class="sub-box">
						<div class="sub-label">hc · bond-&lt;run&gt;</div>
						<div class="sub-text">
							{{ isEn ? "t1 gru (lead) · t2..tn minions" : "t1 gru (orquestador) · t2..tn minions" }}
						</div>
					</div>
					<div class="sub-box">
						<div class="sub-label">bond CLI · v{{ VERSIONS.bondCli }}</div>
						<div class="sub-text">
							{{ isEn ? "bond init · bond team · hub.toml" : "bond init · bond team · hub.toml" }}
						</div>
					</div>
				</div>
			</div>

			<!-- Host delivery -->
			<div class="arch-footer-flow">
				<span class="flow-pill">bond-app pr</span>
				<span aria-hidden="true">→</span>
				<span>verify_commands</span>
				<span aria-hidden="true">→</span>
				<span>feat/&lt;ticket&gt;</span>
				<span aria-hidden="true">→</span>
				<span class="flow-pill ok">{{ isEn ? "GitHub / Azure PR" : "PR en GitHub / Azure" }}</span>
			</div>
		</div>
	</div>
</template>

<style scoped>
.arch-card {
	position: relative;
	width: 100%;
	max-width: 660px;
	margin: 0 auto;
}

.arch-glow {
	position: absolute;
	inset: -14px;
	border-radius: 26px;
	background: radial-gradient(
		ellipse at 50% 35%,
		rgba(56, 189, 248, 0.14),
		rgba(52, 67, 251, 0.12) 45%,
		rgba(16, 185, 129, 0.08) 75%,
		transparent 85%
	);
	filter: blur(26px);
	pointer-events: none;
	z-index: 0;
}

.arch-frame {
	position: relative;
	z-index: 1;
	background: #0d1118;
	border: 1px solid #222d42;
	border-radius: 14px;
	padding: 18px;
	color: #f8fafc;
	text-align: left;
	box-shadow: 0 22px 52px -18px rgba(0, 0, 0, 0.55);
	display: flex;
	flex-direction: column;
	gap: 12px;
}

.arch-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
}

.arch-kicker {
	font-family: var(--vp-font-family-mono);
	font-size: 11px;
	font-weight: 700;
	letter-spacing: 0.06em;
	color: #8da0ba;
}

.arch-badge {
	font-family: var(--vp-font-family-mono);
	font-size: 11px;
	font-weight: 600;
	padding: 2px 8px;
	border-radius: 999px;
	background: rgba(56, 189, 248, 0.12);
	border: 1px solid rgba(56, 189, 248, 0.3);
	color: #38bdf8;
}

.arch-row-two {
	display: grid;
	grid-template-columns: 1fr auto 1fr;
	align-items: center;
	gap: 10px;
}

@media (max-width: 560px) {
	.arch-row-two {
		grid-template-columns: 1fr;
	}
	.arch-arrow-h {
		text-align: center;
	}
}

.arch-node {
	background: #121721;
	border: 1px solid #222d42;
	border-radius: 10px;
	padding: 12px;
}

.arch-node.accent {
	border-color: rgba(56, 189, 248, 0.4);
}

.node-title {
	font-family: var(--vp-font-family-mono);
	font-size: 13px;
	font-weight: 700;
	color: #f8fafc;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 6px;
}

.node-ver {
	font-size: 10.5px;
	font-weight: 600;
	color: #38bdf8;
}

.node-sub {
	margin-top: 4px;
	font-size: 12px;
	line-height: 1.4;
	color: #94a3b8;
}

.arch-arrow-h {
	font-family: var(--vp-font-family-mono);
	font-size: 10.5px;
	color: #8da0ba;
	white-space: nowrap;
}

.arch-bridge {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 6px;
	padding: 6px 10px;
	border-radius: 8px;
	background: #171e2c;
	border: 1px dashed #2e3d59;
	font-family: var(--vp-font-family-mono);
	font-size: 11px;
	color: #94a3b8;
}

.arch-bridge .sep {
	color: #64748b;
}

.arch-container {
	background: #07090e;
	border: 1px solid rgba(52, 211, 153, 0.32);
	border-radius: 11px;
	padding: 12px;
	display: flex;
	flex-direction: column;
	gap: 10px;
}

.container-head {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 8px;
}

.dot-live {
	width: 7px;
	height: 7px;
	border-radius: 50%;
	background: #34d399;
}

.container-name {
	font-family: var(--vp-font-family-mono);
	font-size: 12px;
	font-weight: 700;
	color: #f8fafc;
}

.container-tag {
	margin-left: auto;
	font-family: var(--vp-font-family-mono);
	font-size: 10.5px;
	color: #34d399;
}

.container-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 8px;
}

@media (max-width: 520px) {
	.container-grid {
		grid-template-columns: 1fr;
	}
}

.sub-box {
	background: #121721;
	border: 1px solid #222d42;
	border-radius: 8px;
	padding: 9px 10px;
}

.sub-label {
	font-family: var(--vp-font-family-mono);
	font-size: 11.5px;
	font-weight: 700;
	color: #38bdf8;
}

.sub-text {
	margin-top: 3px;
	font-family: var(--vp-font-family-mono);
	font-size: 11px;
	color: #94a3b8;
}

.arch-footer-flow {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
	gap: 7px;
	padding-top: 4px;
	font-family: var(--vp-font-family-mono);
	font-size: 11px;
	color: #94a3b8;
}

.flow-pill {
	padding: 2px 8px;
	border-radius: 6px;
	background: #171e2c;
	border: 1px solid #222d42;
	color: #f8fafc;
	font-weight: 600;
}

.flow-pill.ok {
	background: rgba(52, 211, 153, 0.12);
	border-color: rgba(52, 211, 153, 0.35);
	color: #34d399;
}
</style>
