import React from "react";
import { TextField } from "@mui/material";

export default function TextInput({ label, type = "text", value, onChange }) {
  return (
    <TextField
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      fullWidth
      margin="normal"
      variant="outlined"
      sx={{
        "& .MuiOutlinedInput-root": {
          "&.Mui-focused fieldset": {
            borderColor: "purple", // highlight color on focus
          },
        },
      }}
    />
  );
}
