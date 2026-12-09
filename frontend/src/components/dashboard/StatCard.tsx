import { Box, Card, Typography } from "@mui/material";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
}

const StatCard = ({ title, value, subtitle }: StatCardProps) => {
  return (
    <Card
      sx={{
        flex: 1,
        minWidth: 200,
        p: 2.5,
      }}
    >
      <Typography
        sx={{
          fontSize: 14,
          color: "text.secondary",
          fontWeight: 500,
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="h4"
        sx={{
          mt: 1,
          fontWeight: 700,
        }}
      >
        {value}
      </Typography>

      <Box sx={{ mt: 1 }}>
        <Typography
          sx={{
            fontSize: 13,
            color: "success.main",
            fontWeight: 500,
          }}
        >
          {subtitle}
        </Typography>
      </Box>
    </Card>
  );
};

export default StatCard;