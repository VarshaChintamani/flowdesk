import { useEffect, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    Divider,
    Paper,
    TextField,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Typography,
} from "@mui/material";
import {
    ArrowBack,
    Send,
} from "@mui/icons-material";
import {
    useNavigate,
    useParams,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { assignTicket } from "../../services/ticketService";
import { updateTicket } from "../../store/ticketSlice";
import type { RootState } from "../../store/store";
import {
    getMessages,
    sendMessage,
} from "../../services/messageService";
import type { Message } from "../../services/messageService";

const TicketDetails = () => {
    const { ticketId } = useParams();
    const navigate = useNavigate();

    const [messages, setMessages] = useState<Message[]>([]);
    const [reply, setReply] = useState("");
    const [loadingMessages, setLoadingMessages] =
        useState(true);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
const [assigning, setAssigning] = useState(false);

    const ticketList = useSelector(
        (state: RootState) => state.tickets.tickets
    );

    const ticket = ticketList.find(
        (item) => item.id.replace("#", "") === ticketId
    );

    useEffect(() => {
        const loadMessages = async () => {
            if (!ticketId) return;

            try {
                setLoadingMessages(true);
                setError("");

                const data = await getMessages(ticketId);

                setMessages(data);
            } catch (error) {
                console.error(
                    "Failed to load messages:",
                    error
                );

                setError(
                    "Unable to load the conversation."
                );
            } finally {
                setLoadingMessages(false);
            }
        };

        loadMessages();
    }, [ticketId]);

    if (!ticket) {
        return (
            <Box sx={{ p: 3 }}>
                <Typography variant="h6">
                    Ticket not found
                </Typography>

                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate("/tickets")}
                    sx={{
                        mt: 2,
                        textTransform: "none",
                    }}
                >
                    Back to Tickets
                </Button>
            </Box>
        );
    }

    const handleSendReply = async () => {
        if (!reply.trim() || !ticketId) {
            return;
        }

        try {
            setSending(true);
            setError("");

            const newMessage = await sendMessage(
                ticketId,
                reply
            );

            setMessages((currentMessages) => [
                ...currentMessages,
                newMessage,
            ]);

            setReply("");
        } catch (error) {
            console.error(
                "Failed to send message:",
                error
            );

            setError(
                "Unable to send your reply. Please try again."
            );
        } finally {
            setSending(false);
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            {/* Back button */}
            <Button
                startIcon={<ArrowBack />}
                onClick={() => navigate("/tickets")}
                sx={{
                    mb: 2,
                    textTransform: "none",
                }}
            >
                Back to Tickets
            </Button>

            {/* Ticket Header */}
            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    border: "1px solid #E2E8F0",
                    borderRadius: 2,
                    mb: 3,
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 2,
                    }}
                >
                    <Box>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {ticket.id}
                        </Typography>

                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 700,
                                mt: 0.5,
                            }}
                        >
                            {ticket.subject}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 1 }}
                        >
                            Customer: {ticket.customer}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Assigned to: {ticket.agent}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            gap: 1,
                            flexWrap: "wrap",
                            justifyContent: "flex-end",
                        }}
                    >
                        <Chip
                            label={ticket.priority}
                            size="small"
                        />

                        <Chip
                            label={ticket.status}
                            size="small"
                            color={
                                ticket.status === "Resolved"
                                    ? "success"
                                    : "default"
                            }
                        />
                    </Box>
                </Box>
            </Paper>

            {/* Conversation */}
            <Paper
                elevation={0}
                sx={{
                    border: "1px solid #E2E8F0",
                    borderRadius: 2,
                    overflow: "hidden",
                }}
            >
                <Box sx={{ p: 3 }}>
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 700 }}
                    >
                        Conversation
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Messages between the customer and support agent
                    </Typography>
                </Box>

                <Divider />

                {error && (
                    <Alert
                        severity="error"
                        sx={{ m: 2 }}
                    >
                        {error}
                    </Alert>
                )}

                {/* Messages */}
                <Box
                    sx={{
                        p: 3,
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        minHeight: 300,
                        maxHeight: 500,
                        overflowY: "auto",
                    }}
                >
                    {loadingMessages ? (
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                py: 6,
                            }}
                        >
                            <CircularProgress size={28} />
                        </Box>
                    ) : messages.length === 0 ? (
                        <Box
                            sx={{
                                textAlign: "center",
                                py: 6,
                            }}
                        >
                            <Typography
                                variant="body1"
                                sx={{ fontWeight: 600 }}
                            >
                                No messages yet
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 0.5 }}
                            >
                                Start the conversation by sending a reply.
                            </Typography>
                        </Box>
                    ) : (
                        messages.map((message) => {
                            const isAgent =
                                message.senderType === "agent";

                            return (
                                <Box
                                    key={message.id}
                                    sx={{
                                        display: "flex",
                                        justifyContent: isAgent
                                            ? "flex-end"
                                            : "flex-start",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            maxWidth: {
                                                xs: "90%",
                                                sm: "70%",
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent:
                                                    isAgent
                                                        ? "flex-end"
                                                        : "flex-start",
                                                mb: 0.5,
                                            }}
                                        >
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                {message.sender}
                                            </Typography>
                                        </Box>

                                        <Box
                                            sx={{
                                                p: 2,
                                                borderRadius: 2,
                                                backgroundColor: isAgent
                                                    ? "#EEF2FF"
                                                    : "#F1F5F9",
                                            }}
                                        >
                                            <Typography variant="body2">
                                                {message.message}
                                            </Typography>
                                        </Box>

                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            sx={{
                                                display: "block",
                                                mt: 0.5,
                                                textAlign: isAgent
                                                    ? "right"
                                                    : "left",
                                            }}
                                        >
                                            {message.createdAt}
                                        </Typography>
                                    </Box>
                                </Box>
                            );
                        })
                    )}
                </Box>

                <Divider />

                {/* Reply */}
                <Box sx={{ p: 3 }}>
                    <Typography
                        variant="subtitle2"
                        sx={{ mb: 1 }}
                    >
                        Reply
                    </Typography>

                    <TextField
                        value={reply}
                        onChange={(event) =>
                            setReply(event.target.value)
                        }
                        placeholder="Write a reply..."
                        multiline
                        rows={4}
                        fullWidth
                        disabled={sending}
                    />

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            mt: 2,
                        }}
                    >
                        <Button
                            variant="contained"
                            startIcon={
                                sending ? (
                                    <CircularProgress
                                        size={18}
                                        color="inherit"
                                    />
                                ) : (
                                    <Send />
                                )
                            }
                            onClick={handleSendReply}
                            disabled={
                                sending || !reply.trim()
                            }
                            sx={{
                                textTransform: "none",
                                fontWeight: 600,
                            }}
                        >
                            {sending
                                ? "Sending..."
                                : "Send Reply"}
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
};

export default TicketDetails;