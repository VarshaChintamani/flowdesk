import {
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

const tickets = [
  {
    id: "#1024",
    subject: "Payment failed",
    customer: "John Smith",
    priority: "High",
    status: "Open",
  },
  {
    id: "#1023",
    subject: "Unable to login",
    customer: "Sarah Thomas",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: "#1022",
    subject: "Refund request",
    customer: "Michael Brown",
    priority: "Low",
    status: "Resolved",
  },
  {
    id: "#1021",
    subject: "Account verification",
    customer: "Emma Wilson",
    priority: "Medium",
    status: "Open",
  },
  {
    id: "#1020",
    subject: "Subscription issue",
    customer: "David Miller",
    priority: "High",
    status: "Pending",
  },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High":
      return "error";
    case "Medium":
      return "warning";
    default:
      return "success";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "Open":
      return "info";
    case "Pending":
      return "warning";
    default:
      return "success";
  }
};

const RecentTickets = () => {
  return (
    <Card sx={{ mt: 3 }}>
      <CardContent sx={{ p: 0 }}>
        <Typography
          variant="h6"
          sx={{
            px: 2.5,
            pt: 2.5,
            pb: 2,
          }}
        >
          Recent Tickets
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Ticket</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {tickets.map((ticket) => (
                <TableRow
                  key={ticket.id}
                  hover
                  sx={{
                    "&:last-child td": {
                      borderBottom: 0,
                    },
                  }}
                >
                  <TableCell>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 14,
                      }}
                    >
                      {ticket.id}
                    </Typography>
                  </TableCell>

                  <TableCell>{ticket.subject}</TableCell>

                  <TableCell>{ticket.customer}</TableCell>

                  <TableCell>
                    <Chip
                      label={ticket.priority}
                      color={getPriorityColor(ticket.priority)}
                      size="small"
                    />
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={ticket.status}
                      color={getStatusColor(ticket.status)}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default RecentTickets;