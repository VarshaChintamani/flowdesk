import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Box, Card, CardContent, Typography } from "@mui/material";

const priorityData = [
  { name: "High", value: 28 },
  { name: "Medium", value: 45 },
  { name: "Low", value: 27 },
];

const COLORS = ["#EF4444", "#F59E0B", "#22C55E"];

const PriorityChart = () => {
  return (
    <Card sx={{ flex: 1, minWidth: 280 }}>
      <CardContent>
        <Typography
          variant="h6"
          sx={{ mb: 2 }}
        >
          Ticket Priority
        </Typography>

        <Box sx={{ width: "100%", height: 280 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={priorityData}
                dataKey="value"
                nameKey="name"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={3}
              >
                {priorityData.map((entry, index) => (
                  <Cell
                    key={`cell-${entry.name}`}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PriorityChart;