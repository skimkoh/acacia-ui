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

const Input = ({
	children,
	className,
	showTextAsUppercase,
	styles,
	...props
}: AcaciaInputProps) => {
	const { styles: inputStyles, cx } = useInputStyles();
	return (
		<AntdInput
			{...props}
			className={cx(inputStyles.input, className)}
			styles={
				// if showTextAsUppercase is true, we want to apply text-transform: uppercase to the input field. Otherwise, we use the provided styles.
				showTextAsUppercase
					? (info) => {
							const semanticStyles =
								typeof styles === "function" ? styles(info) : styles;
							return {
								...semanticStyles,
								input: { ...semanticStyles?.input, textTransform: "uppercase" },
							};
						}
					: styles
			}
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
