<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useData, withBase } from "vitepress";
// El vídeo promocional como imagen del hero de la portada: arranca solo, en silencio y en
// bucle (los navegadores solo dejan arrancar solos los vídeos mudos); un botón da el sonido
// y otro lo pone a pantalla completa (también con doble clic). Siempre empieza en silencio.
const { lang } = useData();
const es = computed(() => lang.value.startsWith("es"));
const name = computed(() => (es.value ? "promo-es" : "promo-en"));
const box = ref<HTMLDivElement>();
const video = ref<HTMLVideoElement>();
const muted = ref(true);
const full = ref(false);
const soundLabel = computed(() =>
	es.value ? (muted.value ? "Activar sonido" : "Silenciar") : muted.value ? "Sound on" : "Mute",
);
const fullLabel = computed(() =>
	es.value ? (full.value ? "Salir de pantalla completa" : "Pantalla completa") : full.value ? "Exit full screen" : "Full screen",
);
function toggleSound() {
	const v = video.value;
	if (!v) return;
	muted.value = !muted.value;
	v.muted = muted.value;
	if (!muted.value) {
		v.currentTime = 0;
		v.play();
	}
}
function toggleFull() {
	const el = box.value as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | undefined;
	const v = video.value as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | undefined;
	if (document.fullscreenElement) return void document.exitFullscreen();
	if (el?.requestFullscreen) el.requestFullscreen();
	else if (el?.webkitRequestFullscreen) el.webkitRequestFullscreen();
	else v?.webkitEnterFullscreen?.(); // iPhone: solo el propio vídeo puede ir a pantalla completa
}
function onFull() {
	full.value = document.fullscreenElement === box.value;
}
onMounted(() => document.addEventListener("fullscreenchange", onFull));
onUnmounted(() => document.removeEventListener("fullscreenchange", onFull));
</script>
<template>
	<div ref="box" class="hero-video" :class="{ 'is-full': full }">
		<video ref="video" :key="name" :src="withBase(`/media/${name}.mp4`)"
			:poster="withBase(`/media/${name}.jpg`)" autoplay muted loop playsinline
			preload="auto" @click="toggleSound" @dblclick.prevent="toggleFull" />
		<div class="hero-video-controls">
			<button type="button" class="hero-video-btn" :aria-label="soundLabel" @click="toggleSound">
				<span aria-hidden="true">{{ muted ? "🔇" : "🔊" }}</span> {{ soundLabel }}
			</button>
			<button type="button" class="hero-video-btn" :aria-label="fullLabel" :title="fullLabel" @click="toggleFull">
				<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
					<path v-if="!full" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
					<path v-else d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
				</svg>
			</button>
		</div>
	</div>
</template>
