import { TextField } from "@shopify/polaris";

export default function Input({ label, value, onChange }) {
  return (
    <TextField
      label={label}
      value={value}
      onChange={onChange}
      autoComplete="off"
    />
  );
}