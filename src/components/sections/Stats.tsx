import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import WebAssetIcon from "@mui/icons-material/WebAsset";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import { stats } from "@/data/stats";

const icons = {
  aplikasi: WebAssetIcon,
  test: TaskAltIcon,
  sertifikat: WorkspacePremiumOutlinedIcon,
  server: DnsOutlinedIcon,
};

export default function Stats() {
  return (
    <Container component="section" sx={{ pb: { xs: 6, md: 10 } }}>
      <Paper
        variant="outlined"
        sx={{
          p: 3,
          display: "grid",
          gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          gap: 3,
        }}
      >
        {stats.map((item) => {
          const Icon = icons[item.icon];
          return (
            <Stack
              key={item.label}
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "center" }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  flexShrink: 0,
                  borderRadius: 3,
                  bgcolor: "action.hover",
                  color: "primary.main",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Icon />
              </Box>
              <Box>
                <Typography
                  sx={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2 }}
                >
                  {item.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.label}
                </Typography>
              </Box>
            </Stack>
          );
        })}
      </Paper>
    </Container>
  );
}
