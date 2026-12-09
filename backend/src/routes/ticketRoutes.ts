import { Router } from "express";

const router = Router();

interface Ticket {
  id: string;
  subject: string;
  customer: string;
  agent: string;
  priority: string;
  status: string;
  createdAt: string;
  description?: string;
}

const tickets: Ticket[] = [
  {
    id: "#1024",
    subject: "Payment failed",
    customer: "John Smith",
    agent: "Alex Johnson",
    priority: "High",
    status: "Open",
    createdAt: "Sep 15, 2026",
    description:
      "Customer is unable to complete the payment.",
  },
  {
    id: "#1023",
    subject: "Unable to login",
    customer: "Sarah Thomas",
    agent: "Emily Davis",
    priority: "Medium",
    status: "Pending",
    createdAt: "Sep 15, 2026",
    description:
      "Customer cannot access their account.",
  },
  {
    id: "#1022",
    subject: "Refund request",
    customer: "Michael Brown",
    agent: "Alex Johnson",
    priority: "Low",
    status: "Resolved",
    createdAt: "Sep 14, 2026",
    description:
      "Customer requested a refund for their recent purchase.",
  },
];

router.get("/", (_req, res) => {
  res.json(tickets);
});

router.post("/", (req, res) => {
  const {
    subject,
    customer,
    priority,
    description,
  } = req.body;

  if (!subject || !customer || !description) {
    return res.status(400).json({
      success: false,
      message:
        "Subject, customer and description are required",
    });
  }

  const newTicket: Ticket = {
    id: `#${1000 + tickets.length + 1}`,
    subject,
    customer,
    agent: "Unassigned",
    priority:
      priority.charAt(0).toUpperCase() +
      priority.slice(1),
    status: "Open",
    createdAt: new Date().toLocaleDateString(
      "en-US",
      {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }
    ),
    description,
  };

  tickets.unshift(newTicket);

  res.status(201).json(newTicket);
});

/*
  Assign an agent to a ticket
*/
router.patch("/:id/agent", (req, res) => {
  const ticketId = `#${req.params.id}`;

  const { agent } = req.body;

  if (!agent) {
    return res.status(400).json({
      success: false,
      message: "Agent is required",
    });
  }

  const ticket = tickets.find(
    (item) => item.id === ticketId
  );

  if (!ticket) {
    return res.status(404).json({
      success: false,
      message: "Ticket not found",
    });
  }

  ticket.agent = agent;

  res.json(ticket);
});

export default router;