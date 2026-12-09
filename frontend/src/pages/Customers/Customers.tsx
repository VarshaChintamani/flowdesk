import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  PeopleOutlined,
} from "@mui/icons-material";
import {
  Box,
  Card,
  Chip,
  InputAdornment,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
} from "@mui/material";
import {
  getCustomers,
  type Customer,
} from "../../services/customerService";

const Customers = () => {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const data = await getCustomers();
        setCustomers(data);
      } catch (error) {
        console.error("Failed to load customers:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCustomers();
  }, []);

  const filteredCustomers = useMemo(() => {
    const searchText = search.toLowerCase();

    return customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(searchText) ||
        customer.email.toLowerCase().includes(searchText) ||
        customer.company.toLowerCase().includes(searchText)
    );
  }, [customers, search]);

  return (
    <Box sx={{ p: 3 }}>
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
            sx={{ fontWeight: 700 }}
          >
            Customers
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            Manage your customers and their support activity
          </Typography>
        </Box>
      </Box>

      <Card
        sx={{
          p: 2,
          mb: 2,
          border: "1px solid #E2E8F0",
          boxShadow: "none",
        }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="Search customers..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </Card>

      <Card
        sx={{
          border: "1px solid #E2E8F0",
          boxShadow: "none",
        }}
      >
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 300,
            }}
          >
            <CircularProgress />
          </Box>
        ) : filteredCustomers.length === 0 ? (
          <Box
            sx={{
              minHeight: 300,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
            }}
          >
            <PeopleOutlined
              sx={{
                fontSize: 48,
                color: "text.secondary",
              }}
            />

            <Typography variant="h6">
              No customers found
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              Try changing your search.
            </Typography>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>
                    Customer
                  </TableCell>

                  <TableCell sx={{ fontWeight: 700 }}>
                    Company
                  </TableCell>

                  <TableCell sx={{ fontWeight: 700 }}>
                    Tickets
                  </TableCell>

                  <TableCell sx={{ fontWeight: 700 }}>
                    Open Tickets
                  </TableCell>

                  <TableCell sx={{ fontWeight: 700 }}>
                    Status
                  </TableCell>

                  <TableCell sx={{ fontWeight: 700 }}>
                    Joined
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredCustomers.map((customer) => (
                  <TableRow
                    key={customer.id}
                    hover
                    onClick={() =>
                      navigate(`/customers/${customer.id}`)
                    }
                    sx={{
                      cursor: "pointer",
                      "&:last-child td": {
                        borderBottom: 0,
                      },
                    }}
                  >
                    <TableCell>
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 600,
                          }}
                        >
                          {customer.name}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {customer.email}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      {customer.company}
                    </TableCell>

                    <TableCell>
                      {customer.tickets}
                    </TableCell>

                    <TableCell>
                      {customer.openTickets}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={customer.status}
                        size="small"
                        color={
                          customer.status === "Active"
                            ? "success"
                            : "default"
                        }
                      />
                    </TableCell>

                    <TableCell>
                      {customer.joinedAt}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
    </Box>
  );
};

export default Customers;