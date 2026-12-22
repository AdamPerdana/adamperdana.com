import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

// halaman sementara, buat ngetes tema arang
export default function Home() {
  return (
    <Container sx={{ py: 10 }}>
      <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
        <Typography variant="h2" sx={{ fontWeight: 700 }}>
          Adam{" "}
          <Typography component="span" variant="inherit" color="primary">
            Perdana
          </Typography>
        </Typography>
        <Typography color="text.secondary">
          Tes tema arang: latar gelap, aksen krem.
        </Typography>
        <Button variant="contained" size="large">
          Hubungi saya
        </Button>
      </Stack>
    </Container>
  );
}
