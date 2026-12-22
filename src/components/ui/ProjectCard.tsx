import Image from "next/image";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { projects } from "@/data/projects";

// tipe props diambil langsung dari bentuk data proyek
type Project = (typeof projects)[number];

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Card variant="outlined" sx={{ display: "flex", flexDirection: "column" }}>
      {/* screenshot 16:9 */}
      <Box sx={{ position: "relative", aspectRatio: "16 / 9" }}>
        <Image
          src={project.image}
          alt={`Screenshot ${project.title}`}
          fill
          sizes="(max-width: 900px) 100vw, 600px"
          style={{ objectFit: "cover", objectPosition: "top" }}
        />
      </Box>

      <CardContent sx={{ flex: 1 }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
          <Typography variant="h6" component="h3">
            {project.title}
          </Typography>
          <Chip
            label={project.status}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {project.stack.join(" · ")}
        </Typography>
        <Typography variant="body2">{project.description}</Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        {project.links.map((link) => (
          <Button
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label} ↗
          </Button>
        ))}
      </CardActions>
    </Card>
  );
}
