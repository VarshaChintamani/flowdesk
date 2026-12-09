import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Add, Search } from "@mui/icons-material";
import {
    Box,
    Button,
    Card,
    Chip,
    FormControl,
    InputAdornment,
    InputLabel,
    MenuItem,
    Pagination,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { addTicket, setTickets } from "../../store/ticketSlice";
import { getTickets, createTicket } from "../../services/ticketService";
// import { getPriorityColor, getStatusColor } from "./utils";
// const tickets = [
//     {
//         id: "#1024",
//         subject: "Payment failed",
//         customer: "John Smith",
//         agent: "Alex Johnson",
//         priority: "High",
//         status: "Open",
//         createdAt: "Sep 15, 2026",
//     },
//     {
//         id: "#1023",
//         subject: "Unable to login",
//         customer: "Sarah Thomas",
//         agent: "Emily Davis",
//         priority: "Medium",
//         status: "Pending",
//         createdAt: "Sep 15, 2026",
//     },
//     {
//         id: "#1022",
//         subject: "Refund request",
//         customer: "Michael Brown",
//         agent: "Alex Johnson",
//         priority: "Low",
//         status: "Resolved",
//         createdAt: "Sep 14, 2026",
//     },
//     {
//         id: "#1021",
//         subject: "Account verification",
//         customer: "Emma Wilson",
//         agent: "David Wilson",
//         priority: "Medium",
//         status: "Open",
//         createdAt: "Sep 14, 2026",
//     },
//     {
//         id: "#1020",
//         subject: "Subscription issue",
//         customer: "David Miller",
//         agent: "Emily Davis",
//         priority: "High",
//         status: "Pending",
//         createdAt: "Sep 13, 2026",
//     },
//     {
//         id: "#1019",
//         subject: "Unable to update profile",
//         customer: "Olivia Taylor",
//         agent: "Alex Johnson",
//         priority: "Low",
//         status: "Resolved",
//         createdAt: "Sep 13, 2026",
//     },
//     {
//         id: "#1018",
//         subject: "Invoice not received",
//         customer: "James Anderson",
//         agent: "David Wilson",
//         priority: "Medium",
//         status: "Open",
//         createdAt: "Sep 12, 2026",
//     },
// ];
interface TicketFormData {
    customer: string;
    subject: string;
    priority: string;
    description: string;
}
const getPriorityColor = (
    priority: string
): "error" | "warning" | "success" => {
    switch (priority) {
        case "High":
            return "error";
        case "Medium":
            return "warning";
        default:
            return "success";
    }
};

const getStatusColor = (
    status: string
): "info" | "warning" | "success" => {
    switch (status) {
        case "Open":
            return "info";
        case "Pending":
            return "warning";
        default:
            return "success";
    }
};

const Tickets = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [priority, setPriority] = useState("all");
    const [page, setPage] = useState(1);
    const [openCreateDialog, setOpenCreateDialog] = useState(false);
    const dispatch = useDispatch();
    const ticketList = useSelector(
        (state: RootState) => state.tickets.tickets
    );
useEffect(() => {
  const loadTickets = async () => {
    try {
      const data = await getTickets();

      dispatch(setTickets(data));
    } catch (error) {
      console.error("Failed to load tickets:", error);
    }
  };

  loadTickets();
}, [dispatch]);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<TicketFormData>();

   const handleCreateTicket = async (data: TicketFormData) => {
  try {
    const newTicket = await createTicket(data);

    dispatch(addTicket(newTicket));

    reset();
    setOpenCreateDialog(false);
    setPage(1);
  } catch (error) {
    console.error("Failed to create ticket:", error);
  }
};

    const rowsPerPage = 5;

    // Filter tickets
    const filteredTickets = ticketList.filter((ticket) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            ticket.id.toLowerCase().includes(searchText) ||
            ticket.subject.toLowerCase().includes(searchText) ||
            ticket.customer.toLowerCase().includes(searchText) ||
            ticket.agent.toLowerCase().includes(searchText);

        const matchesStatus =
            status === "all" || ticket.status.toLowerCase() === status;

        const matchesPriority =
            priority === "all" || ticket.priority.toLowerCase() === priority;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    // Pagination
    const totalPages = Math.ceil(filteredTickets.length / rowsPerPage);

    const paginatedTickets = filteredTickets.slice(
        (page - 1) * rowsPerPage,
        page * rowsPerPage
    );

    return (
        <Box sx={{ p: 3 }}>
            {/* Page Header */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        Tickets
                    </Typography>

                    <Typography
                        sx={{
                            mt: 0.5,
                            color: "text.secondary",
                            fontSize: 14,
                        }}
                    >
                        Manage and track customer support tickets
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={(event) => {
                        event.currentTarget.blur();
                        setOpenCreateDialog(true);
                    }}
                    sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        px: 2.5,
                    }}
                >
                    Create Ticket
                </Button>
            </Box>

            {/* Tickets Card */}
            <Card sx={{ p: 3 }}>
                {/* Filters */}
                <Box
                    sx={{
                        display: "flex",
                        gap: 2,
                        flexWrap: "wrap",
                        mb: 3,
                    }}
                >
                    {/* Search */}
                    <TextField
                        placeholder="Search tickets..."
                        size="small"
                        value={search}
                        onChange={(event) => {
                            setSearch(event.target.value);
                            setPage(1);
                        }}
                        sx={{
                            flex: 1,
                            minWidth: 250,
                        }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search fontSize="small" />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    {/* Status Filter */}
                    <FormControl size="small" sx={{ minWidth: 160 }}>
                        <InputLabel>Status</InputLabel>

                        <Select
                            label="Status"
                            value={status}
                            onChange={(event) => {
                                setStatus(event.target.value);
                                setPage(1);
                            }}
                        >
                            <MenuItem value="all">All Statuses</MenuItem>
                            <MenuItem value="open">Open</MenuItem>
                            <MenuItem value="pending">Pending</MenuItem>
                            <MenuItem value="resolved">Resolved</MenuItem>
                        </Select>
                    </FormControl>

                    {/* Priority Filter */}
                    <FormControl size="small" sx={{ minWidth: 160 }}>
                        <InputLabel>Priority</InputLabel>

                        <Select
                            label="Priority"
                            value={priority}
                            onChange={(event) => {
                                setPriority(event.target.value);
                                setPage(1);
                            }}
                        >
                            <MenuItem value="all">All Priorities</MenuItem>
                            <MenuItem value="high">High</MenuItem>
                            <MenuItem value="medium">Medium</MenuItem>
                            <MenuItem value="low">Low</MenuItem>
                        </Select>
                    </FormControl>
                </Box>

                {/* Tickets Table */}
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Ticket</TableCell>
                                <TableCell>Subject</TableCell>
                                <TableCell>Customer</TableCell>
                                <TableCell>Agent</TableCell>
                                <TableCell>Priority</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Created</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {/* Empty State */}
                            {paginatedTickets.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={7}>
                                        <Box
                                            sx={{
                                                py: 6,
                                                textAlign: "center",
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontWeight: 600,
                                                    mb: 0.5,
                                                }}
                                            >
                                                No tickets found
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    color: "text.secondary",
                                                    fontSize: 14,
                                                }}
                                            >
                                                Try changing your search or filters.
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            )}

                            {/* Ticket Rows */}
                            {paginatedTickets.map((ticket) => (
                                <TableRow
                                    key={ticket.id}
                                    hover
                                    onClick={() =>
                                        navigate(`/tickets/${ticket.id.replace("#", "")}`)
                                    }
                                    sx={{
                                        cursor: "pointer",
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

                                    <TableCell>
                                        <Typography sx={{ fontSize: 14 }}>
                                            {ticket.subject}
                                        </Typography>
                                    </TableCell>

                                    <TableCell>{ticket.customer}</TableCell>

                                    <TableCell>{ticket.agent}</TableCell>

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

                                    <TableCell>
                                        <Typography
                                            sx={{
                                                fontSize: 13,
                                                color: "text.secondary",
                                            }}
                                        >
                                            {ticket.createdAt}
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                {/* Pagination Footer */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mt: 2,
                        flexWrap: "wrap",
                        gap: 2,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 13,
                            color: "text.secondary",
                        }}
                    >
                        Showing{" "}
                        {filteredTickets.length === 0
                            ? 0
                            : (page - 1) * rowsPerPage + 1}
                        –
                        {Math.min(page * rowsPerPage, filteredTickets.length)}{" "}
                        of {filteredTickets.length} tickets
                    </Typography>

                    {totalPages > 1 && (
                        <Pagination
                            count={totalPages}
                            page={page}
                            onChange={(_, value) => setPage(value)}
                            color="primary"
                            size="small"
                        />
                    )}
                </Box>
            </Card>
     <Dialog
  open={openCreateDialog}
  onClose={() => setOpenCreateDialog(false)}
  fullWidth
  maxWidth="sm"
>
  <DialogTitle sx={{ fontWeight: 700 }}>
    Create Ticket
  </DialogTitle>

  <Box
    component="form"
    id="create-ticket-form"
    onSubmit={handleSubmit(handleCreateTicket)}
    sx={{
      display: "flex",
      flexDirection: "column",
    }}
  >
    <DialogContent
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        pt: 1,
      }}
    >
      <TextField
        label="Customer Name"
        fullWidth
        {...register("customer", {
          required: "Customer name is required",
        })}
        error={!!errors.customer}
        helperText={errors.customer?.message}
      />

      <TextField
        label="Subject"
        fullWidth
        {...register("subject", {
          required: "Subject is required",
        })}
        error={!!errors.subject}
        helperText={errors.subject?.message}
      />

      <FormControl fullWidth>
        <InputLabel>Priority</InputLabel>

        <Select
          label="Priority"
          defaultValue="medium"
          {...register("priority")}
        >
          <MenuItem value="high">High</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="low">Low</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label="Description"
        multiline
        rows={4}
        fullWidth
        {...register("description", {
          required: "Description is required",
        })}
        error={!!errors.description}
        helperText={errors.description?.message}
      />
    </DialogContent>

    <DialogActions sx={{ px: 3, pb: 2 }}>
      <Button
        onClick={() => {
          setOpenCreateDialog(false);
          reset();
        }}
        sx={{ textTransform: "none" }}
      >
        Cancel
      </Button>

      <Button
        type="submit"
        variant="contained"
        sx={{
          textTransform: "none",
          fontWeight: 600,
        }}
      >
        Create Ticket
      </Button>
    </DialogActions>
  </Box>
</Dialog>
        </Box>
    );
};

export default Tickets;
