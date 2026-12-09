import { Router } from "express";

const router = Router();

const customers = [
  {
    id: "C001",
    name: "John Smith",
    email: "john.smith@example.com",
    company: "Acme Corporation",
    status: "Active",
    tickets: 5,
    openTickets: 2,
    joinedAt: "Jan 12, 2026",
  },
  {
    id: "C002",
    name: "Sarah Thomas",
    email: "sarah.thomas@example.com",
    company: "TechNova",
    status: "Active",
    tickets: 3,
    openTickets: 1,
    joinedAt: "Feb 18, 2026",
  },
  {
    id: "C003",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    company: "FinServe",
    status: "Active",
    tickets: 8,
    openTickets: 2,
    joinedAt: "Mar 05, 2026",
  },
  {
    id: "C004",
    name: "Emma Wilson",
    email: "emma.wilson@example.com",
    company: "Bright Solutions",
    status: "Inactive",
    tickets: 2,
    openTickets: 0,
    joinedAt: "Apr 22, 2026",
  },
  {
    id: "C005",
    name: "David Miller",
    email: "david.miller@example.com",
    company: "CloudWorks",
    status: "Active",
    tickets: 6,
    openTickets: 3,
    joinedAt: "May 14, 2026",
  },
  {
    id: "C006",
    name: "Olivia Taylor",
    email: "olivia.taylor@example.com",
    company: "Vertex Labs",
    status: "Active",
    tickets: 4,
    openTickets: 1,
    joinedAt: "Jun 02, 2026",
  },
];

router.get("/", (_req, res) => {
  res.json(customers);
});

router.get("/:id", (req, res) => {
  const customer = customers.find(
    (item) => item.id === req.params.id
  );

  if (!customer) {
    return res.status(404).json({
      success: false,
      message: "Customer not found",
    });
  }

  res.json(customer);
});

export default router;