import { Box, Container, Typography, Button, Stack } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import styles from '../styles/Contact.module.scss';

export default function Contact() {
  return (
    <Box id="contact" className={styles.contact}>
      <Container maxWidth="lg">
        <Typography variant="h3" className={styles.sectionTitle}>
          Get In Touch
        </Typography>
        <Box className={styles.content}>
          <Typography variant="body1" paragraph>
            I'm always open to discussing new projects, opportunities, or collaborations.
          </Typography>
          <Stack direction="row" spacing={2} className={styles.buttons}>
            <Button
              variant="contained"
              startIcon={<EmailIcon />}
              href="mailto:doradojoshuarenzo@gmail.com"
            >
              Email
            </Button>
            <Button
              variant="outlined"
              startIcon={<LinkedInIcon />}
              href="https://www.linkedin.com/in/joshua-renzo-dorado-68424815a/"
              target="_blank"
            >
              LinkedIn
            </Button>
            <Button
              variant="outlined"
              startIcon={<GitHubIcon />}
              href="https://github.com/dev-dords"
              target="_blank"
            >
              GitHub
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
