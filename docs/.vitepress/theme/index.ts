import DefaultTheme from "vitepress/theme";
import Layout from "./Layout.vue";
import Clip from "./Clip.vue";
import QuickInstall from "./components/QuickInstall.vue";
import "./style.css";
import "./custom.css";

export default {
	extends: DefaultTheme,
	Layout,
	enhanceApp({ app }) {
		app.component("QuickInstall", QuickInstall);
		// Los vídeos de docs/public/media/, en su versión clara y oscura
		app.component("Clip", Clip);
	},
};
