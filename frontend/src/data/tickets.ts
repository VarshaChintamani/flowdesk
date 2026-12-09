export interface Ticket {
  id: string;
  subject: string;
  customer: string;
  agent: string;
  priority: string;
  status: string;
  createdAt: string;
}

export const tickets: Ticket[] = [
  {
    id: "#1024",
    subject: "Payment failed",
    customer: "John Smith",
    agent: "Alex Johnson",
    priority: "High",
    status: "Open",
    createdAt: "Sep 15, 2026",
  },
  {
    id: "#1023",
    subject: "Unable to login",
    customer: "Sarah Thomas",
    agent: "Emily Davis",
    priority: "Medium",
    status: "Pending",
    createdAt: "Sep 15, 2026",
  },
  {
    id: "#1022",
    subject: "Refund request",
    customer: "Michael Brown",
    agent: "Alex Johnson",
    priority: "Low",
    status: "Resolved",
    createdAt: "Sep 14, 2026",
  },
  {
    id: "#1021",
    subject: "Account verification",
    customer: "Emma Wilson",
    agent: "David Wilson",
    priority: "Medium",
    status: "Open",
    createdAt: "Sep 14, 2026",
  },
  {
    id: "#1020",
    subject: "Subscription issue",
    customer: "David Miller",
    agent: "Emily Davis",
    priority: "High",
    status: "Pending",
    createdAt: "Sep 13, 2026",
  },
  {
    id: "#1019",
    subject: "Unable to update profile",
    customer: "Olivia Taylor",
    agent: "Alex Johnson",
    priority: "Low",
    status: "Resolved",
    createdAt: "Sep 13, 2026",
  },
  {
    id: "#1018",
    subject: "Invoice not received",
    customer: "James Anderson",
    agent: "David Wilson",
    priority: "Medium",
    status: "Open",
    createdAt: "Sep 12, 2026",
  },
];