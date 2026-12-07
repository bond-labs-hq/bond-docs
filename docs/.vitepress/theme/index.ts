import DefaultTheme from "vitepress/theme";
import Layout from "./Layout.vue";
import QuickInstall from "./components/QuickInstall.vue";
import "./style.css";

export default {
	extends: DefaultTheme,
	Layout,
	enhanceApp({ app }) {
		app.component("QuickInstall", QuickInstall);
	},
};
