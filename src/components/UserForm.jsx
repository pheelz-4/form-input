import React, { useState } from "react";
import { Button, Checkbox, FormControlLabel } from "@mui/material";
import TextInput from "./TextInput";
import SelectInput from "./SelectInput";

export default function UserForm() {
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    role: "",
    subscribeToNewsletter: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field) => (event) => {
    const value =
      field === "subscribeToNewsletter"
        ? event.target.checked
        : event.target.value;

    setFormValues({
      ...formValues,
      [field]: value,
    });
  };

  const validate = () => {
    let tempErrors = {};
    if (!formValues.name) tempErrors.name = "Name is required";
    if (!formValues.email) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formValues.email))
      tempErrors.email = "Email is invalid";
    if (!formValues.role) tempErrors.role = "Role is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (validate()) {
      alert(JSON.stringify(formValues, null, 2));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ width: "400px", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}
    >
      <h2>User Form</h2>

      <TextInput
        label="Name"
        value={formValues.name}
        onChange={handleChange("name")}
      />
      {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

      <TextInput
        label="Email"
        type="email"
        value={formValues.email}
        onChange={handleChange("email")}
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

      <SelectInput
        label="Role"
        value={formValues.role}
        onChange={handleChange("role")}
        options={[
          { value: "admin", label: "Admin" },
          { value: "user", label: "User" },
          { value: "guest", label: "Guest" },
        ]}
      />
      {errors.role && <p style={{ color: "red" }}>{errors.role}</p>}

      <FormControlLabel
        control={
          <Checkbox
            checked={formValues.subscribeToNewsletter}
            onChange={handleChange("subscribeToNewsletter")}
            sx={{
              "&.Mui-checked": { color: "purple" }, // same focus color
            }}
          />
        }
        label="Subscribe to newsletter"
      />

      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{ mt: 2, backgroundColor: "purple" }}
      >
        Submit
      </Button>
    </form>
  );
}
