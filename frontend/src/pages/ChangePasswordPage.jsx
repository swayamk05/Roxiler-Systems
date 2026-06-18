import { Button, Paper, Stack, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import AppShell from "../components/layout/AppShell";
import FormTextField from "../components/forms/FormTextField";
import { useAuth } from "../hooks/useAuth";
import { notify } from "../utils/toast";

const ChangePasswordPage = () => {
  const { changePassword } = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = async (values) => {
    try {
      await changePassword(values);
      notify("Password updated successfully");
      reset();
    } catch (error) {
      notify(error.response?.data?.message || "Failed to change password");
    }
  };

  return (
    <AppShell>
      <Paper sx={{ p: 4, maxWidth: 700 }}>
        <Typography variant="h5" gutterBottom>
          Change Password
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2}>
            <FormTextField
              register={register}
              name="currentPassword"
              label="Current Password"
              type="password"
              errors={errors}
              rules={{ required: "Current password is required" }}
            />
            <FormTextField
              register={register}
              name="newPassword"
              label="New Password"
              type="password"
              errors={errors}
              rules={{
                required: "New password is required",
                pattern: {
                  value: /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/,
                  message: "Password must be 8-16 chars with one uppercase and one special character"
                }
              }}
            />
            <Button type="submit" variant="contained" disabled={isSubmitting}>
              Update Password
            </Button>
          </Stack>
        </form>
      </Paper>
    </AppShell>
  );
};

export default ChangePasswordPage;
