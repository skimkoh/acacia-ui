import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import Button from "../src/components/ui/Button/Button";
import NotificationModal from "../src/components/ui/NotificationModal/NotificationModel";

const meta = {
	title: "Components/NotificationModal",
	component: NotificationModal,
	tags: ["autodocs"],
	args: {
		open: false,
		showIcon: true,
		showCloseIcon: false,
	},
	argTypes: {
		type: {
			control: "select",
			options: ["success", "error", "info", "log"],
		},
	},
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		const closeModal = () => updateArgs({ open: false });

		return (
			<>
				<Button type="primary" onClick={() => updateArgs({ open: true })}>
					Open Notification
				</Button>
				<NotificationModal {...args} onOk={closeModal} onCancel={closeModal} />
			</>
		);
	},
} satisfies Meta<typeof NotificationModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Success: Story = {
	args: {
		type: "success",
		title: "Changes saved",
		children: (
			<>
				<p>Some contents...</p>
				<p>Some contents...</p>
				<p>Some contents...</p>
			</>
		),
	},
};

export const ErrorNotification: Story = {
	name: "Error",
	args: {
		type: "error",
		title: "Upload failed",
		children: "Check your connection and try uploading the file again.",
	},
};

export const Info: Story = {
	args: {
		type: "info",
		title: "Scheduled maintenance",
		children: "The dashboard will be unavailable during maintenance.",
	},
};

export const Log: Story = {
	args: {
		type: "log",
		title: "Activity log",
		children: "Your report was exported to CSV.",
	},
};

export const WithoutNotificationIcon: Story = {
	args: {
		...Info.args,
		showIcon: false,
	},
};

export const WithCloseIcon: Story = {
	args: {
		...Info.args,
		showCloseIcon: true,
	},
};
