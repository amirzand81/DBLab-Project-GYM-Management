import Grid from "@mui/material/Grid";
import MDBox from "components/MDBox";
import ComplexStatisticsCard from "examples/Cards/StatisticsCards/ComplexStatisticsCard";
import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "context/auth-context";

function ReportsTopIcons() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cardsData, setCardsData] = useState([]);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);

        // API request to fetch statistics data
        const response = await axios.get("https://localhost:7110/api/Admin/4charts", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.data) {
          // Transform API data to match the card structure
          const transformedData = [
            {
              color: "dark",
              icon: "group",
              title: "New Members",
              count: response.data.members[1],
              percentage: {
                color: getPercentageColor(response.data.members[2]),
                amount: response.data.members[2],
                label: "than last week",
              },
            },
            {
              color: "info",
              icon: "people_alt",
              title: "New Instructors",
              count: response.data.instructors[1],
              percentage: {
                color: getPercentageColor(response.data.instructors[2]),
                amount: response.data.instructors[2],
                label: "than last month",
              },
            },
            {
              color: "success",
              icon: "today",
              title: "Today's Attendances",
              count: response.data.attendances[1],
              percentage: {
                color: getPercentageColor(response.data.attendances[2]),
                amount: response.data.attendances[2],
                label: "than yesterday",
              },
            },
            {
              color: "primary",
              icon: "monetization_on",
              title: "Today's Payments",
              count: response.data.payments[1],
              percentage: {
                color: getPercentageColor(response.data.payments[2]),
                amount: response.data.payments[2],
                label: "than yesterday",
              },
            },
          ];

          // Update state with the transformed data
          setCardsData(transformedData);
        } else {
          throw new Error("Unexpected API response format");
        }
      } catch (err) {
        console.error("Error fetching stats:", err);
        setError(
          <MDBox>
            <h6 style={{ color: "red" }}>
              {"Failed to fetch statistics. Please try again later."}
            </h6>
            <br />
          </MDBox>
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Helper function to determine the color based on percentage
  const getPercentageColor = (percentage) => {
    // Check for negative percentage
    if (percentage.startsWith("-")) {
      return "error"; // Negative percentage -> red
    }

    // Check for zero percentage
    if (percentage === "+0%") {
      return "info"; // Zero percentage -> blue/neutral
    }

    // Default: positive percentage -> green (success)
    return "success";
  };

  return (
    <Grid>
      {error}
      {loading && (
        <MDBox>
          <h6>{`Loading ...`}</h6>
          <br />
        </MDBox>
      )}
      <Grid container spacing={3}>
        {cardsData.map((card, index) => (
          <Grid item xs={12} md={6} lg={3} key={index}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color={card.color}
                icon={card.icon}
                title={card.title}
                count={card.count}
                percentage={card.percentage}
              />
            </MDBox>
          </Grid>
        ))}
      </Grid>
    </Grid>
  );
}

export default ReportsTopIcons;
