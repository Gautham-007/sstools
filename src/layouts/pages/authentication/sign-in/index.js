// src/pages/LandingPages/SignIn/index.js
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Card from "@mui/material/Card";
import Switch from "@mui/material/Switch";
import Grid from "@mui/material/Grid";

// Material Kit Components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import MKInput from "components/MKInput";
import MKButton from "components/MKButton";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:3001/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.msg || "Failed to login");

      localStorage.setItem("token", data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Grid container justifyContent="center" sx={{ mt: 8, px: 2 }}>
      <Grid item xs={12} sm={10} md={6} lg={4}>
        <Card>
          <MKBox
            variant="gradient"
            bgColor="info"
            borderRadius="lg"
            coloredShadow="info"
            mx={2}
            mt={-3}
            p={3}
            textAlign="center"
          >
            <MKTypography variant="h4" fontWeight="bold" color="white">
              Welcome Back
            </MKTypography>
            <MKTypography variant="body2" color="white" mt={1}>
              Sign in to manage your dashboard
            </MKTypography>
          </MKBox>

          <MKBox pt={4} pb={3} px={3}>
            <MKBox component="form" role="form" onSubmit={handleSubmit}>
              <MKBox mb={3}>
                <MKInput
                  type="email"
                  label="Email"
                  fullWidth
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </MKBox>

              <MKBox mb={3}>
                <MKInput
                  type="password"
                  label="Password"
                  fullWidth
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </MKBox>

              <MKBox display="flex" alignItems="center" mb={2}>
                <Switch checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} />
                <MKTypography
                  variant="button"
                  fontWeight="regular"
                  color="text"
                  onClick={() => setRememberMe(!rememberMe)}
                  sx={{ cursor: "pointer", userSelect: "none" }}
                >
                  &nbsp;&nbsp;Remember me
                </MKTypography>
              </MKBox>

              {error && (
                <MKTypography color="error" variant="caption" display="block" mb={2}>
                  {error}
                </MKTypography>
              )}

              <MKBox mt={4} mb={2}>
                <MKButton type="submit" variant="gradient" color="info" fullWidth>
                  Sign In
                </MKButton>
              </MKBox>

              <MKBox mt={2} textAlign="center">
                <MKTypography variant="button" color="text">
                  Don&apos;t have an account?{" "}
                  <MKTypography
                    component={Link}
                    to="/pages/authentication/sign-up"
                    variant="button"
                    color="info"
                    fontWeight="medium"
                    textGradient
                  >
                    Sign up
                  </MKTypography>
                </MKTypography>
              </MKBox>
            </MKBox>
          </MKBox>
        </Card>
      </Grid>
    </Grid>
  );
}

export default SignIn;
