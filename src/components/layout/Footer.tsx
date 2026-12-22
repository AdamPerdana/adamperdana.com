import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import { profile, navLinks } from "@/data/profile";

export default function Footer() {
  // tahun dihitung waktu build
  const year = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{ borderTop: 1, borderColor: "divider", py: 4 }}
    >
      <Container>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary">
              © {year} {profile.firstName} {profile.lastName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Web ini dan semua proyek di dalamnya berjalan di server saya
              sendiri.
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={3}
            sx={{ flexWrap: "wrap", rowGap: 1 }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                underline="hover"
                color="text.secondary"
                variant="body2"
              >
                {link.label}
              </Link>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
