import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowBack,
  EmailOutlined,
  BusinessOutlined,
  ConfirmationNumberOutlined,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Typography,
  CircularProgress,
} from "@mui/material";
import {
  getCustomer,
  type Customer,
} from "../../services/customerService";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

const CustomerDetails = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] =
    useState<Customer | null>(null);

  const [loading, setLoading] = useState(true);

  const tickets = useSelector(
    (state: RootState) => state.tickets.tickets
  );

  useEffect(() => {
    const loadCustomer = async () => {
      if (!customerId) return;

      try {
        const data = await getCustomer(customerId);
        setCustomer(data);
      } catch (error) {
        console.error(
          "Failed to load customer:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadCustomer();
  }, [customerId]);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: 400,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!customer) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h5">
          Customer not found
        </Typography>

        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/customers")}
          sx={{
            mt: 2,
            textTransform: "none",
          }}
        >
          Back to Customers
        </Button>
      </Box>
    );
  }

  const customerTickets = tickets.filter(
    (ticket) => ticket.customer === customer.name
  );

  return (
    <Box sx={{ p: 3 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate("/customers")}
        sx={{
          mb: 2,
          textTransform: "none",
        }}
      >
        Back to Customers
      </Button>

      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          mb: 3,
        }}
      >
        Customer Details
      </Typography>

      <Card
        sx={{
          p: 3,
          mb: 3,
          border: "1px solid #E2E8F0",
          boxShadow: "none",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700 }}
            >
              {customer.name}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mt: 1,
              }}
            >
              <EmailOutlined
                fontSize="small"
                color="action"
              />

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {customer.email}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mt: 1,
              }}
            >
              <BusinessOutlined
                fontSize="small"
                color="action"
              />

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {customer.company}
              </Typography>
            </Box>
          </Box>

          <Chip
            label={customer.status}
            color={
              customer.status === "Active"
                ? "success"
                : "default"
          }
          size="small"
        />
      </Box>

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
        <Card
          sx={{
            p: 2.5,
            border: "1px solid #E2E8F0",
            boxShadow: "none",
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Total Tickets
          </Typography>

          <Typography
            variant="h4"
            sx={{
              mt: 1,
              fontWeight: 700,
            }}
          >
            {customer.tickets}
          </Typography>
        </Card>

        <Card
          sx={{
            p: 2.5,
            border: "1px solid #E2E8F0",
            boxShadow: "none",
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
              mt: 1,
              fontWeight: 700,
            }}
          >
            {customer.openTickets}
          </Typography>
        </Card>

        <Card
          sx={{
            p: 2.5,
            border: "1px solid #E2E8F0",
            boxShadow: "none",
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Customer Since
          </Typography>

          <Typography
            variant="h6"
            sx={{
              mt: 1.5,
              fontWeight: 700,
            }}
          >
            {customer.joinedAt}
          </Typography>
        </Card>
      </Box>
 
       <Card
        sx={{
          border: "1px solid #E2E8F0",
          boxShadow: "none",
        }}
      >
        <Box sx={{ p: 3 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <ConfirmationNumberOutlined />

            <Typography
              variant="h6"
              sx={{ fontWeight: 700 }}
            >
              Recent Tickets
            </Typography>
          </Box>
        </Box>

        <Divider />

        {customerTickets.length === 0 ? (
          <Box sx={{ p: 3 }}>
            <Typography
              color="text.secondary"
            >
              No tickets found for this customer.
            </Typography>
          </Box>
        ) : (
          customerTickets.map((ticket) => (
            <Box
              key={ticket.id}
              onClick={() =>
                navigate(
                  `/tickets/${ticket.id.replace("#", "")}`
                )
              }
              sx={{
                p: 2.5,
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
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography
                    sx={{ fontWeight: 600 }}
                  >
                    {ticket.id} — {ticket.subject}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    {ticket.createdAt}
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
      </Card>
      </Card>
    </Box>
  );
};

export default CustomerDetails;