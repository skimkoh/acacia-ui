import {
	ConfigProvider as AntdConfigProvider,
	type ThemeConfig,
	theme,
} from "antd";

import { createStyles, ThemeProvider, useTheme } from "antd-style";
import { CustomTheme, type NewToken } from "../../../theme/customTheme";
import type { AcaciaConfigProviderProps } from "../interfaces";
import { useGetDefaultTheme } from "./defaultTheme";
import { useInsertionEffect, type FC, type ReactNode } from "react";
import { ConfigContext } from "antd/es/config-provider";
import { injectFontStyles } from "../../../theme/fontStyles";

// Acacia explicitly sets these colors, so the algorithm alone cannot replace them.
const darkTokens = theme.getDesignToken({ algorithm: theme.darkAlgorithm });
const darkOverlayTheme = {
	algorithm: theme.darkAlgorithm,
	token: {
		colorText: darkTokens.colorText,
		colorTextTertiary: darkTokens.colorTextTertiary,
	},
	components: {
		Button: {
			defaultBg: darkTokens.colorBgContainer,
			defaultBorderColor: darkTokens.colorBorder,
		},
	},
};

const popupTokens = {
	colorBgElevated: darkTokens.colorBgElevated,
	colorText: darkTokens.colorText,
	colorTextHeading: darkTokens.colorTextHeading,
};

const inheritedTheme: ThemeConfig = {};
const overlayThemes = {
	notificationModal: darkOverlayTheme,
	popconfirm: { components: { Popover: popupTokens, Popconfirm: popupTokens } },
	popover: { components: { Popover: popupTokens } },
} satisfies Record<OverlayName, ThemeConfig>;

export function PopoverContentTheme({ children }: { children: ReactNode }) {
	const { overlayDarkMode } = useTheme();
	const enabled =
		overlayDarkMode?.popover ?? CustomTheme.overlayDarkMode.popover;
	return (
		<AntdConfigProvider theme={enabled ? darkOverlayTheme : inheritedTheme}>
			{children}
		</AntdConfigProvider>
	);
}

type OverlayName = "notificationModal" | "popover" | "popconfirm";

const useOverlayStyles = createStyles(({ css, token }) => {
	const defaults = CustomTheme.overlayDarkMode;
	const blur = token.overlayDarkMode?.overlayBlur ?? defaults.overlayBlur;
	const color = token.overlayDarkMode?.overlayColor ?? defaults.overlayColor;
	return {
		surface: css`
			&& {
				background-color: ${color};
				backdrop-filter: blur(${blur});
			}
		`,
		// A filter on the popup root isolates the blurred surface from the page.
		popoverRoot: css`
			&& {
				filter: none;
			}
		`,
		popoverShadow: css`
			&& {
				box-shadow: ${token.boxShadowSecondary};
			}
		`,
		notificationShadow: css`
			&& {
				box-shadow: 0 4px 12px rgb(0 0 0 / 20%), 0 16px 48px rgb(0 0 0 / 32%);
			}
		`,
	};
});

export function OverlayThemeProvider({
	overlay,
	children,
}: {
	overlay: OverlayName;
	children: ReactNode;
}) {
	const { overlayDarkMode } = useTheme();
	const { styles, cx } = useOverlayStyles();
	const usesPopover = overlay === "popover" || overlay === "popconfirm";
	const container = cx(
		styles.surface,
		usesPopover && styles.popoverShadow,
		overlay === "notificationModal" && styles.notificationShadow,
	);
	const classNames = usesPopover
		? { container, root: styles.popoverRoot }
		: { container };
	const component = overlay === "notificationModal" ? "modal" : overlay;
	const enabled =
		overlayDarkMode?.[overlay] ?? CustomTheme.overlayDarkMode[overlay];
	return (
		<AntdConfigProvider
			theme={enabled ? overlayThemes[overlay] : inheritedTheme}
			{...(enabled && { [component]: { classNames } })}
		>
			{children}
		</AntdConfigProvider>
	);
}

const ConfigProvider: FC<AcaciaConfigProviderProps> & {
	ConfigContext: typeof ConfigContext;
} = ({ ...props }) => {
	useInsertionEffect(() => {
		injectFontStyles(props.csp?.nonce);
	}, [props.csp?.nonce]);

	const mergedToken = {
		...CustomTheme,
		...props.customToken,
		overlayDarkMode: {
			...CustomTheme.overlayDarkMode,
			...props.customToken?.overlayDarkMode,
		},
	};

	const defaultTheme = useGetDefaultTheme(mergedToken.appThemeMode);

	return (
		<ThemeProvider<NewToken> customToken={mergedToken}>
			<AntdConfigProvider
				{...props}
				theme={{
					token: { ...defaultTheme.token, ...props.theme?.token },
					components: {
						...defaultTheme.components,
						...props.theme?.components,
					},
					algorithm:
						mergedToken.appThemeMode === "light"
							? theme.defaultAlgorithm
							: theme.darkAlgorithm,
				}}
			>
				{props.children}
			</AntdConfigProvider>
		</ThemeProvider>
	);
};

ConfigProvider.ConfigContext = ConfigContext;
ConfigProvider.displayName = "ConfigProvider";
export default ConfigProvider;
