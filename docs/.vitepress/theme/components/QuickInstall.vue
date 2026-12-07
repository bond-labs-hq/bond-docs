<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from "vue";
import { useData } from "vitepress";

const props = withDefaults(
	defineProps<{
		command?: string;
	}>(),
	{
		command: "npx -y @bond-labs-hq/bond-orchestrator@latest setup",
	}
);

const { lang } = useData();
const isEn = computed(() => lang.value.startsWith("en"));
const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | null = null;

async function copyCommand() {
	try {
		if (navigator?.clipboard?.writeText) {
			await navigator.clipboard.writeText(props.command);
		} else {
			fallbackCopy(props.command);
		}
	} catch {
		fallbackCopy(props.command);
	}

	copied.value = true;
	if (timer) clearTimeout(timer);
	timer = setTimeout(() => {
		copied.value = false;
	}, 2000);
}

function fallbackCopy(text: string) {
	const ta = document.createElement("textarea");
	ta.value = text;
	ta.setAttribute("readonly", "");
	ta.style.position = "fixed";
	ta.style.top = "-9999px";
	ta.style.left = "-9999px";
	document.body.appendChild(ta);
	ta.select();
	try {
		document.execCommand("copy");
	} finally {
		document.body.removeChild(ta);
	}
}

onBeforeUnmount(() => {
	if (timer) clearTimeout(timer);
});
</script>

<template>
	<div class="quick-install-wrapper">
		<div
			class="quick-install-box"
			:class="{ 'is-copied': copied }"
			role="button"
			tabindex="0"
			:aria-label="(isEn ? 'Copy command: ' : 'Copiar comando: ') + command"
			@click="copyCommand"
			@keydown.enter.prevent="copyCommand"
			@keydown.space.prevent="copyCommand"
		>
			<div class="quick-install-content">
				<span class="quick-install-prompt" aria-hidden="true">$</span>
				<code class="quick-install-cmd">{{ command }}</code>
			</div>

			<button
				type="button"
				class="quick-install-btn"
				:class="{ 'is-copied': copied }"
				:title="
					copied
						? isEn
							? 'Copied to clipboard!'
							: '¡Copiado al portapapeles!'
						: isEn
							? 'Copy to clipboard'
							: 'Copiar al portapapeles'
				"
				:aria-label="
					copied ? (isEn ? 'Copied' : 'Copiado') : isEn ? 'Copy' : 'Copiar'
				"
			>
				<svg
					v-if="!copied"
					viewBox="0 0 24 24"
					width="14"
					height="14"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
					<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
				</svg>
				<svg
					v-else
					viewBox="0 0 24 24"
					width="14"
					height="14"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<polyline points="20 6 9 17 4 12" />
				</svg>
				<span class="btn-label">
					{{ copied ? (isEn ? "Copied" : "Copiado") : isEn ? "Copy" : "Copiar" }}
				</span>
			</button>
		</div>
	</div>
</template>

<style scoped>
.quick-install-wrapper {
	margin-top: 22px;
	width: 100%;
	max-width: 540px;
}

@media (max-width: 959px) {
	.quick-install-wrapper {
		margin-left: auto;
		margin-right: auto;
	}
}

.quick-install-box {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 10px;
	background: var(--bond-terminal-bg);
	border: 1px solid var(--bond-terminal-border);
	border-radius: 11px;
	padding: 8px 10px 8px 14px;
	cursor: pointer;
	box-shadow: 0 10px 28px -10px rgba(0, 0, 0, 0.35);
	transition:
		border-color 160ms ease,
		box-shadow 160ms ease,
		transform 160ms ease;
	user-select: none;
}

.quick-install-box:hover {
	border-color: var(--vp-c-brand-1);
	box-shadow:
		0 12px 32px -10px rgba(0, 0, 0, 0.45),
		0 0 0 1px rgba(16, 229, 194, 0.16);
}

.quick-install-box:focus-visible {
	outline: 2px solid var(--vp-c-brand-1);
	outline-offset: 2px;
}

.quick-install-box.is-copied {
	border-color: #10e5c2;
}

.quick-install-content {
	display: flex;
	align-items: center;
	gap: 8px;
	min-width: 0;
	overflow: hidden;
}

.quick-install-prompt {
	font-family: var(--vp-font-family-mono);
	font-size: 13.5px;
	font-weight: 700;
	color: #10e5c2;
	flex-shrink: 0;
}

.quick-install-cmd {
	font-family: var(--vp-font-family-mono);
	font-size: 13px;
	font-weight: 500;
	color: #e2e8f0;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
	background: transparent;
	padding: 0;
}

.quick-install-btn {
	display: inline-flex;
	align-items: center;
	gap: 5px;
	padding: 5px 10px;
	border-radius: 7px;
	background: rgba(255, 255, 255, 0.07);
	border: 1px solid rgba(255, 255, 255, 0.12);
	color: #cbd5e1;
	font-family: var(--vp-font-family-mono);
	font-size: 11.5px;
	font-weight: 600;
	cursor: pointer;
	flex-shrink: 0;
	transition: all 150ms ease;
}

.quick-install-box:hover .quick-install-btn {
	color: #ffffff;
	background: rgba(255, 255, 255, 0.12);
	border-color: rgba(255, 255, 255, 0.24);
}

.quick-install-btn.is-copied {
	background: rgba(16, 229, 194, 0.16);
	border-color: #10e5c2;
	color: #10e5c2;
}

.btn-label {
	line-height: 1;
}

@media (max-width: 639px) {
	.quick-install-cmd {
		font-size: 11.5px;
	}
	.btn-label {
		display: none;
	}
}
</style>
