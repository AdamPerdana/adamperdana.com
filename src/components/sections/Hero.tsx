import Image from "next/image";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { profile } from "@/data/profile";

// kartu angka kecil yang nempel di samping foto
function FloatingStat({
  value,
  label,
  sx,
}: {
  value: string;
  label: string;
  sx: object;
}) {
  return (
    <Paper
      variant="outlined"
      sx={{ position: "absolute", px: 2, py: 1.5, ...sx }}
    >
      <Typography
        sx={{
          fontSize: 26,
          fontWeight: 700,
          lineHeight: 1.1,
          color: "primary.main",
        }}
      >
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Paper>
  );
}

export default function Hero() {
  return (
    <Container id="beranda" component="section" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack
        direction={{ xs: "column-reverse", md: "row" }}
        spacing={{ xs: 6, md: 8 }}
        sx={{ alignItems: "center" }}
      >
        {/* kiri: teks */}
        <Stack spacing={2} sx={{ flex: 1, alignItems: "flex-start" }}>
          <Chip
            label="Halo, saya"
            variant="outlined"
            sx={{ borderColor: "divider", color: "text.secondary" }}
          />

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: 44, md: 72 },
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            {profile.firstName}{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              {profile.lastName}
            </Box>
          </Typography>

          <Typography variant="h5" component="p" sx={{ fontWeight: 500 }}>
            {profile.role}
          </Typography>

          <Typography color="text.secondary" sx={{ maxWidth: 500 }}>
            {profile.tagline}
          </Typography>

          <Stack
            direction="row"
            spacing={1.5}
            sx={{ pt: 1, flexWrap: "wrap", rowGap: 1.5 }}
          >
            <Button
              href="#kontak"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
            >
              Hubungi saya
            </Button>
            <Button
              href="#proyek"
              variant="outlined"
              color="inherit"
              size="large"
              sx={{ borderColor: "divider" }}
            >
              Lihat proyek
            </Button>
          </Stack>

          <Stack
            direction="row"
            spacing={2}
            sx={{ pt: 1, alignItems: "center", flexWrap: "wrap" }}
          >
            <Typography variant="body2" color="text.secondary">
              Temukan saya di
            </Typography>
            <Link href={profile.github} color="inherit" variant="body2">
              GitHub
            </Link>
            <Link href={profile.linkedin} color="inherit" variant="body2">
              LinkedIn
            </Link>
            <Link
              href={`mailto:${profile.email}`}
              color="inherit"
              variant="body2"
            >
              Email
            </Link>
          </Stack>
        </Stack>

        {/* kanan: foto + 2 kartu angka */}
        <Box
          sx={{
            position: "relative",
            width: { xs: 300, md: 380 },
            height: { xs: 320, md: 400 },
            flexShrink: 0,
          }}
        >
          {/* lingkaran latar di belakang foto */}
          <Box
            sx={{
              position: "absolute",
              right: 0,
              top: { xs: 20, md: 30 },
              width: { xs: 270, md: 340 },
              height: { xs: 270, md: 340 },
              borderRadius: "50%",
              bgcolor: "background.paper",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              right: { xs: 15, md: 20 },
              top: { xs: 35, md: 50 },
              width: { xs: 240, md: 300 },
              height: { xs: 240, md: 300 },
              borderRadius: "50%",
              overflow: "hidden",
            }}
          >
            <Image
              src="/foto-adam.png"
              alt="Foto Adam Perdana"
              fill
              priority
              sizes="300px"
              style={{ objectFit: "cover" }}
            />
          </Box>

          <FloatingStat
            value="5+"
            label="Tahun di bisnis"
            sx={{ left: 0, top: { xs: 110, md: 150 } }}
          />
          <FloatingStat
            value="2"
            label="Aplikasi live"
            sx={{ right: 0, top: { xs: 230, md: 300 } }}
          />
        </Box>
      </Stack>
    </Container>
  );
}
