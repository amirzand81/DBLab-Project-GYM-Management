import { useState, useEffect, useContext } from "react";
import Snackbar from "@mui/material/Snackbar";
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Card from "@mui/material/Card";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";
import Tooltip from "@mui/material/Tooltip";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDProgress from "components/MDProgress";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { AuthContext } from "context/auth-context";
import DataTable from "examples/Tables/DataTable";
import PropTypes from "prop-types"; // Import PropTypes
import MDAvatar from "components/MDAvatar";

// Define the MemberShipType component
const MemberShipType = ({ image, name }) => (
  <MDBox display="flex" alignItems="center" lineHeight={1}>
    <MDAvatar src={image} name={name} size="sm" />
    <MDTypography variant="button" fontWeight="medium" ml={1} lineHeight={1}>
      {name}
    </MDTypography>
  </MDBox>
);

function Data({ onEdit, onDelete, membershipData, setMembershipData }) {
  const data = {
    columns: [
      { Header: "Name", accessor: "names", width: "25%", align: "left" },
      { Header: "Period (month)", accessor: "periods", width: "25%", align: "left" },
      { Header: "Signup Fee", accessor: "fee", width: "25%", align: "center" },
      { Header: "Actions", accessor: "actions", align: "center" },
    ],

    rows: membershipData.map((item) => {
      const maxMembershipPeriod = membershipData.reduce((max, current) => {
        return current.MembershipPeriod > max ? current.MembershipPeriod : max;
      }, 0);

      const progressPercentage = (item.MembershipPeriod / maxMembershipPeriod) * 100;

      return {
        names: <MemberShipType image={item.URL} name={item.Name} />,
        periods: (
          <MDBox width="8rem" textAlign="left">
            <Tooltip title={`${item.MembershipPeriod} Month`} arrow>
              <div>
                <MDProgress value={progressPercentage} color="info" variant="gradient" />
              </div>
            </Tooltip>
          </MDBox>
        ),
        fee: (
          <MDTypography variant="caption" color="text" fontWeight="medium">
            ${item.SignupFee}
          </MDTypography>
        ),
        actions: (
          <MDBox display="flex" justifyContent="center">
            <Tooltip title="Edit" arrow>
              <IconButton onClick={() => onEdit(item)} color="primary">
                <EditIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete" arrow>
              <IconButton onClick={() => onDelete(item)} color="secondary">
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </MDBox>
        ),
      };
    }),
  };

  const { columns, rows } = data;

  return (
    <MDBox>
      <DataTable
        table={{ columns, rows }}
        showTotalEntries={false}
        isSorted={false}
        canSearch={false}
        noEndBorder
        perPage={5}
        entriesPerPage={false}
      />
    </MDBox>
  );
}

Data.propTypes = {
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  membershipData: PropTypes.array.isRequired,
  setMembershipData: PropTypes.func.isRequired,
};

MemberShipType.propTypes = {
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
};

function MembershipType() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [currentMembership, setCurrentMembership] = useState({
    name: "",
    fee: "",
    period: "",
    photoUrl: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [membershipData, setMembershipData] = useState([]); // New state to hold the list

  const { token } = useContext(AuthContext);

  const API_URL = "https://localhost:7110/api/Admin";

  const fetchMembershipData = async () => {
    try {
      const response = await fetch("https://localhost:7110/api/Admin/membership-types", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setMembershipData(data); // Update the list when data is fetched
      } else {
        throw new Error("Failed to fetch data");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchMembershipData(); // Fetch data on initial load
    }
  }, [token]);

  const handleAddNewMembership = () => {
    setCurrentMembership({
      name: "",
      fee: "",
      period: "",
      photoUrl: "",
    });
    setModalType("add");
    setIsModalOpen(true);
  };

  const handleEditMembership = (membership) => {
    setCurrentMembership({
      MembershipID: membership.MembershipID || "",
      name: membership.Name || "",
      fee: membership.SignupFee || "",
      period: membership.MembershipPeriod || "",
      photoUrl: membership.URL || "",
    });
    setModalType("edit");
    setIsModalOpen(true);
  };

  const handleDeleteMembership = (membership) => {
    setCurrentMembership(membership);
    setModalType("delete");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalType(null);
    setCurrentMembership({
      name: "",
      fee: "",
      period: "",
      photoUrl: "",
    });
    setErrorMessage("");
  };

  const handleSaveMembership = async () => {
    if (!currentMembership.name.trim()) {
      setErrorMessage("Membership Name is required.");
      return;
    }

    if (currentMembership.fee <= 0) {
      setErrorMessage("Signup Fee must be a positive number.");
      return;
    }

    if (currentMembership.period <= 0) {
      setErrorMessage("Period must be a positive number.");
      return;
    }

    try {
      const method = modalType === "add" ? "POST" : "PUT";
      const url =
        modalType === "add"
          ? `${API_URL}/membership-types-add`
          : `${API_URL}/membership-types-edit`;

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          MembershipID: currentMembership.MembershipID,
          Name: currentMembership.name,
          Fee: currentMembership.fee,
          Period: currentMembership.period,
          URL: currentMembership.photoUrl,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save membership");
      }

      setSnackbarMessage(`${modalType === "add" ? "Added" : "Updated"} membership successfully!`);
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      fetchMembershipData(); // Refresh list after adding/editing
      handleCloseModal();
    } catch (error) {
      setSnackbarMessage("Error saving membership!");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleDeleteConfirmed = async () => {
    const membershipID = currentMembership.MembershipID;
    if (!membershipID || isNaN(membershipID)) {
      console.error("Invalid MembershipID");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/membership-types-delete`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parseInt(membershipID)),
      });

      if (!response.ok) {
        throw new Error("Failed to delete membership");
      }

      setSnackbarMessage("Deleted membership successfully!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      fetchMembershipData(); // Refresh list after deletion
      handleCloseModal();
    } catch (error) {
      setSnackbarMessage("Error deleting membership!");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  // Close modal when clicking outside
  const handleOverlayClick = (e) => {
    if (e.target.id === "modal-overlay") {
      handleCloseModal();
    }
  };

  return (
    <Card>
      {/* Overlay background when modal is open */}
      {isModalOpen && (
        <div
          id="modal-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 99, // Make sure it's behind the modal
          }}
          onClick={handleOverlayClick} // Handle click outside modal to close it
        />
      )}

      <MDBox display="flex" justifyContent="space-between" alignItems="center" p={3}>
        <MDTypography variant="h6" gutterBottom>
          Membership Types
        </MDTypography>
        <MDButton variant="contained" color="info" onClick={handleAddNewMembership}>
          Add Item
        </MDButton>
      </MDBox>
      <Data
        onEdit={handleEditMembership}
        onDelete={handleDeleteMembership}
        membershipData={membershipData}
        setMembershipData={setMembershipData}
      />

      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 100,
            backgroundColor: "#fff",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            padding: "20px",
            width: "400px",
          }}
        >
          {(modalType === "add" || modalType === "edit") && (
            <MDBox display="flex" flexDirection="column" gap={2}>
              <MDBox
                variant="gradient"
                bgColor="info"
                borderRadius="lg"
                coloredShadow="info"
                mx={2}
                mt={-5}
                p={2}
                mb={1}
                textAlign="center"
              >
                <MDTypography variant="h5" fontWeight="medium" color="white">
                  {modalType === "add" ? "Add New" : "Edit"} Membership
                </MDTypography>
              </MDBox>
              <MDBox mb={2}>
                <MDInput
                  label="Name"
                  value={currentMembership.name}
                  onChange={(e) =>
                    setCurrentMembership({ ...currentMembership, name: e.target.value })
                  }
                  fullWidth
                />
              </MDBox>
              <MDBox mb={2}>
                <MDInput
                  label="Signup Fee"
                  type="number"
                  value={currentMembership.fee}
                  onChange={(e) =>
                    setCurrentMembership({ ...currentMembership, fee: e.target.value })
                  }
                  fullWidth
                />
              </MDBox>
              <MDBox mb={2}>
                <MDInput
                  label="Period (Months)"
                  type="number"
                  value={currentMembership.period}
                  onChange={(e) =>
                    setCurrentMembership({ ...currentMembership, period: e.target.value })
                  }
                  fullWidth
                />
              </MDBox>
              <MDBox mb={2}>
                <MDInput
                  label="Photo URL"
                  value={currentMembership.photoUrl}
                  onChange={(e) =>
                    setCurrentMembership({ ...currentMembership, photoUrl: e.target.value })
                  }
                  fullWidth
                />
              </MDBox>
              <MDBox display="flex" justifyContent="space-between">
                <MDButton variant="outlined" color="dark" onClick={handleCloseModal}>
                  Cancel
                </MDButton>
                <MDButton variant="contained" color="success" onClick={handleSaveMembership}>
                  Save
                </MDButton>
              </MDBox>
            </MDBox>
          )}
          {modalType === "delete" && (
            <MDBox display="flex" flexDirection="column" gap={2}>
              <MDBox
                variant="gradient"
                bgColor="error"
                borderRadius="lg"
                coloredShadow="error"
                mx={2}
                mt={-5}
                p={2}
                mb={1}
                textAlign="center"
              >
                <MDTypography variant="h5" fontWeight="medium" color="white">
                  Delete Membership
                </MDTypography>
              </MDBox>
              <MDTypography variant="body2" color="text" align="center">
                Are you sure to delete?
                <br />
                <br />
              </MDTypography>
              <MDBox display="flex" justifyContent="space-between">
                <MDButton variant="outlined" color="dark" onClick={handleCloseModal}>
                  Cancel
                </MDButton>
                <MDButton variant="contained" color="error" onClick={handleDeleteConfirmed}>
                  Delete
                </MDButton>
              </MDBox>
            </MDBox>
          )}
        </div>
      )}

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        message={snackbarMessage}
        severity={snackbarSeverity}
        anchorOrigin={{ vertical: "top", horizontal: "right" }} // Changed position to top-right
        action={
          <IconButton size="small" color="inherit" onClick={handleSnackbarClose}>
            <CloseIcon />
          </IconButton>
        }
      />
    </Card>
  );
}

export default MembershipType;
