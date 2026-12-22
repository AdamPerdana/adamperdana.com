import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { skills } from "@/data/skills";

export default function About() {
  return (
    <Container id="tentang" component="section" sx={{ pb: { xs: 6, md: 10 } }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 5, md: 6 }}>
        {/* kiri: cerita */}
        <Stack spacing={2} sx={{ flex: 1 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
            Tentang saya
          </Typography>
          <Typography color="text.secondary">
            Saya tidak berangkat dari jurusan IT. Saya memulai dari bisnis: lima
            tahun menjalankan distribusi sterno, mengurus penjualan, stok,
            sampai pembukuan. Dari situ saya mulai belajar ngoding sendiri lewat
            Dicoding, dan yang awalnya coba-coba ternyata jadi hal yang paling
            saya nikmati.
          </Typography>
          <Typography color="text.secondary">
            Sekarang saya ingin membawa cara berpikir itu ke tim developer:
            membangun aplikasi yang benar-benar dipakai.
          </Typography>
        </Stack>

        {/* kanan: kartu skill */}
        <Stack spacing={2} sx={{ flex: 1 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
            Skill
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
              gap: 1.5,
            }}
          >
            {skills.map((skill) => (
              <Paper key={skill.group} variant="outlined" sx={{ p: 2 }}>
                <Typography
                  variant="body2"
                  sx={{ color: "primary.main", fontWeight: 500, mb: 0.5 }}
                >
                  {skill.group}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {skill.items.join(", ")}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Stack>
      </Stack>
    </Container>
  );
}
