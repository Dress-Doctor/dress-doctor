import appConfig from "@/configs/app-config";

class Util {
  buildWhatsAppSupportLink(
    introText: string,
    details?: Record<string, unknown>,
  ) {
    let message = `${introText}`;
    if (details) {
      Object.entries(details).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          const formattedKey = key
            .replace(/([A-Z])/g, " $1") // convert camelCase → camel Case
            .replace(/_/g, " ") // snake_case → snake case
            .replace(/\b\w/g, (c) => c.toUpperCase()); // capitalize
          message += `• ${formattedKey}: ${value}\n`;
        }
      });
    }

    // message += `\nPlease assist me. Thank you.`;

    return `${appConfig.whatsappLink}?text=${encodeURIComponent(message.trim())}`;
  }
}

const utils = new Util();
export default utils;
