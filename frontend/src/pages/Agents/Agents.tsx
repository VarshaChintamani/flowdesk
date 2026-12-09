import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Chip,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { PersonOutlined } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { getAgents } from "../../services/agentService";
import type { Agent } from "../../services/agentService";

const Agents = () => {
  const navigate = useNavigate();

  const [agents, setAgents] = useState<Agent[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAgents = async () => {
      try {
        const data = await getAgents();
        setAgents(data);
      } catch (error) {
        console.error("Failed to load agents:", error);
      } finally {
        setLoading(false);
      }
    };

    loadAgents();
  }, []);

  const filteredAgents = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return agents.filter((agent) => {
      return (
        agent.name.toLowerCase().includes(searchText) ||
        agent.email.toLowerCase().includes(searchText) ||
        agent.role.toLowerCase().includes(searchText)
      );
    });
  }, [agents, search]);

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, mb: 0.5 }}
          >
            Agents
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Manage your support team
          </Typography>
        </Box>
      </Box>

      {/* Search */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 2,
          border: "1px solid #E2E8F0",
          borderRadius: 2,
        }}
      >
        <TextField
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
          }}
          placeholder="Search agents..."
          size="small"
          fullWidth
        />
      </Paper>

      {/* Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: 2,
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>
                Agent
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Role
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Assigned
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Open
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Resolved
              </TableCell>

              <TableCell sx={{ fontWeight: 700 }}>
                Status
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      py: 6,
                    }}
                  >
                    <CircularProgress size={28} />
                  </Box>
                </TableCell>
              </TableRow>
            ) : filteredAgents.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6}>
                  <Box sx={{ py: 6, textAlign: "center" }}>
                    <Typography
                      variant="body1"
                      sx={{ fontWeight: 600 }}
                    >
                      No agents found
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      Try changing your search
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              filteredAgents.map((agent) => (
                <TableRow
                  key={agent.id}
                  hover
                  onClick={() =>
                    navigate(`/agents/${agent.id}`)
                  }
                  sx={{
                    cursor: "pointer",
                  }}
                >
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "#EEF2FF",
                        }}
                      >
                        <PersonOutlined fontSize="small" />
                      </Box>

                      <Box>
                        <Typography
                          variant="body2"
                          sx={{ fontWeight: 600 }}
                        >
                          {agent.name}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          {agent.email}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell>
                    {agent.role}
                  </TableCell>

                  <TableCell>
                    {agent.assignedTickets}
                  </TableCell>

                  <TableCell>
                    {agent.openTickets}
                  </TableCell>

                  <TableCell>
                    {agent.resolvedTickets}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={agent.status}
                      size="small"
                      color={
                        agent.status === "Active"
                          ? "success"
                          : "default"
                      }
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Agents;