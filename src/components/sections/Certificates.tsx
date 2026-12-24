import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CertificateCard from "@/components/ui/CertificateCard";
import { certificates } from "@/data/certificates";

export default function Certificates() {
  return (
    <Container
      id="sertifikat"
      component="section"
      sx={{ pb: { xs: 6, md: 10 } }}
    >
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 3 }}>
        Sertifikat
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2,
        }}
      >
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.title} certificate={certificate} />
        ))}
      </Box>
    </Container>
  );
}
