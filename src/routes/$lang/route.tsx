import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { Suspense, useEffect } from "react";
import appConfig from "#/configs/app-config";
import i18n from "#/i18n";

export const Route = createFileRoute("/$lang")({
	beforeLoad: ({ params: { lang }, location }) => {
		if (lang === appConfig.i18Config.defaultLocale) {
			const pathWithoutLang = location.pathname.slice(`/${lang}`.length) || "/";
			throw redirect({ to: pathWithoutLang });
		}
		if (!appConfig.i18Config.locales.includes(lang))
			throw redirect({ to: "/$lang", params: { lang: appConfig.i18Config.defaultLocale } });
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { lang } = Route.useParams();

	useEffect(() => {
		if (i18n.language !== lang) i18n.changeLanguage(lang);
	}, [lang]);

	return (
		<Suspense>
			<Outlet />
		</Suspense>
	);
}
