import {
  AccountCircleOutlined,
  NotificationsNoneOutlined,
} from "@mui/icons-material";
import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";

const Topbar = () => {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        left: 240,
        width: "calc(100% - 240px)",
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #E2E8F0",
        color: "#0F172A",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "72px !important",
          display: "flex",
          justifyContent: "flex-end",
          gap: 1,
        }}
      >
        <IconButton>
          <NotificationsNoneOutlined />
        </IconButton>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            ml: 1,
          }}
        >
          <AccountCircleOutlined />

          <Box>
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              Varsha
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                color: "#64748B",
              }}
            >
              Administrator
            </Typography>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;