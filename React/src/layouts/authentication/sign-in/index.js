import { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";
import BasicLayout from "layouts/authentication/components/BasicLayout";
import bgImage from "assets/images/bg-sign-in-basic.jpeg";
import { AuthContext } from "context/auth-context";
import Footer from "examples/Footer";

// The fetch function to handle API request
async function loginUser(credentials, login, navigator) {
  const response = await fetch("https://localhost:7110/api/Account/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();

  if (data.token) {
    const expirationTime = new Date(new Date().getTime() + +data.expiration * 1000);
    login(data.token, expirationTime);
  } else {
    console.error("Login failed:", data);
  }

  return data;
}

function Basic() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null); // State to hold error message
  const [usernameFocused, setUsernameFocused] = useState(false); // To track focus on username field
  const [passwordFocused, setPasswordFocused] = useState(false); // To track focus on password field
  const [usernameError, setUsernameError] = useState(false); // To handle username error display
  const [passwordError, setPasswordError] = useState(false); // To handle password error display
  const { login } = useContext(AuthContext); // Get authentication status from context

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Clear any previous error messages
    setError(null);

    // Create the credentials object
    const credentials = { username, password };

    // Call the login API
    try {
      const result = await loginUser(credentials, login); // Pass the login function to loginUser
      if (result && result.token) {
        // Assuming the API returns a token on success
        console.log("Login successful", result);
        // Redirect to dashboard after successful login
      } else {
        setError("Invalid username or password.");
      }
    } catch (error) {
      console.error("Error logging in:", error);
      setError("An error occurred while logging in. Please try again.");
    }
  };

  // Disable the login button if username or password is empty
  const isLoginDisabled = !username || !password;

  const handleFocus = (field) => {
    if (field === "username") {
      setUsernameFocused(true);
      setUsernameError(false);
    } else if (field === "password") {
      setPasswordFocused(true);
      setPasswordError(false);
    }
  };

  const handleBlur = (field) => {
    if (field === "username" && !username) {
      setUsernameError(true); // Show error if empty on blur
    } else if (field === "password" && !password) {
      setPasswordError(true); // Show error if empty on blur
    }
  };

  return (
    <BasicLayout image={bgImage}>
      <Card>
        <MDBox
          variant="gradient"
          bgColor="info"
          borderRadius="lg"
          coloredShadow="info"
          mx={2}
          mt={-3}
          p={2}
          mb={1}
          textAlign="center"
        >
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={0}>
            Sign in
          </MDTypography>
        </MDBox>
        <MDBox pt={4} pb={3} px={3}>
          <MDBox component="form" onSubmit={handleSubmit}>
            {/* Display error message if exists */}
            {error && (
              <MDBox mb={2} color="error.main" textAlign="center">
                <MDTypography variant="body2" color="error">
                  {error}
                </MDTypography>
              </MDBox>
            )}
            <MDBox mb={2}>
              <MDInput
                type="text"
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onFocus={() => handleFocus("username")}
                onBlur={() => handleBlur("username")}
                fullWidth
                error={usernameError} // Show error if field is empty and blurred
                helperText={usernameError && "Username is required."} // Display helper text only if error
              />
            </MDBox>
            <MDBox mb={2}>
              <MDInput
                type="password"
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => handleFocus("password")}
                onBlur={() => handleBlur("password")}
                fullWidth
                error={passwordError} // Show error if field is empty and blurred
                helperText={passwordError && "Password is required."} // Display helper text only if error
              />
            </MDBox>
            <MDBox mt={4} mb={1}>
              <MDButton
                variant="gradient"
                color="info"
                fullWidth
                type="submit"
                disabled={isLoginDisabled} // Disable the button if any field is empty
              >
                Sign in
              </MDButton>
            </MDBox>
            <MDBox mt={3} mb={1} textAlign="center">
              <MDTypography variant="button" color="text">
                Don&apos;t have an account?{" "}
                <MDTypography
                  component={Link}
                  to="/authentication/sign-up"
                  variant="button"
                  color="info"
                  fontWeight="medium"
                  textGradient
                >
                  Sign up
                </MDTypography>
              </MDTypography>
            </MDBox>
          </MDBox>
        </MDBox>
      </Card>
    </BasicLayout>
  );
}

export default Basic;
