import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Tickets from "./pages/Tickets/Tickets";
import TicketDetails from "./pages/Tickets/TicketDetails";
import Customers from "./pages/Customers/Customers";
import Agents from "./pages/Agents/Agents";
import CustomerDetails from "./pages/Customers/CustomerDetails";
import AgentDetails from "./pages/Agents/AgentDetails";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/tickets" element={<Tickets />} />
          <Route
            path="/tickets/:ticketId"
            element={<TicketDetails />}
          />
<Route
  path="/customers"
  element={<Customers />}
/>

<Route
  path="/customers/:customerId"
  element={<CustomerDetails />}
/>
          <Route path="/agents" element={<Agents />} />
          <Route path="/agents/:agentId" element={<AgentDetails />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;