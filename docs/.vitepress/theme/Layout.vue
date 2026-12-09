<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch, nextTick } from "vue";
import { useRoute, useData, withBase } from "vitepress";
import DefaultTheme from "vitepress/theme";
import QuickInstall from "./components/QuickInstall.vue";
import HeroArchitecture from "./components/HeroArchitecture.vue";
import { VERSIONS } from "../versions";

const { Layout } = DefaultTheme;
const route = useRoute();
const { frontmatter, lang } = useData();

const hero = computed(() => frontmatter.value?.hero || null);
const heroText = computed(() => hero.value?.text);
const heroTagline = computed(() => hero.value?.tagline);
const isEn = computed(() => lang.value.startsWith("en"));

let ticking = false;

function onScroll() {
	if (!ticking) {
		requestAnimationFrame(() => {
			checkScroll();
			ticking = false;
		});
		ticking = true;
	}
}

function checkScroll() {
	if (typeof window === "undefined") return;

	const heroEl = document.querySelector(".VPHero");
	const heroLogo = document.querySelector(".hero-brand-logo") as HTMLElement | null;

	if (!heroEl) {
		document.documentElement.classList.remove("has-hero-at-top");
		if (heroLogo) {
			heroLogo.style.transform = "";
			heroLogo.style.opacity = "";
		}
		return;
	}

	const sy = window.scrollY;
	if (sy < 72) {
		document.documentElement.classList.add("has-hero-at-top");
	} else {
		document.documentElement.classList.remove("has-hero-at-top");
	}

	if (heroLogo) {
		if (sy <= 0) {
			heroLogo.style.transform = "";
			heroLogo.style.opacity = "";
		} else if (sy < 180) {
			const p = sy / 180;
			const scale = 1 - p * 0.2;
			const opacity = 1 - p * 0.55;
			heroLogo.style.transform = `scale(${scale.toFixed(3)}) translateY(-${(sy * 0.12).toFixed(1)}px)`;
			heroLogo.style.opacity = opacity.toFixed(3);
		} else {
			heroLogo.style.transform = "scale(0.8) translateY(-22px)";
			heroLogo.style.opacity = "0.45";
		}
	}
}

onMounted(() => {
	nextTick(checkScroll);
	window.addEventListener("scroll", onScroll, { passive: true });
	window.addEventListener("resize", checkScroll, { passive: true });
});

onUnmounted(() => {
	if (typeof window !== "undefined") {
		window.removeEventListener("scroll", onScroll);
		window.removeEventListener("resize", checkScroll);
		document.documentElement.classList.remove("has-hero-at-top");
	}
});

watch(
	() => route.path,
	() => {
		nextTick(() => setTimeout(checkScroll, 50));
	}
);
</script>

<template>
	<Layout>
		<template #home-hero-info>

			<div class="hero-eyebrow">
				<span class="eyebrow-dot" aria-hidden="true" />
				<span>bond-orchestrator {{ VERSIONS.orchestrator }} · Bond {{ VERSIONS.bondApp }} · hc {{ VERSIONS.hc }} · bond {{ VERSIONS.bondCli }}</span>
			</div>
			<h1 class="heading">
				<div class="hero-logo-box">
					<img
						:src="withBase('/logo-dark.svg')"
						class="hero-brand-logo dark-only"
						alt="bond"
					/>
					<img
						:src="withBase('/logo-light.svg')"
						class="hero-brand-logo light-only"
						alt="bond"
					/>
				</div>
				<span v-if="heroText" class="text">{{ heroText }}</span>
			</h1>
			<p v-if="heroTagline" class="tagline">{{ heroTagline }}</p>
		</template>

		<template #home-hero-actions-after>
			<QuickInstall />
			<div class="hero-micro-note">
				{{
					isEn
						? "Node ≥ 22.15 · Docker · Linux, macOS & Windows"
						: "Node ≥ 22.15 · Docker · Linux, macOS y Windows"
				}}
			</div>
		</template>

		<template #home-hero-image>
			<HeroArchitecture />
		</template>
	</Layout>
</template>
