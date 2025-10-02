// @mui material components
import Grid from "@mui/material/Grid";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";

// Material Dashboard 2 React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

// Dashboard components
import MembershipType from "layouts/dashboard/components/MembershipType";
import Report from "layouts/dashboard/components/Report";
import ReportsTopIcons from "layouts/dashboard/components/reportsTopIcons";
import Charts from "layouts/dashboard/components/charts";

function Dashboard() {
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox py={3}>
        <ReportsTopIcons />
        <Charts />
        <MDBox>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} lg={8}>
              <MembershipType />
            </Grid>
            <Grid item xs={12} md={6} lg={4}>
              <Report />
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Dashboard;
