<script setup lang="ts">
import { withBase } from "vitepress";
// Un vídeo de docs/public/media/ en sus dos versiones (tema claro y «-dark»); custom.css
// enseña la del tema elegido. preload="none": la otra no se descarga. Con `single`, un
// solo vídeo para los dos temas (el promocional, que va en oscuro).
const props = defineProps<{ name: string; caption?: string; single?: boolean }>();
const versions = props.single ? [{ s: "", c: "" }] : [{ s: "", c: "bond-light" }, { s: "-dark", c: "bond-dark" }];
</script>
<template>
	<figure class="bond-media">
		<video v-for="v in versions" :key="v.s" :class="v.c"
			:src="withBase(`/media/${name}${v.s}.mp4`)" :poster="withBase(`/media/${name}${v.s}.jpg`)"
			controls playsinline preload="none" :muted="!single" />
		<figcaption v-if="caption">{{ caption }}</figcaption>
	</figure>
</template>
