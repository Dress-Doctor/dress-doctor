import i18n from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { initReactI18next } from "react-i18next";
import appConfig from "./configs/app-config";

i18n
	.use(initReactI18next)
	.use(resourcesToBackend((lang: string, ns: string) => import(`./lang/${lang}/${ns}.json`)))
	.init({
		ns: ["common"],
		defaultNS: "common",
		react: { useSuspense: true },
		interpolation: { escapeValue: false },
		lng: appConfig.i18Config.defaultLocale,
		supportedLngs: appConfig.i18Config.locales,
		fallbackLng: appConfig.i18Config.defaultLocale,
	});

export default i18n;
