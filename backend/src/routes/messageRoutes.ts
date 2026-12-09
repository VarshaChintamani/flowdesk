import { Router } from "express";

const router = Router();

interface Message {
  id: string;
  ticketId: string;
  sender: string;
  senderType: "customer" | "agent";
  message: string;
  createdAt: string;
}

const messages: Message[] = [
  {
    id: "M001",
    ticketId: "#1024",
    sender: "John Smith",
    senderType: "customer",
    message:
      "My payment failed while I was trying to complete the purchase.",
    createdAt: "Sep 15, 2026 10:30 AM",
  },
  {
    id: "M002",
    ticketId: "#1024",
    sender: "Alex Johnson",
    senderType: "agent",
    message:
      "Hi John, I'm checking the payment issue for you.",
    createdAt: "Sep 15, 2026 10:42 AM",
  },
  {
    id: "M003",
    ticketId: "#1023",
    sender: "Sarah Thomas",
    senderType: "customer",
    message:
      "I am unable to log in to my account.",
    createdAt: "Sep 15, 2026 11:15 AM",
  },
];

router.get("/:ticketId/messages", (req, res) => {
  const ticketId = `#${req.params.ticketId}`;

  const ticketMessages = messages.filter(
    (message) => message.ticketId === ticketId
  );

  res.json(ticketMessages);
});

router.post("/:ticketId/messages", (req, res) => {
  const ticketId = `#${req.params.ticketId}`;

  const { sender, senderType, message } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({
      success: false,
      message: "Message is required",
    });
  }

  const newMessage: Message = {
    id: `M${String(messages.length + 1).padStart(3, "0")}`,
    ticketId,
    sender: sender || "Alex Johnson",
    senderType: senderType || "agent",
    message: message.trim(),
    createdAt: new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  messages.push(newMessage);

  res.status(201).json(newMessage);
});

export default router;