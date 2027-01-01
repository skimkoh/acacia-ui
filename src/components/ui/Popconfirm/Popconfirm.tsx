import { OverlayThemeProvider } from "../ConfigProvider/ConfigProvider";
import type { AcaciaPopconfirmProps } from "../interfaces";
import { Popconfirm as AntdPopconfirm } from "antd";

const Popconfirm = ({ ...props }: AcaciaPopconfirmProps) => {
	return (
		<OverlayThemeProvider overlay="popconfirm">
			<AntdPopconfirm cancelButtonProps={{ type: "text" }} {...props} />
		</OverlayThemeProvider>
	);
};

export default Popconfirm;
