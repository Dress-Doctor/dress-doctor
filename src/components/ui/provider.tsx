"use client";

import { ChakraProvider, defaultSystem, type SystemContext } from "@chakra-ui/react";
import { ColorModeProvider, type ColorModeProviderProps } from "./color-mode";

type Props = { theme: SystemContext } & ColorModeProviderProps;

export function Provider({ theme, ...props }: Props) {
	return (
		<ChakraProvider value={theme ?? defaultSystem}>
			<ColorModeProvider {...props} />
		</ChakraProvider>
	);
}
