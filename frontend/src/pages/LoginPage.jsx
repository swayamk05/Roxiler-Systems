import { Button, Stack, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import FormTextField from "../components/forms/FormTextField";
import { useAuth } from "../hooks/useAuth";
import { notify } from "../utils/toast";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = async (values) => {
    try {
      const response = await login(values);
      const role = response.data.data.user.role;

      if (role === "ADMIN") navigate("/admin/dashboard");
      else if (role === "STORE_OWNER") navigate("/store-owner/dashboard");
      else navigate("/user/dashboard");
    } catch (error) {
      notify(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <AuthLayout title="Login" subtitle="Access the store rating platform with your account">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <FormTextField
            register={register}
            name="email"
            label="Email"
            errors={errors}
            rules={{ required: "Email is required" }}
          />
          <FormTextField
            register={register}
            name="password"
            label="Password"
            type="password"
            errors={errors}
            rules={{ required: "Password is required" }}
          />
          <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
            Login
          </Button>
          <Typography>
            New user? <Link to="/register">Create an account</Link>
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Demo admin: admin@storerating.com / Password@1
          </Typography>
        </Stack>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;
