import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { expect } from "storybook/test";
import ConfigProvider from "../src/components/ui/ConfigProvider/ConfigProvider";
import Input from "../src/components/ui/Input/Input";
import Space from "../src/components/ui/Space/Space";
import Switch from "../src/components/ui/Switch/Switch";
import Typography from "../src/components/ui/Typography/Typography";
const meta = {
	component: Input,
	parameters: {
		docs: {
			description: {
				component:
					"This input wraps [Ant Design Input](https://ant.design/components/input/) and supports all the same props.",
			},
		},
	},
	title: "Components/Input",
	tags: ["autodocs"],
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof Input>;

export const BasicUsage: Story = {
	args: {
		placeholder: "Placeholder Text..",
	},
};

export const AllVariants = () => (
	<Space orientation="vertical" style={{ width: "100%" }}>
		<Input placeholder="Outlined" />
		<Input placeholder="Filled" variant="filled" />
		<Input placeholder="Borderless" variant="borderless" />
		<Input placeholder="Underlined" variant="underlined" />
		<Input.Search placeholder="Filled" variant="filled" enterButton />
	</Space>
);

export const DisplayedInputWithUppercase = () => {
	const [isUppercase, setIsUppercase] = React.useState(true);
	return (
		<Space orientation="vertical" style={{ width: "100%" }}>
			<Input
				placeholder="Write text here..."
				showTextAsUppercase={isUppercase}
			/>
			<Input.TextArea
				placeholder="Write text here..."
				showTextAsUppercase={isUppercase}
			/>
			<Switch
				checkedChildren="Uppercase"
				unCheckedChildren="No uppercase all"
				defaultChecked
				onChange={(checked) => setIsUppercase(checked)}
			/>
		</Space>
	);
};

export const UppercaseWithCustomPrefix: Story = {
	render: () => (
		<ConfigProvider prefixCls="custom">
			<Space orientation="vertical">
				<Input placeholder="Plain input" showTextAsUppercase />
				<Input
					placeholder="Input with an affix"
					prefix="#"
					showTextAsUppercase
				/>
			</Space>
		</ConfigProvider>
	),
	play: async ({ canvas }) => {
		for (const placeholder of ["Plain input", "Input with an affix"]) {
			const input = canvas.getByPlaceholderText(placeholder);
			await expect(input).toHaveClass("custom-input");
			await expect(getComputedStyle(input).textTransform).toBe("uppercase");
			await expect(getComputedStyle(input, "::placeholder").textTransform).toBe(
				"none",
			);
		}
	},
};

AllVariants.parameters = {
	docs: {
		description: {
			story:
				"This story shows all combinations of the Input component across Antd's variants.",
		},
	},
};

export const InputTextArea = () => (
	<Space orientation="vertical" style={{ width: "100%" }}>
		<Typography.Text> Text Area</Typography.Text>
		<Input.TextArea
			placeholder="Autosize height based on content lines"
			autoSize
		/>
		<Input.TextArea
			placeholder="Autosize height with minimum and maximum number of lines"
			autoSize={{ minRows: 2, maxRows: 6 }}
		/>
		<Typography.Text>Password</Typography.Text>
		<Input.Password placeholder="input password" />
		<Input.Password disabled placeholder="disabled input password" />
		<Typography.Text>OTP</Typography.Text>
		<Input.OTP length={5} />
		<Typography.Text>Search</Typography.Text>
		<Input.Search placeholder="Search..." />
	</Space>
);

InputTextArea.parameters = {
	docs: {
		description: {
			story:
				"`Input` has compounded components such as `Input.TextArea`, `Input.Password`, `Input.OTP` & `Input.Search`",
		},
	},
};
