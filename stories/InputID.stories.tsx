import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "antd";
import { type ChangeEvent, type ComponentProps, useState } from "react";
import { expect, fn, waitFor, within } from "storybook/test";
import Form from "../src/components/ui/Form/Form";
import Input from "../src/components/ui/Input/Input";

const meta = {
	title: "Components/Input/ID",
	component: Input.ID,
	args: {
		placeholder: "Enter an NRIC or FIN",
	},
} satisfies Meta<typeof Input.ID>;

export default meta;

type Story = StoryObj<typeof meta>;

const validNRIC = "S1234567D";
const validFIN = "G1234567X";
const invalidNRIC = "S1234567A";

function IDForm({ children, initialValues }: ComponentProps<typeof Form>) {
	const [submitted, setSubmitted] = useState<string>();

	return (
		<Form
			layout="vertical"
			style={{ maxWidth: 480 }}
			initialValues={initialValues}
			onValuesChange={() => setSubmitted(undefined)}
			onFinishFailed={() => setSubmitted(undefined)}
			onFinish={(values) => setSubmitted(JSON.stringify(values, null, 2))}
		>
			{children}
			<Button type="primary" htmlType="submit">
				Submit
			</Button>
			{submitted && <pre data-testid="submitted-values">{submitted}</pre>}
		</Form>
	);
}

export const Standalone: Story = {
	args: {
		onChange: fn((event: ChangeEvent<HTMLInputElement>) => event.target.value),
	},
	parameters: {
		docs: {
			description: {
				story: `Without a form, the input shows validation feedback on blur. Try ${invalidNRIC} for an invalid checksum or ${validNRIC} for a valid NRIC.`,
			},
		},
	},
	play: async ({ args, canvas, userEvent }) => {
		const input = canvas.getByRole("textbox");
		await userEvent.type(input, invalidNRIC);
		await userEvent.tab();
		await expect(
			await canvas.findByText("Enter a valid NRIC."),
		).toBeInTheDocument();

		await userEvent.clear(input);
		await userEvent.paste(` ${validNRIC.toLowerCase()} `);
		await userEvent.tab();
		await waitFor(() =>
			expect(canvas.queryByText("Enter a valid NRIC.")).not.toBeInTheDocument(),
		);
		await expect(input).toHaveValue(validNRIC);
		await expect(args.onChange).toHaveLastReturnedWith(validNRIC);
	},
};

export const FormValidation: Story = {
	args: { name: "ID" },
	parameters: {
		docs: {
			description: {
				story: `The form starts with an invalid NRIC so you can submit before touching the field. Try ${validNRIC} under NRIC and ${validFIN} under FIN. A blank value is allowed.`,
			},
		},
	},
	render: (args) => (
		<IDForm initialValues={{ ID: invalidNRIC }}>
			<Input.ID {...args} />
		</IDForm>
	),
	play: async ({ canvas, canvasElement, userEvent }) => {
		const submit = canvas.getByRole("button", { name: "Submit" });
		const input = canvas.getByRole("textbox");
		await userEvent.click(submit);
		await expect(
			await canvas.findByText("Enter a valid NRIC."),
		).toBeInTheDocument();
		await expect(
			canvas.queryByTestId("submitted-values"),
		).not.toBeInTheDocument();

		await userEvent.clear(input);
		await waitFor(() => expect(input).toHaveValue(""));
		await userEvent.paste(` ${validNRIC.toLowerCase()} `);
		await userEvent.click(submit);
		let payload = await canvas.findByTestId("submitted-values");
		await expect(JSON.parse(payload.textContent ?? "")).toEqual({
			ID: validNRIC,
		});

		await userEvent.click(canvas.getByText("NRIC", { exact: true }));
		const finOption = await within(canvasElement.ownerDocument.body).findByText(
			"FIN",
			{
				selector: ".ant-select-item-option-content",
			},
		);
		await userEvent.click(finOption);
		await expect(
			await canvas.findByText("Enter a valid FIN."),
		).toBeInTheDocument();
		await userEvent.click(submit);
		await waitFor(() =>
			expect(canvas.queryByTestId("submitted-values")).not.toBeInTheDocument(),
		);

		await userEvent.clear(input);
		await waitFor(() => expect(input).toHaveValue(""));
		await userEvent.paste(` ${validFIN.toLowerCase()} `);
		await userEvent.click(submit);
		payload = await canvas.findByTestId("submitted-values");
		await expect(JSON.parse(payload.textContent ?? "")).toEqual({
			ID: validFIN,
		});

		await userEvent.clear(input);
		await userEvent.click(submit);
		payload = await canvas.findByTestId("submitted-values");
		await expect(JSON.parse(payload.textContent ?? "")).toEqual({
			ID: "",
		});
	},
};

export const NestedFields: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Bind an ID to a nested object with an array path, and bind repeated IDs relative to each Form.List row.",
			},
		},
	},
	render: (args) => (
		<IDForm
			initialValues={{
				profile: { ID: validNRIC },
				contacts: [{ ID: invalidNRIC }],
			}}
		>
			<Form.Item label="Profile ID" htmlFor="profile-id">
				<Input.ID
					{...args}
					id="profile-id"
					aria-label="Profile ID"
					name={["profile", "ID"]}
				/>
			</Form.Item>
			<Form.List name="contacts">
				{(fields, { add }) => (
					<>
						{fields.map((field, index) => (
							<Form.Item
								key={field.key}
								label={`Contact ${index + 1} ID`}
								htmlFor={`contact-id-${field.key}`}
							>
								<Input.ID
									{...args}
									id={`contact-id-${field.key}`}
									aria-label={`Contact ${index + 1} ID`}
									name={[field.name, "ID"]}
									validationMessage="Check the contact's ID number."
								/>
							</Form.Item>
						))}
						<Form.Item>
							<Button htmlType="button" onClick={() => add({ ID: "" })}>
								Add contact
							</Button>
						</Form.Item>
					</>
				)}
			</Form.List>
		</IDForm>
	),
	play: async ({ canvas, userEvent }) => {
		const submit = canvas.getByRole("button", { name: "Submit" });
		await userEvent.click(submit);
		await expect(
			await canvas.findByText("Check the contact's ID number."),
		).toBeInTheDocument();
		const contact = canvas.getByRole("textbox", { name: "Contact 1 ID" });
		await userEvent.clear(contact);
		await waitFor(() => expect(contact).toHaveValue(""));
		await userEvent.paste(validNRIC);
		await userEvent.click(canvas.getByRole("button", { name: "Add contact" }));
		await userEvent.click(submit);
		const payload = await canvas.findByTestId("submitted-values");
		await expect(JSON.parse(payload.textContent ?? "")).toEqual({
			profile: { ID: validNRIC },
			contacts: [{ ID: validNRIC }, { ID: "" }],
		});
	},
};

export const ValidationDisabled: Story = {
	args: { name: "ID", validateId: false },
	parameters: {
		docs: {
			description: {
				story:
					"With validateId disabled, the form accepts the sample value despite its invalid checksum.",
			},
		},
	},
	render: (args) => (
		<IDForm initialValues={{ ID: invalidNRIC }}>
			<Input.ID {...args} />
		</IDForm>
	),
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
		await expect(
			await canvas.findByTestId("submitted-values"),
		).toHaveTextContent(invalidNRIC);
	},
};
