import {
    DashboardOutlined,
    ConfirmationNumberOutlined,
    PeopleOutlined,
    GroupsOutlined,
    SettingsOutlined,
} from "@mui/icons-material";
import {
    Box,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
const menuItems = [
  {
    label: "Dashboard",
    icon: <DashboardOutlined />,
    path: "/dashboard",
  },
  {
    label: "Tickets",
    icon: <ConfirmationNumberOutlined />,
    path: "/tickets",
  },
  {
    label: "Customers",
    icon: <PeopleOutlined />,
    path: "/customers",
  },
  {
    label: "Agents",
    icon: <GroupsOutlined />,
    path: "/agents",
  },
];

const Sidebar = () => {
    const navigate = useNavigate();
    return (
        <Box
            sx={{
                width: 240,
                height: "100vh",
                position: "fixed",
                left: 0,
                top: 0,
                backgroundColor: "#FFFFFF",
                borderRight: "1px solid #E2E8F0",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Logo */}
            <Box
                sx={{
                    height: 72,
                    display: "flex",
                    alignItems: "center",
                    px: 3,
                    borderBottom: "1px solid #E2E8F0",
                }}
            >
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        color: "#4F46E5",
                    }}
                >
                    FlowDesk
                </Typography>
            </Box>

            {/* Navigation */}
            <List sx={{ px: 1.5, pt: 2 }}>
                {menuItems.map((item) => (
                    <ListItemButton
                        key={item.label}
                        onClick={() => navigate(item.path)}
                        sx={{
                            borderRadius: 2,
                            mb: 0.5,
                            py: 1.2,
                            "&:hover": {
                                backgroundColor: "#EEF2FF",
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 40,
                                color: "#64748B",
                            }}
                        >
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText
                            primary={
                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        fontWeight: 500,
                                    }}
                                >
                                    {item.label}
                                </Typography>
                            }
                        />
                    </ListItemButton>
                ))}
            </List>

            {/* Bottom Settings */}
            <Box sx={{ mt: "auto", px: 1.5, pb: 2 }}>
                <ListItemButton
                    sx={{
                        borderRadius: 2,
                        py: 1.2,
                        "&:hover": {
                            backgroundColor: "#EEF2FF",
                        },
                    }}
                >
                    <ListItemIcon
                        sx={{
                            minWidth: 40,
                            color: "#64748B",
                        }}
                    >
                        <SettingsOutlined />
                    </ListItemIcon>

                    <ListItemText
                        primary={
                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 500,
                                }}
                            >
                                Settings
                            </Typography>
                        }
                    />
                </ListItemButton>
            </Box>
        </Box>
    );
};

export default Sidebar;