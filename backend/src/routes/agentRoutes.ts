import { Router } from "express";

const router = Router();

const agents = [
  {
    id: "A001",
    name: "Alex Johnson",
    email: "alex.johnson@flowdesk.com",
    role: "Support Agent",
    status: "Active",
    assignedTickets: 12,
    openTickets: 5,
    resolvedTickets: 48,
  },
  {
    id: "A002",
    name: "Emily Davis",
    email: "emily.davis@flowdesk.com",
    role: "Support Agent",
    status: "Active",
    assignedTickets: 9,
    openTickets: 3,
    resolvedTickets: 42,
  },
  {
    id: "A003",
    name: "David Wilson",
    email: "david.wilson@flowdesk.com",
    role: "Senior Support Agent",
    status: "Active",
    assignedTickets: 15,
    openTickets: 7,
    resolvedTickets: 39,
  },
  {
    id: "A004",
    name: "Sophia Anderson",
    email: "sophia.anderson@flowdesk.com",
    role: "Support Agent",
    status: "Inactive",
    assignedTickets: 4,
    openTickets: 0,
    resolvedTickets: 31,
  },
];

router.get("/", (_req, res) => {
  res.json(agents);
});

router.get("/:id", (req, res) => {
  const agent = agents.find(
    (item) => item.id === req.params.id
  );

  if (!agent) {
    return res.status(404).json({
      success: false,
      message: "Agent not found",
    });
  }

  res.json(agent);
});

export default router;