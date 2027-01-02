import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import Button from "../src/components/ui/Button/Button";
import Tooltip from "../src/components/ui/Tooltip/Tooltip";
import Space from "../src/components/ui/Space/Space";

const meta = {
	component: Tooltip,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"This Tooltip wraps [Ant Design Tooltip](https://ant.design/components/tooltip/) and supports the same props.",
			},
		},
	},
	title: "Components/Tooltip",
	tags: ["autodocs"],
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
	args: {
		title: "View recent edits to this document",
		trigger: ["hover", "focus"],
		children: <Button>Version history</Button>,
	},
};

export const Placements: Story = {
	render: () => (
		<Space orientation="vertical" style={{ padding: 60 }}>
			{(
				[
					["topLeft", "top", "topRight"],
					["rightTop", "right", "rightBottom"],
					["bottomLeft", "bottom", "bottomRight"],
					["leftTop", "left", "leftBottom"],
				] as const
			).map((row) => (
				<Space key={row[0]}>
					{row.map((placement) => (
						<Tooltip key={placement} placement={placement} title={placement}>
							<Button>{placement}</Button>
						</Tooltip>
					))}
				</Space>
			))}
		</Space>
	),
};

export const ArrowOptions: Story = {
	render: () => (
		<Space wrap>
			<Tooltip title="Aligned to the leading edge" placement="topLeft">
				<Button>Default arrow</Button>
			</Tooltip>
			<Tooltip title="Arrow hidden" arrow={false}>
				<Button>No arrow</Button>
			</Tooltip>
			<Tooltip
				title="Aligned to the center"
				placement="topLeft"
				arrow={{ pointAtCenter: true }}
			>
				<Button>Point at center</Button>
			</Tooltip>
		</Space>
	),
};

export const Colors: Story = {
	render: () => (
		<Space wrap>
			{["blue", "green", "purple", "#28594a"].map((color) => (
				<Tooltip key={color} color={color} title={`Background color ${color}`}>
					<Button>{color}</Button>
				</Tooltip>
			))}
		</Space>
	),
};

export const Disabled: Story = {
	render: function Render() {
		const [enabled, setEnabled] = useState(true);

		return (
			<Space>
				<Button onClick={() => setEnabled(!enabled)}>
					{enabled ? "Disable tooltip" : "Enable tooltip"}
				</Button>
				<Tooltip
					title={enabled ? "View recent edits to this document" : null}
					trigger={["hover", "focus"]}
				>
					<Button>Version history</Button>
				</Tooltip>
			</Space>
		);
	},
	parameters: {
		docs: {
			description: {
				story:
					"Set the title to `null` to disable the tooltip while keeping its trigger interactive.",
			},
		},
	},
};
