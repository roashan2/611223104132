import { Card, CardContent, Chip, Stack, Typography } from "@mui/material";

const typeColor = {
  Placement: "success",
  Result: "info",
  Event: "warning",
};

export function NotificationCard({ notification }) {
  const { title, message, type, timestamp, read } = notification;

  return (
    <Card
      variant="outlined"
      sx={{
        borderLeft: read ? "4px solid transparent" : "4px solid",
        borderLeftColor: read ? "transparent" : "primary.main",
        backgroundColor: read ? "background.paper" : "action.hover",
      }}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="subtitle1" fontWeight={600}>
            {title}
          </Typography>
          <Chip label={type} color={typeColor[type] ?? "default"} size="small" />
        </Stack>
        <Typography variant="body2" color="text.secondary">
          {message}
        </Typography>
        <Typography variant="caption" color="text.disabled">
          {new Date(timestamp).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
}