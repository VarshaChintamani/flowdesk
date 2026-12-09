import { Box, Typography } from "@mui/material";
import StatCard from "../../components/dashboard/StatCard";
import TicketVolumeChart from "../../components/dashboard/TicketVolumeChart";
import PriorityChart from "../../components/dashboard/PriorityChart";
import RecentTickets from "../../components/dashboard/RecentTickets";

const Dashboard = () => {
  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4">
          Dashboard
        </Typography>

        <Typography
          sx={{
            mt: 0.5,
            color: "text.secondary",
          }}
        >
          Welcome back, Varsha 👋 Here's what's happening today.
        </Typography>
      </Box>

      {/* Stats */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <StatCard
          title="Total Tickets"
          value="248"
          subtitle="+12% from last month"
        />

        <StatCard
          title="Open Tickets"
          value="64"
          subtitle="8% from last month"
        />

        <StatCard
          title="Resolved"
          value="172"
          subtitle="+18% from last month"
        />

        <StatCard
          title="Customer Satisfaction"
          value="4.8"
          subtitle="Excellent rating"
        />
      </Box>
      {/* Charts */}
<Box
  sx={{
    display: "flex",
    gap: 2,
    mt: 3,
    flexWrap: "wrap",
  }}
>
  <TicketVolumeChart />

  <PriorityChart />
</Box>
<RecentTickets />
    </Box>
  );
};

export default Dashboard;