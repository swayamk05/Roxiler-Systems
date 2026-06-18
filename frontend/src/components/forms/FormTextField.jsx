import { TextField } from "@mui/material";

const FormTextField = ({ register, name, rules, label, errors, type = "text", ...rest }) => (
  <TextField
    fullWidth
    label={label}
    type={type}
    error={Boolean(errors[name])}
    helperText={errors[name]?.message}
    {...register(name, rules)}
    {...rest}
  />
);

export default FormTextField;
