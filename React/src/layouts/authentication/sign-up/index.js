import { useState, useRef } from "react"; // Import React's useState hook and useRef
import { Link } from "react-router-dom";
import Card from "@mui/material/Card";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";
import CoverLayout from "layouts/authentication/components/CoverLayout";
import bgImage from "assets/images/background.jpg";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";

function Cover() {
  const [gender, setGender] = useState("");
  const [inputDate, setInputDate] = useState(dayjs());
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [name, setname] = useState("");
  const [isChecked, setIsChecked] = useState(false); // Checkbox for Terms and Conditions
  const [errors, setErrors] = useState({}); // To track errors
  const [message, setMessage] = useState(""); // To track success or error message
  const [isFormDisabled, setIsFormDisabled] = useState(false); // To disable form after successful registration

  // Refs for inputs to focus on invalid ones
  const emailRef = useRef(null);
  const nameRef = useRef(null);
  const passwordRef = useRef(null);
  const phoneRef = useRef(null);
  const addressRef = useRef(null);
  const genderRef = useRef(null); // Ref for gender select

  const handleGenderChange = (event) => {
    setGender(event.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requestData = {
      email: email,
      name: name,
      password: password,
      gender: gender,
      phoneNumber: phone,
      address: address,
      birthdayDate: inputDate.toISOString(), // Format to ISO string
    };

    // Initialize errors state
    const newErrors = {};

    // Check for empty fields
    Object.keys(requestData).forEach((key) => {
      if (requestData[key] === "") {
        newErrors[key] = "This field is required";
      }
    });

    if (Object.keys(newErrors).length > 0) {
      // Set errors state
      setErrors(newErrors);

      // Focus on the first empty field
      if (newErrors.name) nameRef.current.focus();
      else if (newErrors.email) emailRef.current.focus();
      else if (newErrors.password) passwordRef.current.focus();
      else if (newErrors.phoneNumber) phoneRef.current.focus();
      else if (newErrors.address) addressRef.current.focus();
      else if (newErrors.gender) genderRef.current.focus();

      return; // Stop the submission if there are errors
    }

    try {
      const response = await fetch("https://localhost:7110/api/Account/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Registration successful:", data);

        // Show success message and disable form
        setMessage(data.message); // Store success message
        setIsFormDisabled(true); // Disable the form inputs
      } else {
        const errorData = await response.json();
        console.error("Registration failed:", errorData);

        // Show error message without disabling form
        setMessage("Registration failed: " + errorData.message);
        setIsFormDisabled(false);
      }
    } catch (error) {
      console.error("Error during registration:", error);

      // Show error message without disabling form
      setMessage("An error occurred. Please try again.");
      setIsFormDisabled(false);
    }
  };

  return (
    <CoverLayout image={bgImage} style={{ width: "100%", height: "100%" }}>
      <Card sx={{ width: "100%", maxWidth: "100%", overflow: "hidden" }}>
        <MDBox
          variant="gradient"
          bgColor="info"
          borderRadius="lg"
          coloredShadow="success"
          mx={2}
          mt={-3}
          p={3}
          mb={1}
          textAlign="center"
        >
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            Join us today
          </MDTypography>
          <MDTypography display="block" variant="button" color="white" my={1}>
            Enter your information to register
          </MDTypography>
        </MDBox>
        <MDBox pt={4} pb={3} px={3}>
          {message && (
            <MDBox
              sx={{
                backgroundColor: isFormDisabled ? "#008000" : "rgb(128, 0, 0)",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "20px",
              }}
            >
              <MDTypography color="white" variant="h6">
                {message}
              </MDTypography>
            </MDBox>
          )}
          <MDBox component="form" role="form" onSubmit={handleSubmit}>
            <MDBox mb={2}>
              <MDInput
                type="text"
                label="Name"
                variant="standard"
                fullWidth
                value={name}
                onChange={(e) => setname(e.target.value)}
                inputRef={nameRef}
                disabled={isFormDisabled} // Disable input if form is disabled
                error={!!errors.name}
                helperText={errors.name}
              />
            </MDBox>
            <MDBox mb={2}>
              <MDInput
                type="email"
                label="Email"
                variant="standard"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                inputRef={emailRef}
                disabled={isFormDisabled} // Disable input if form is disabled
                error={!!errors.email}
                helperText={errors.email}
              />
            </MDBox>
            <MDBox mb={2}>
              <MDInput
                type="password"
                label="Password"
                variant="standard"
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                inputRef={passwordRef}
                disabled={isFormDisabled} // Disable input if form is disabled
                error={!!errors.password}
                helperText={errors.password}
              />
            </MDBox>
            <MDBox mb={2}>
              <MDInput
                type="tel"
                label="Phone"
                variant="standard"
                fullWidth
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputRef={phoneRef}
                disabled={isFormDisabled} // Disable input if form is disabled
                error={!!errors.phoneNumber}
                helperText={errors.phoneNumber}
              />
            </MDBox>
            <MDBox mb={2}>
              <FormControl sx={{ width: "100%" }}>
                <InputLabel id="demo-simple-select-helper-label">Gender</InputLabel>
                <Select
                  labelId="demo-simple-select-helper-label"
                  id="demo-simple-select-helper"
                  value={gender}
                  onChange={handleGenderChange}
                  label="Gender"
                  sx={{
                    padding: "10px",
                    height: "40px",
                    fontSize: "1rem",
                  }}
                  inputRef={genderRef}
                  disabled={isFormDisabled} // Disable select input if form is disabled
                >
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value={"male"}>Male</MenuItem>
                  <MenuItem value={"female"}>Female</MenuItem>
                </Select>
              </FormControl>
              {errors.gender && (
                <MDTypography variant="caption" color="error">
                  {errors.gender}
                </MDTypography>
              )}
            </MDBox>
            <MDBox mb={2}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  sx={{ width: "100%" }}
                  label="BirthDate"
                  value={inputDate}
                  defaultValue={dayjs(new Date())}
                  onChange={(newValue) => setInputDate(newValue)}
                  disabled={isFormDisabled} // Disable date picker if form is disabled
                />
              </LocalizationProvider>
            </MDBox>
            <MDBox mb={2}>
              <MDInput
                label="Address"
                variant="standard"
                fullWidth
                multiline
                rows={4}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                inputRef={addressRef}
                disabled={isFormDisabled} // Disable input if form is disabled
                error={!!errors.address}
                helperText={errors.address}
              />
            </MDBox>

            <MDBox mt={4} mb={1}>
              <MDButton
                variant="gradient"
                color="info"
                fullWidth
                type="submit"
                disabled={isFormDisabled}
              >
                Register
              </MDButton>
            </MDBox>
            <MDBox mt={3} mb={1} textAlign="center">
              <MDTypography variant="button" color="text">
                Already have an account?{" "}
                <MDTypography
                  component={Link}
                  to="/authentication/sign-in"
                  variant="button"
                  color="info"
                  fontWeight="medium"
                  textGradient
                >
                  Sign In
                </MDTypography>
              </MDTypography>
            </MDBox>
          </MDBox>
        </MDBox>
      </Card>
    </CoverLayout>
  );
}

export default Cover;
