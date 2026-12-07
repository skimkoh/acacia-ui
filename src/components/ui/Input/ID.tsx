import { Form } from "antd";
import { Validator } from "identification-validator";
import { useRef, useState } from "react";
import Select from "../Select/Select";
import Space from "../Space/Space";
import type { AcaciaInputIDProps } from "../interfaces";
import BaseInput from "./BaseInput";

type IDType = "nric" | "fin";

const idOptions = [
	{ label: "NRIC", value: "nric" },
	{ label: "FIN", value: "fin" },
];

function normalizeID<T>(value: T) {
	return typeof value === "string" ? value.toUpperCase().trim() : value;
}

function isValidID(value: unknown, type: IDType) {
	if (value == null) return true;
	if (typeof value !== "string") return false;
	const normalized = normalizeID(value);
	return (
		!normalized ||
		(type === "nric"
			? Validator.isValidNRIC(normalized)
			: Validator.isValidFIN(normalized))
	);
}

type IDControlProps = AcaciaInputIDProps & {
	idType: IDType;
	onTypeChange: (type: IDType) => void;
	onValidateID?: () => void;
};

const IDControl = ({
	idType,
	name,
	defaultValue,
	value,
	onChange,
	onBlur,
	onTypeChange,
	onValidateID,
	status,
	validateId = true,
	validationMessage,
	...props
}: IDControlProps) => {
	const [hasError, setHasError] = useState(false);
	const [standaloneValue, setStandaloneValue] = useState(() =>
		normalizeID(defaultValue ?? ""),
	);
	const inputValue = onValidateID
		? value
		: normalizeID(value === undefined ? standaloneValue : value);
	const showError = validateId && hasError;
	const controls = (
		<Space.Compact>
			<Select
				value={idType}
				options={idOptions}
				style={{ width: 120 }}
				onChange={(type: IDType) => {
					onTypeChange(type);
					setHasError(false);
					onValidateID?.();
				}}
			/>
			<BaseInput
				{...props}
				name={typeof name === "string" ? name : undefined}
				defaultValue={onValidateID ? defaultValue : undefined}
				value={inputValue}
				showTextAsUppercase
				status={showError ? "error" : status}
				onChange={(event) => {
					setHasError(false);
					if (!onValidateID) {
						const normalized = normalizeID(event.target.value);
						if (event.target.value !== normalized)
							event.target.value = normalized;
						if (value === undefined) setStandaloneValue(normalized);
					}
					onChange?.(event);
				}}
				onBlur={(event) => {
					if (onValidateID) {
						onValidateID();
					} else if (validateId) {
						setHasError(!isValidID(event.target.value, idType));
					}
					onBlur?.(event);
				}}
			/>
		</Space.Compact>
	);

	return onValidateID ? (
		controls
	) : (
		<Form.Item
			validateStatus={showError ? "error" : undefined}
			help={
				showError
					? validationMessage || `Enter a valid ${idType.toUpperCase()}.`
					: undefined
			}
		>
			{controls}
		</Form.Item>
	);
};

/** a NRIC/FIN input that registers with the enclosing form when given a name. */
const ID = ({
	name,
	validateId = true,
	validationMessage,
	...props
}: AcaciaInputIDProps) => {
	const form = Form.useFormInstance();
	const [idType, setIdType] = useState<IDType>("nric");
	// a type change can trigger form validation before React updates the display.
	const currentType = useRef(idType);
	const control = (
		<IDControl
			{...props}
			name={name}
			validateId={validateId}
			validationMessage={validationMessage}
			idType={idType}
			onTypeChange={(type) => {
				currentType.current = type;
				setIdType(type);
			}}
		/>
	);

	if (!form || name === undefined) return control;

	return (
		<Form.Item
			name={name}
			normalize={normalizeID}
			validateTrigger="onValidateID"
			rules={
				validateId
					? [
							{
								validator: (_rule, value: unknown) => {
									const type = currentType.current;
									if (isValidID(value, type)) return Promise.resolve();
									return Promise.reject(
										new Error(
											validationMessage ||
												`Enter a valid ${type.toUpperCase()}.`,
										),
									);
								},
							},
						]
					: undefined
			}
		>
			{control}
		</Form.Item>
	);
};

export default ID;
