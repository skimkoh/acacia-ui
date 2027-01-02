import { Input as AntdInput, type GetProps } from "antd";
import type { AcaciaInputTextAreaProps } from "../interfaces";
import { useTextAreaStyles } from "./useInputStyles";

type TextAreaProps = GetProps<typeof AntdInput.TextArea> &
	AcaciaInputTextAreaProps;

const TextArea = ({ showTextAsUppercase, ...props }: TextAreaProps) => {
	const { styles, cx } = useTextAreaStyles();
	return (
		<AntdInput.TextArea
			{...props}
			className={cx(
				styles.textarea,
				showTextAsUppercase && styles.uppercase,
				props.className,
			)}
		/>
	);
};

export default TextArea;
