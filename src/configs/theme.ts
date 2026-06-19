import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

export const chakraTheme = createSystem(
	defaultConfig,
	defineConfig({
		globalCss: { html: { colorPalette: "turquoise-blue" } },

		theme: {
			tokens: {
				fonts: {
					body: { value: `"jost",  system-ui, sans-serif` },
					heading: { value: `"figtree", system-ui, sans-serif` },
				},
				colors: {
					"turquoise-blue": {
						DEFAULT: { value: "#2ECFDC" },
						50: { value: "#E8FAFC" },
						100: { value: "#C6F3F7" },
						200: { value: "#9EE9F0" },
						300: { value: "#75DDE7" },
						400: { value: "#4CD3DF" },
						500: { value: "#2ECFDC" }, // base
						600: { value: "#24A9B5" },
						700: { value: "#1A7E86" },
						800: { value: "#12575D" },
						900: { value: "#0B383D" },
						950: { value: "#051E21" },
					},
					"dark-bluish-gray": {
						DEFAULT: { value: "#202938" },
						50: { value: "#F3F6FA" },
						100: { value: "#E1E6EF" },
						200: { value: "#C6CEDC" },
						300: { value: "#A8B3C7" },
						400: { value: "#8896AF" },
						500: { value: "#202938" }, // base
						600: { value: "#1A2230" },
						700: { value: "#141A24" },
						800: { value: "#0D1118" },
						900: { value: "#070A0D" },
						950: { value: "#030406" },
					},
					"amber-orange": {
						DEFAULT: { value: "#FF894A" },
						50: { value: "#FFF8F3" },
						100: { value: "#FFEBDD" },
						200: { value: "#FFD4B5" },
						300: { value: "#FFBC8D" },
						400: { value: "#FFA368" },
						500: { value: "#FF894A" }, // base
						600: { value: "#E46D33" },
						700: { value: "#B95023" },
						800: { value: "#8F3918" },
						900: { value: "#652310" },
						950: { value: "#421407" },
					},
				},
			},
			semanticTokens: {
				colors: {
					"turquoise-blue": {
						DEFAULT: {
							value: {
								base: "{colors.turquoise-blue.500}",
								_dark: "{colors.turquoise-blue.500}",
							},
						},

						contrast: {
							value: { base: "white", _dark: "white" },
						},

						fg: {
							value: {
								base: "{colors.turquoise-blue.700}",
								_dark: "{colors.turquoise-blue.200}",
							},
						},

						muted: {
							value: {
								base: "{colors.turquoise-blue.200}",
								_dark: "{colors.turquoise-blue.800}",
							},
						},

						solid: {
							value: {
								base: "{colors.turquoise-blue.600}",
								_dark: "{colors.turquoise-blue.600}",
							},
						},

						subtle: {
							value: {
								base: "{colors.turquoise-blue.100}",
								_dark: "{colors.turquoise-blue.900}",
							},
						},

						focusRing: {
							value: {
								base: "{colors.turquoise-blue.500}",
								_dark: "{colors.turquoise-blue.500}",
							},
						},

						emphasized: {
							value: {
								base: "{colors.turquoise-blue.300}",
								_dark: "{colors.turquoise-blue.700}",
							},
						},

						border: {
							value: {
								base: "{colors.turquoise-blue.400}",
								_dark: "{colors.turquoise-blue.900}",
							},
						},
					},
					"dark-bluish-gray": {
						DEFAULT: {
							value: {
								base: "{colors.dark-bluish-gray.500}",
								_dark: "{colors.dark-bluish-gray.500}",
							},
						},

						contrast: { value: { base: "white", _dark: "white" } },

						fg: {
							value: {
								base: "{colors.dark-bluish-gray.700}",
								_dark: "{colors.dark-bluish-gray.200}",
							},
						},

						muted: {
							value: {
								base: "{colors.dark-bluish-gray.200}",
								_dark: "{colors.dark-bluish-gray.800}",
							},
						},

						solid: {
							value: {
								base: "{colors.dark-bluish-gray.600}",
								_dark: "{colors.dark-bluish-gray.600}",
							},
						},

						subtle: {
							value: {
								base: "{colors.dark-bluish-gray.100}",
								_dark: "{colors.dark-bluish-gray.900}",
							},
						},

						focusRing: {
							value: {
								base: "{colors.dark-bluish-gray.500}",
								_dark: "{colors.dark-bluish-gray.500}",
							},
						},

						emphasized: {
							value: {
								base: "{colors.dark-bluish-gray.300}",
								_dark: "{colors.dark-bluish-gray.700}",
							},
						},

						border: {
							value: {
								base: "{colors.dark-bluish-gray.400}",
								_dark: "{colors.dark-bluish-gray.900}",
							},
						},
					},
					"amber-orange": {
						DEFAULT: {
							value: {
								base: "{colors.amber-orange.500}",
								_dark: "{colors.amber-orange.500}",
							},
						},

						contrast: { value: { base: "white", _dark: "black" } },

						fg: {
							value: {
								base: "{colors.amber-orange.700}",
								_dark: "{colors.amber-orange.200}",
							},
						},

						muted: {
							value: {
								base: "{colors.amber-orange.200}",
								_dark: "{colors.amber-orange.800}",
							},
						},

						solid: {
							value: {
								base: "{colors.amber-orange.600}",
								_dark: "{colors.amber-orange.600}",
							},
						},

						subtle: {
							value: {
								base: "{colors.amber-orange.100}",
								_dark: "{colors.amber-orange.900}",
							},
						},

						focusRing: {
							value: {
								base: "{colors.amber-orange.500}",
								_dark: "{colors.amber-orange.500}",
							},
						},

						emphasized: {
							value: {
								base: "{colors.amber-orange.300}",
								_dark: "{colors.amber-orange.700}",
							},
						},

						border: {
							value: {
								base: "{colors.amber-orange.400}",
								_dark: "{colors.amber-orange.900}",
							},
						},
					},
				},
			},
		},
	}),
);
