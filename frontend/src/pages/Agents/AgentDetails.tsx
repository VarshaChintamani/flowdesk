import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Typography,
} from "@mui/material";
import {
  ArrowBack,
  EmailOutlined,
  PersonOutlined,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import { getAgent } from "../../services/agentService";
import type { Agent } from "../../services/agentService";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

const AgentDetails = () => {
  const { agentId } = useParams();
  const navigate = useNavigate();

  const [agent, setAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(true);

  const ticketList = useSelector(
    (state: RootState) => state.tickets.tickets
  );

  useEffect(() => {
    const loadAgent = async () => {
      if (!agentId) {
        setLoading(false);
        return;
      }

      try {
        const data = await getAgent(agentId);
        setAgent(data);
      } catch (error) {
        console.error("Failed to load agent:", error);
      } finally {
        setLoading(false);
      }
    };

    loadAgent();
  }, [agentId]);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          py: 10,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!agent) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">
          Agent not found
        </Typography>

        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/agents")}
          sx={{
            mt: 2,
            textTransform: "none",
          }}
        >
          Back to Agents
        </Button>
      </Box>
    );
  }

  const assignedTickets = ticketList.filter(
    (ticket) => ticket.agent === agent.name
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Back */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate("/agents")}
        sx={{
          mb: 2,
          textTransform: "none",
        }}
      >
        Back to Agents
      </Button>

      {/* Agent Profile */}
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
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#EEF2FF",
            }}
          >
            <PersonOutlined sx={{ fontSize: 34 }} />
          </Box>

          <Box>
            <Typography
              variant="h5"
              sx={{ fontWeight: 700 }}
            >
              {agent.name}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {agent.role}
            </Typography>

            <Chip
              label={agent.status}
              size="small"
              color={
                agent.status === "Active"
                  ? "success"
                  : "default"
              }
              sx={{ mt: 1 }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mt: 3,
          }}
        >
          <EmailOutlined
            fontSize="small"
            color="action"
          />

          <Typography variant="body2">
            {agent.email}
          </Typography>
        </Box>
      </Paper>

      {/* Stats */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: "1px solid #E2E8F0",
            borderRadius: 2,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Assigned Tickets
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mt: 1,
            }}
          >
            {agent.assignedTickets}
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: "1px solid #E2E8F0",
            borderRadius: 2,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Open Tickets
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mt: 1,
            }}
          >
            {agent.openTickets}
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: "1px solid #E2E8F0",
            borderRadius: 2,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Resolved Tickets
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mt: 1,
            }}
          >
            {agent.resolvedTickets}
          </Typography>
        </Paper>
      </Box>

      {/* Assigned Tickets */}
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
            Assigned Tickets
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Tickets currently assigned to this agent
          </Typography>
        </Box>

        {assignedTickets.length === 0 ? (
          <Box
            sx={{
              px: 3,
              pb: 3,
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
            >
              No tickets assigned to this agent.
            </Typography>
          </Box>
        ) : (
          assignedTickets.map((ticket) => (
            <Box
              key={ticket.id}
              onClick={() =>
                navigate(
                  `/tickets/${ticket.id.replace("#", "")}`
                )
              }
              sx={{
                px: 3,
                py: 2,
                borderTop: "1px solid #E2E8F0",
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: "#F8FAFC",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600 }}
                  >
                    {ticket.subject}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    {ticket.id} • {ticket.customer}
                  </Typography>
                </Box>

                <Chip
                  label={ticket.status}
                  size="small"
                />
              </Box>
            </Box>
          ))
        )}
      </Paper>
    </Box>
  );
};

export default AgentDetails;