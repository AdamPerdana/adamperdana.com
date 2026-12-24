import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { certificates } from "@/data/certificates";

type Certificate = (typeof certificates)[number];

export default function CertificateCard({
  certificate,
}: {
  certificate: Certificate;
}) {
  return (
    <Card variant="outlined" sx={{ display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flex: 1 }}>
        <Chip
          label={`${certificate.issuer} · ${certificate.date}`}
          size="small"
          color="primary"
          variant="outlined"
          sx={{ mb: 1.5 }}
        />
        <Typography component="h3" sx={{ fontWeight: 500 }}>
          {certificate.title}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        {/* kalau link belum ada, tombolnya dimatiin dulu */}
        {certificate.url ? (
          <Button
            href={certificate.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Lihat sertifikat ↗
          </Button>
        ) : (
          <Button disabled>Sertifikat segera terbit</Button>
        )}
      </CardActions>
    </Card>
  );
}
