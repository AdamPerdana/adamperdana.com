import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { profile } from "@/data/profile";

// label kecil + isinya, dipakai buat email dan lokasi
function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Typography variant="body2" sx={{ color: "primary.main" }}>
        {label}
      </Typography>
      <Typography variant="body2">{value}</Typography>
    </Box>
  );
}

export default function ContactBand() {
  return (
    <Container id="kontak" component="section" sx={{ pb: { xs: 6, md: 10 } }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
          }}
        >
          <Box sx={{ flex: 2 }}>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
              Mari kerja sama
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Terbuka untuk posisi full-stack atau backend developer.
            </Typography>
          </Box>
          <InfoItem label="Email" value={profile.email} />
          <InfoItem label="Lokasi" value={profile.location} />
          <Button
            href={`mailto:${profile.email}`}
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{ flexShrink: 0 }}
          >
            Hubungi saya
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
