import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect } from "react";
import appConfig from "#/configs/app-config";
import i18n from "#/i18n";
import { getLocaleMetadata, getLocalizedUrl, siteConfig } from "#/libs/seo";

const defaultLocale = appConfig.i18Config.defaultLocale;

export const Route = createFileRoute("/")({
	beforeLoad: () => {
		const browserLang =
			typeof navigator !== "undefined"
				? navigator.language.split("-")[0]
				: defaultLocale;

		if (browserLang !== defaultLocale && appConfig.i18Config.locales.includes(browserLang)) {
			throw redirect({ to: "/$lang", params: { lang: browserLang } });
		}
	},
	head: () => {
		const meta = getLocaleMetadata(defaultLocale);
		return {
			meta: [
				{ title: `${meta.homeTitle} | Dress Doctor` },
				{ name: "description", content: meta.description },
				{ property: "og:title", content: meta.homeTitle },
				{ property: "og:description", content: meta.description },
				{ property: "og:locale", content: meta.ogLocale },
				{ property: "og:url", content: getLocalizedUrl(defaultLocale) },
				{ property: "og:image", content: `${siteConfig.baseUrl}${siteConfig.ogImage}` },
				{ property: "og:image:alt", content: meta.homeTitle },
				{ name: "twitter:title", content: meta.homeTitle },
				{ name: "twitter:description", content: meta.description },
				{ name: "twitter:image", content: `${siteConfig.baseUrl}${siteConfig.twitterImage}` },
			],
		};
	},
	component: HomePage,
});

function HomePage() {
	useEffect(() => {
		if (i18n.language !== defaultLocale) i18n.changeLanguage(defaultLocale);
	}, []);

	return <div>Hello "/"!</div>;
}
