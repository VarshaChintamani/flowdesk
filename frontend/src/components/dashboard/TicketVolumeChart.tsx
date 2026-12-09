import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, Typography } from "@mui/material";

const ticketData = [
  { day: "Mon", tickets: 32 },
  { day: "Tue", tickets: 45 },
  { day: "Wed", tickets: 38 },
  { day: "Thu", tickets: 52 },
  { day: "Fri", tickets: 48 },
  { day: "Sat", tickets: 30 },
  { day: "Sun", tickets: 36 },
];

const TicketVolumeChart = () => {
  return (
    <Card sx={{ flex: 2, minWidth: 0 }}>
      <CardContent>
        <Typography
          variant="h6"
          sx={{ mb: 3 }}
        >
          Ticket Volume
        </Typography>

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={ticketData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="tickets"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default TicketVolumeChart;