/**
=========================================================
* Material Dashboard 2 React - v2.2.0
=========================================================
* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)
Coded by www.creative-tim.com
=========================================================
* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import { forwardRef } from "react";
import PropTypes from "prop-types"; // prop-types for typechecking props
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import MDSelectRoot from "components/MDSelect/MDSelectRoot"; // Custom styles

const MDSelect = forwardRef(({ error, success, disabled, label, options, ...rest }, ref) => (
  <FormControl {...rest} ref={ref} error={error} disabled={disabled} fullWidth variant="outlined">
    <InputLabel>{label}</InputLabel>
    <MDSelectRoot {...rest} ownerState={{ error, success, disabled }} label={label}>
      {options.map((option, index) => (
        <MenuItem key={index} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </MDSelectRoot>
  </FormControl>
));

// Default props for MDSelect
MDSelect.defaultProps = {
  error: false,
  success: false,
  disabled: false,
  options: [],
};

// Prop types for MDSelect
MDSelect.propTypes = {
  error: PropTypes.bool,
  success: PropTypes.bool,
  disabled: PropTypes.bool,
  label: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.any,
      label: PropTypes.string,
    })
  ).isRequired,
};

export default MDSelect;
