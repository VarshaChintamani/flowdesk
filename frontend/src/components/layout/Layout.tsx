import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Sidebar />

      <Topbar />

      <Box
        component="main"
        sx={{
          marginLeft: "240px",
          paddingTop: "72px",
          minHeight: "100vh",
          backgroundColor: "#F8FAFC",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;