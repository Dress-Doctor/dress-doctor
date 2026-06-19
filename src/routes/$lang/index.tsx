import { createFileRoute } from "@tanstack/react-router";
import { getLocaleMetadata, getLocalizedUrl, normalizeLocale, siteConfig } from "#/libs/seo";

export const Route = createFileRoute("/$lang/")({
	head: ({ params }) => {
		const locale = normalizeLocale(params.lang);
		const meta = getLocaleMetadata(locale);
		return {
			meta: [
				{ title: `${meta.homeTitle} | Dress Doctor` },
				{ name: "description", content: meta.description },
				{ property: "og:title", content: meta.homeTitle },
				{ property: "og:description", content: meta.description },
				{ property: "og:locale", content: meta.ogLocale },
				{ property: "og:url", content: getLocalizedUrl(locale) },
				{
					property: "og:image",
					content: `${siteConfig.baseUrl}${siteConfig.ogImage}`,
				},
				{ property: "og:image:alt", content: meta.homeTitle },
				{ name: "twitter:title", content: meta.homeTitle },
				{ name: "twitter:description", content: meta.description },
				{
					name: "twitter:image",
					content: `${siteConfig.baseUrl}${siteConfig.twitterImage}`,
				},
			],
		};
	},
	component: HomePage,
});

function HomePage() {
	return <div>Hello "/$lang/"!</div>;
}
