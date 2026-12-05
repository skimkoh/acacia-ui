import { Input as AntdInput } from "antd";
import type { AcaciaInputProps } from "../interfaces";
import ID from "./ID";
import OTP from "./OTP";
import Password from "./Password";
import Search from "./Search";
import TextArea from "./TextArea";
import { useInputStyles } from "./useInputStyles";

/**
 * @description Through mouse or keyboard input content, it is the most basic form field wrapper.
 */

const Input = ({ children, className, ...props }: AcaciaInputProps) => {
	const { styles, cx } = useInputStyles();
	return (
		<AntdInput
			{...props}
			className={cx(styles.input, className)}
			styles={{
				input: {
					textTransform: props.showTextAsUppercase ? "uppercase" : "none",
				},
			}}
		>
			{children}
		</AntdInput>
	);
};

Input.TextArea = TextArea;
Input.Search = Search;
Input.Password = Password;
Input.OTP = OTP;
Input.ID = ID; // custom component created for Acacia

export default Input;
