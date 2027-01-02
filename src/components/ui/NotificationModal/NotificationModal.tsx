import { match } from "ts-pattern";
import type { AcaciaNotificationModalProps } from "../interfaces";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faCircleCheck,
	faCircleInfo,
	faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { Modal, Space } from "antd";

import { OverlayThemeProvider } from "../ConfigProvider/ConfigProvider";

export const renderNotificationIcon = (
	type: AcaciaNotificationModalProps["type"],
) => {
	return match(type)
		.with("success", () => <FontAwesomeIcon icon={faCircleCheck} />)
		.with("error", () => <FontAwesomeIcon icon={faTriangleExclamation} />)
		.with("info", () => <FontAwesomeIcon icon={faCircleInfo} />)
		.with("log", () => <FontAwesomeIcon icon={faCircleInfo} />)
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
	return (
		<OverlayThemeProvider overlay="notificationModal">
			<Modal
				title={
					<Space>
						{showIcon && renderNotificationIcon(type)}
						{title}
					</Space>
				}
				closable={showCloseIcon}
				{...props}
			>
				{children}
			</Modal>
		</OverlayThemeProvider>
	);
}
