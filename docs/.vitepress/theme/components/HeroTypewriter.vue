<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";

// Escribe «prefix + palabra», borra la palabra, escribe la siguiente... en bucle.
// La primera vez escribe la frase entera desde cero.
const props = defineProps<{
	prefix: string;
	words: string[];
}>();

const TYPE_MS = 70;
const DELETE_MS = 40;
const HOLD_MS = 1800;
const GAP_MS = 350;

// En SSR y sin JS se ve la frase completa con la primera palabra
const shown = ref(`${props.prefix} ${props.words[0] ?? ""}`);
const full = computed(() => `${props.prefix} ${props.words[0] ?? ""}`);
// La frase más larga reserva el hueco para que el hero no salte al cambiar de palabra
const longest = computed(() => {
	const word = [...props.words].sort((a, b) => b.length - a.length)[0] ?? "";
	return `${props.prefix} ${word}`;
});

let timer: ReturnType<typeof setTimeout> | undefined;
const wait = (ms: number) => new Promise<void>((r) => (timer = setTimeout(r, ms)));
let alive = true;

async function type(target: string) {
	while (alive && shown.value.length < target.length) {
		shown.value = target.slice(0, shown.value.length + 1);
		await wait(TYPE_MS);
	}
}

async function erase(downTo: number) {
	while (alive && shown.value.length > downTo) {
		shown.value = shown.value.slice(0, -1);
		await wait(DELETE_MS);
	}
}

async function run() {
	const base = `${props.prefix} `;
	shown.value = "";
	await wait(GAP_MS);
	let i = 0;
	while (alive) {
		await type(base + props.words[i]);
		await wait(HOLD_MS);
		await erase(base.length);
		await wait(GAP_MS);
		i = (i + 1) % props.words.length;
	}
}

onMounted(() => {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	if (props.words.length < 2) return;
	run();
});

onUnmounted(() => {
	alive = false;
	clearTimeout(timer);
});
</script>

<template>
	<span class="typewriter" :aria-label="full">
		<span class="typewriter-ghost" aria-hidden="true">{{ longest }}<span class="typewriter-caret" /></span>
		<span class="typewriter-live" aria-hidden="true">{{ shown }}<span class="typewriter-caret" /></span>
	</span>
</template>

<style scoped>
.typewriter {
	display: inline-grid;
}

.typewriter-ghost,
.typewriter-live {
	grid-area: 1 / 1;
}

.typewriter-ghost {
	visibility: hidden;
}

.typewriter-caret {
	display: inline-block;
	width: 0.08em;
	height: 0.95em;
	margin-left: 0.06em;
	vertical-align: -0.1em;
	background: currentColor;
	animation: typewriter-blink 1s step-end infinite;
}

@keyframes typewriter-blink {
	50% {
		opacity: 0;
	}
}

@media (prefers-reduced-motion: reduce) {
	.typewriter-caret {
		display: none;
	}
}
</style>
