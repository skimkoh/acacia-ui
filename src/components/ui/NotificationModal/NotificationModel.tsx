import { match } from "ts-pattern";
import type { AcaciaNotificationModalProps } from "../interfaces";
import Space from "../Space/Space";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faCircleCheck,
	faCircleInfo,
	faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import Typography from "../Typography/Typography";
import { ConfigProvider, Modal, theme } from "antd";
import { useTheme } from "antd-style";
import { useGetDefaultTheme } from "../ConfigProvider/defaultTheme";

export const renderNotificationIcon = (
	type: AcaciaNotificationModalProps["type"],
) => {
	return match(type)
		.with("success", () => (
			<FontAwesomeIcon icon={faCircleCheck} style={{ fontSize: "1rem" }} />
		))
		.with("error", () => (
			<FontAwesomeIcon
				icon={faTriangleExclamation}
				style={{ fontSize: "1rem" }}
			/>
		))
		.with("info", () => (
			<FontAwesomeIcon icon={faCircleInfo} style={{ fontSize: "1rem" }} />
		))
		.with("log", () => (
			<FontAwesomeIcon icon={faCircleInfo} style={{ fontSize: "1rem" }} />
		))
		.exhaustive();
};

export default function NotificationModal({
	children,
	title,
	type,
	showIcon = true,
	showCloseIcon = false,
	...props
}: Readonly<AcaciaNotificationModalProps>) {
	const token = useTheme();
	const defaultTheme = useGetDefaultTheme(token.appThemeMode); // get the default, overwritten tokens
	const globalToken = theme.useToken(); // get the default, antd tokens

	// color change based on the type of notification
	const renderTitle = () => {
		return (
			<div>
				<Space>
					{showIcon && renderNotificationIcon(type)}
					<Typography.Overline>{title}</Typography.Overline>
				</Space>
			</div>
		);
	};

	return (
		<ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
			<Modal
				styles={{
					container: {
						backgroundColor: token.overlayDarkMode.overlayColor,
						backdropFilter: token.overlayDarkMode.overlayBlur,
						borderRadius: 3,
					},
					header: {
						background: "none",
					},
				}}
				closable={showCloseIcon}
				title={renderTitle()}
				{...props}
			>
				{children}
			</Modal>
		</ConfigProvider>
	);
}
