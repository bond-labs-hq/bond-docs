<script setup lang="ts">
import { computed, ref } from "vue";
import { useData, withBase } from "vitepress";
// El vídeo promocional como imagen del hero de la portada: arranca solo, en silencio y en
// bucle (los navegadores solo dejan arrancar solos los vídeos mudos); el botón da el sonido.
const { lang } = useData();
const name = computed(() => (lang.value.startsWith("es") ? "promo-es" : "promo-en"));
const video = ref<HTMLVideoElement>();
const muted = ref(true);
const label = computed(() =>
	lang.value.startsWith("es")
		? muted.value ? "Activar sonido" : "Silenciar"
		: muted.value ? "Sound on" : "Mute",
);
function toggle() {
	const v = video.value;
	if (!v) return;
	muted.value = !muted.value;
	v.muted = muted.value;
	if (!muted.value) {
		v.currentTime = 0;
		v.play();
	}
}
</script>
<template>
	<div class="hero-video">
		<video ref="video" :key="name" :src="withBase(`/media/${name}.mp4`)"
			:poster="withBase(`/media/${name}.jpg`)" autoplay muted loop playsinline
			preload="auto" @click="toggle" />
		<button type="button" class="hero-video-sound" :aria-label="label" @click="toggle">
			<span aria-hidden="true">{{ muted ? "🔇" : "🔊" }}</span> {{ label }}
		</button>
	</div>
</template>
