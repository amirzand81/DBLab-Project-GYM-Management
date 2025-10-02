// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// Material Dashboard 2 React example components
import TimelineItem from "examples/Timeline/TimelineItem";
import { AuthContext } from "context/auth-context";
import { useContext } from "react";
import { useState, useEffect } from "react";

function Report() {
  // State to store the API response data
  const [data, setData] = useState(null);
  const { token } = useContext(AuthContext);

  // Fetch data from the API when the component mounts
  useEffect(() => {
    fetch("https://localhost:7110/api/Admin/gym-geometry", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => setData(data[0])) // Assuming the API returns an array and we are interested in the first object
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  // If data is not loaded, show a loading message
  if (!data) {
    return <MDTypography variant="h6">Loading...</MDTypography>;
  }

  return (
    <Card sx={{ height: "100%" }}>
      <MDBox pt={3} px={3}>
        <MDTypography variant="h6" fontWeight="medium">
          Overview Report
        </MDTypography>
      </MDBox>
      <MDBox p={2}>
        <TimelineItem
          color="success"
          icon="account_balance_wallet" // New icon for Total Gym Budget
          title={`Total Gym Budget: $${data.TotalGymBudget}`}
          dateTime={`At all`}
        />
        <TimelineItem
          color="info"
          icon="emoji_events" // Icon for gym benefit (success)
          title={`Total Gym Benefit: $${data.TotalGymBenefitThisMonth}`}
          dateTime={`This Month`}
        />
        <TimelineItem
          color="primary"
          icon="group" // Icon for the count of instructors
          title={`Instructors: ${data.CountOfAllInstructors}`}
          dateTime="Total count"
        />
        <TimelineItem
          color="warning"
          icon="people" // Icon for the count of members
          title={`Members: ${data.CountOfAllMembers}`}
          dateTime="Total count"
          lastItem
        />
      </MDBox>
    </Card>
  );
}

export default Report;
