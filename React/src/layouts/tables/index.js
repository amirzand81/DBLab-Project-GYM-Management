import { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import PropTypes from "prop-types"; // Import PropTypes for validation
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDAvatar from "components/MDAvatar";
import MDBadge from "components/MDBadge";
import { Icon } from "@mui/material";
// Material Dashboard 2 React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DataTable from "examples/Tables/DataTable";
import ActionMenu from "./ActionMenu";

// Author component
const Author = ({ image, name, email }) => (
  <MDBox display="flex" alignItems="center" lineHeight={1}>
    <MDAvatar src={image} name={name} size="sm" />
    <MDBox ml={2} lineHeight={1}>
      <MDTypography display="block" variant="button" fontWeight="medium">
        {name}
      </MDTypography>
      <MDTypography variant="caption">{email}</MDTypography>
    </MDBox>
  </MDBox>
);

Author.propTypes = {
  image: PropTypes.string.isRequired, // Image should be a string URL
  name: PropTypes.string.isRequired, // Name should be a string
  email: PropTypes.string.isRequired, // Email should be a string
};

// Data fetching function
const fetchUserData = async () => {
  const response = await fetch("https://localhost:7110/api/Admin/users");
  const data = await response.json();
  return data;
};

// Data function
function getTableData(users) {
  return {
    columns: [
      { Header: "User", accessor: "user", width: "30%", align: "left" },
      { Header: "Phone", accessor: "phone", align: "left" },
      { Header: "Status", accessor: "status", align: "center" },
      { Header: "Employed", accessor: "employed", align: "center" },
      { Header: "Action", accessor: "action", align: "center" },
    ],
    rows: users.map((user) => ({
      user: (
        <Author
          image={
            "https://icons.veryicon.com/png/o/miscellaneous/two-color-icon-library/user-286.png"
          }
          name={user.Name}
          email={user.Email}
        />
      ),
      phone: <h5 style={{ textAlign: "left" }}>{user.PhoneNumber} </h5>,
      status: (
        <MDBox ml={-1} sx={{ width: "100px", minWidth: "120px" }}>
          <MDBadge
            badgeContent={user.UserType === "None" ? "None" : user.UserType}
            color={
              user.UserType === "None" ? "dark" : user.UserType === "Both" ? "warning" : "success"
            }
            variant="gradient"
            size="sm"
          />
        </MDBox>
      ),
      employed: (
        <MDTypography component="a" href="#" variant="caption" color="text" fontWeight="medium">
          {user.BirthdayDate}
        </MDTypography>
      ),
      action: <ActionMenu status={user.UserType} userId={user.UserId} />,
    })),
  };
}

function Tables() {
  const [users, setUsers] = useState([]);
  const { columns, rows } = getTableData(users);

  useEffect(() => {
    const fetchData = async () => {
      const userData = await fetchUserData();
      setUsers(userData);
    };

    fetchData();
  }, []);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox pt={6} pb={3}>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <Card>
              <MDBox
                mx={2}
                mt={-3}
                py={3}
                px={2}
                variant="gradient"
                bgColor="info"
                borderRadius="lg"
                coloredShadow="info"
              >
                <MDTypography variant="h6" color="white">
                  Users
                </MDTypography>
              </MDBox>

              <MDBox pt={3}>
                <DataTable
                  table={{ columns, rows }}
                  isSorted={false}
                  entriesPerPage={false}
                  showTotalEntries={false}
                  perPage={10}
                  noEndBorder
                />
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Tables;
