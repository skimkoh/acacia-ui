import {
	OverlayThemeProvider,
	PopoverContentTheme,
} from "../ConfigProvider/ConfigProvider";
import { Popover as AntdPopover, type PopoverProps } from "antd";

function withContentTheme(value: PopoverProps["content"]) {
	const node = typeof value === "function" ? value() : value;
	return node == null || typeof node === "boolean" || node === "" ? (
		node
	) : (
		<PopoverContentTheme>{node}</PopoverContentTheme>
	);
}

const Popover = ({ title, content, ...props }: PopoverProps) => {
	return (
		<OverlayThemeProvider overlay="popover">
			<AntdPopover
				{...props}
				title={() => withContentTheme(title)}
				content={() => withContentTheme(content)}
			/>
		</OverlayThemeProvider>
	);
};

export default Popover;
