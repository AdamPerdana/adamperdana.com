import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// halaman sementara, buat ngetes tema dan navbar
export default function Home() {
  return (
    <>
      <Navbar />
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
      <Footer />
    </>
  );
}
