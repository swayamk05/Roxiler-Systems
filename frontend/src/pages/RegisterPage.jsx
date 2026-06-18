import { Button, Stack, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import { useAuth } from "../hooks/useAuth";
import FormTextField from "../components/forms/FormTextField";
import { notify } from "../utils/toast";

const passwordRule = {
  required: "Password is required",
  pattern: {
    value: /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/,
    message: "Password must be 8-16 chars with one uppercase and one special character"
  }
};

const RegisterPage = () => {
  const { register: signUp } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = async (values) => {
    try {
      await signUp(values);
      navigate("/user/dashboard");
    } catch (error) {
      notify(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <AuthLayout title="Register" subtitle="Create a user account to rate stores">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <FormTextField
            register={register}
            name="name"
            label="Full Name"
            errors={errors}
            rules={{
              required: "Name is required",
              minLength: { value: 20, message: "Name must be at least 20 characters" },
              maxLength: { value: 60, message: "Name must be at most 60 characters" }
            }}
          />
          <FormTextField
            register={register}
            name="email"
            label="Email"
            errors={errors}
            rules={{ required: "Email is required" }}
          />
          <FormTextField
            register={register}
            name="address"
            label="Address"
            errors={errors}
            multiline
            rows={3}
            rules={{
              required: "Address is required",
              maxLength: { value: 400, message: "Address must be at most 400 characters" }
            }}
          />
          <FormTextField
            register={register}
            name="password"
            label="Password"
            type="password"
            errors={errors}
            rules={passwordRule}
          />
          <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
            Register
          </Button>
          <Typography>
            Already registered? <Link to="/login">Login here</Link>
          </Typography>
        </Stack>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;
