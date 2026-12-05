import { Form } from "antd";
import { Validator } from "identification-validator";
import { useState } from "react";
import Select from "../Select/Select";
import Space from "../Space/Space";
import type { AcaciaInputIDProps } from "../interfaces";
import Input from "./Input";

type IDType = "nric" | "fin";

/**
 * @description Through mouse or keyboard input content, it is the most basic form field wrapper. This input is for handling IDs (specifically for NRIC / FIN)
 */

const ID = ({
	onBlur,
	status,
	validateId = true,
	...props
}: AcaciaInputIDProps) => {
	const [idType, setIdType] = useState<IDType>("nric");
	const [isValid, setIsValid] = useState<boolean | null>(null);

	const IDOptions = [
		{
			label: "NRIC",
			value: "nric",
		},
		{
			label: "FIN",
			value: "fin",
		},
	];

	return (
		<Form.Item
			validateStatus={validateId && isValid === false ? "error" : undefined}
			help={
				validateId && isValid === false
					? props.validationMessage || `Enter a valid ${idType.toUpperCase()}.`
					: undefined
			}
		>
			<Space.Compact>
				<Select
					value={idType}
					options={IDOptions}
					style={{ width: 120 }}
					onChange={(value: IDType) => {
						setIdType(value);
						setIsValid(null);
					}}
				/>
				<Input
					{...props}
					showTextAsUppercase
					status={isValid === false ? "error" : status}
					onChange={(event) => {
						setIsValid(null);
						props.onChange?.(event);
					}}
					onBlur={(event) => {
						const value = event.target.value.trim().toUpperCase();
						if (validateId && value) {
							setIsValid(
								idType === "nric"
									? Validator.isValidNRIC(value)
									: Validator.isValidFIN(value),
							);
						} else {
							setIsValid(null);
						}
						onBlur?.(event);
					}}
				/>
			</Space.Compact>
		</Form.Item>
	);
};

export default ID;
