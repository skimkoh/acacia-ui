import BaseInput from "./BaseInput";
import ID from "./ID";
import OTP from "./OTP";
import Password from "./Password";
import Search from "./Search";
import TextArea from "./TextArea";

const Input = Object.assign(BaseInput, { TextArea, Search, Password, OTP, ID });

export default Input;
