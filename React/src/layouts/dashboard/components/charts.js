import { useEffect, useState } from "react"; // Import hooks for state and effect
import Grid from "@mui/material/Grid";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import ReportsLineChart from "examples/Charts/LineCharts/ReportsLineChart"; // Assuming you're using a line chart for this
import ReportsBarChart from "examples/Charts/BarCharts/ReportsBarChart";
import { AuthContext } from "context/auth-context";
import { useContext } from "react";

const sales = {
  labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: { label: "Mobile apps", data: [50, 40, 300, 320, 500, 350, 200, 230, 500, 500] },
};

const tasks = {
  labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: { label: "Desktop apps", data: [50, 40, 300, 220, 500, 250, 400, 230] },
};

function Charts() {
  // State for the attendance bar chart data
  const [barData, setBarData] = useState({
    labels: [],
    datasets: { label: "Total Attendance Per Day", data: [] },
  });

  const { token } = useContext(AuthContext);

  // State for the signups bar chart data (for the second chart)
  const [signupData, setSignupData] = useState({
    labels: [],
    datasets: { label: "Total Signups per Month", data: [] },
  });

  // State for the third chart (signups data)
  const [thirdSignupData, setThirdSignupData] = useState({
    labels: [],
    datasets: { label: "Signups for New Campaign", data: [] },
  });

  // Fetch attendance data
  useEffect(() => {
    const fetchAttendanceData = async () => {
      try {
        const response = await fetch("https://localhost:7110/api/Admin/tot-attendance", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          throw new Error("Failed to fetch attendance data");
        }

        const data = await response.json();

        // Parse data for the attendance chart
        const labels = data.map((item) => item.DayOfWeek); // Extract days of the week
        const attendanceData = data.map((item) => item.TotalAttendances); // Extract attendance counts

        setBarData({
          labels,
          datasets: { label: "Total Attendance Per Day", data: attendanceData },
        });
      } catch (error) {
        console.error("Error fetching attendance data:", error);
      }
    };

    fetchAttendanceData();
  }, []); // Runs only once when the component mounts

  // Fetch signups data for the second chart
  useEffect(() => {
    const fetchSignupData = async () => {
      try {
        const response = await fetch("https://localhost:7110/api/Admin/tot-signup", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          throw new Error("Failed to fetch signup data");
        }

        const data = await response.json();

        // Parse data for the signups chart (second chart)
        const months = data.map((item) => item.MonthName); // Extract month names
        const signups = data.map((item) => item.Signups); // Extract signup counts

        setSignupData({
          labels: months,
          datasets: { label: "Total Signups per Month", data: signups },
        });
      } catch (error) {
        console.error("Error fetching signup data:", error);
      }
    };

    fetchSignupData();
  }, []); // Runs only once when the component mounts

  // Fetch the third chart data for signups (you can adapt this to your needs)
  useEffect(() => {
    const fetchThirdSignupData = async () => {
      try {
        const response = await fetch("https://localhost:7110/api/Admin/char3", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          throw new Error("Failed to fetch signup data for third chart");
        }

        const data = await response.json();

        // Parse data for the third chart
        const months = data.map((item) => item.MonthName); // Extract month names
        const signups = data.map((item) => item.NetProfit); // Extract signup counts

        setThirdSignupData({
          labels: months,
          datasets: { label: "Monthly Profit Calculation", data: signups },
        });
      } catch (error) {
        console.error("Error fetching signup data for third chart:", error);
      }
    };

    fetchThirdSignupData();
  }, []); // Runs only once when the component mounts

  return (
    <MDBox mt={4.5}>
      <Grid container spacing={3}>
        {/* Attendance Bar Chart */}
        <Grid item xs={12} md={6} lg={4}>
          <MDBox mb={3}>
            <ReportsBarChart
              color="info"
              title="Total Attendance Per Day"
              date="Last Week"
              chart={barData} // Pass the barData to the attendance chart
            />
          </MDBox>
        </Grid>

        {/* Total Signups per Month Line Chart (Second Chart) */}
        <Grid item xs={12} md={6} lg={4}>
          <MDBox mb={3}>
            <ReportsLineChart
              color="success"
              title="Total Signups per Month"
              date="Last Month"
              chart={signupData} // Pass the signupData to the line chart
            />
          </MDBox>
        </Grid>

        {/* Signups for New Campaign Line Chart (Third Chart) */}
        <Grid item xs={12} md={6} lg={4}>
          <MDBox mb={3}>
            <ReportsLineChart
              color="dark"
              title="Signups for New Campaign"
              date="Last Month"
              chart={thirdSignupData} // Pass the thirdSignupData to the third chart
            />
          </MDBox>
        </Grid>
      </Grid>
    </MDBox>
  );
}

export default Charts;
