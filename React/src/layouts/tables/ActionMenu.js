import * as React from "react";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PropTypes from "prop-types";

const options = ["Show Information", "To Admin", "To Member", "To Instructor", "Delete User"];
const ITEM_HEIGHT = 70;

export default function ActionMenu(props) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // Function to handle the "Delete User" action
  const handleDeleteUser = async () => {
    try {
      const userId = props.UserId; // Get UserId from props
      const response = await fetch(`https://localhost:7110/api/Admin/user-delete`, {
        method: "DELETE", // You might want to change the method to 'POST' if DELETE is not allowed
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }), // Send the userId as the request body
      });

      if (response.ok) {
        console.log("User deleted successfully.");
        // Handle any further logic, e.g., closing the menu or notifying the user
      } else {
        console.error("Failed to delete user.");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
    handleClose(); // Close the menu after performing the action
  };

  return (
    <div>
      <IconButton
        aria-label="more"
        id="long-button"
        aria-controls={open ? "long-menu" : undefined}
        aria-expanded={open ? "true" : undefined}
        aria-haspopup="true"
        onClick={handleClick}
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="long-menu"
        MenuListProps={{
          "aria-labelledby": "long-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: {
            style: {
              maxHeight: ITEM_HEIGHT * 4.5,
              width: "20ch",
            },
          },
        }}
      >
        {options.map((option) => (
          <MenuItem
            key={option}
            onClick={() => {
              if (option === "Delete User") {
                handleDeleteUser(); // Call the function when "Delete User" is clicked
              } else {
                handleClose();
              }
            }}
          >
            {option}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}

ActionMenu.propTypes = {
  UserId: PropTypes.string.isRequired, // Specify that UserId is a required string
};
