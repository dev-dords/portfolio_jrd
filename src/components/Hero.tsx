import { Box, Container, Typography, Button, Stack } from '@mui/material';
import styles from '../styles/Hero.module.scss';

export default function Hero() {
  return (
    <Box id="home" className={styles.hero}>
      <Container maxWidth="lg">
        <Box className={styles.heroContent}>
          <Box className={styles.textContent}>
            <Typography variant="h1" className={styles.title}>
              Joshua Renzo Dorado
            </Typography>
            <Typography variant="h2" className={styles.subtitle}>
              Tech Co-Lead | Full Stack Dev | <span style={{ whiteSpace: 'nowrap' }}>Data Scientist</span>
            </Typography>
            <Typography variant="body1" className={styles.description}>
              Vibe <span style={{ textDecoration: 'line-through' }}>coding</span> check.
            </Typography>
            <Stack direction="row" spacing={2} className={styles.buttons}>
              <Button variant="contained" size="large" href="#contact">
                Contact
              </Button>
              <Button variant="outlined" size="large" href="#experience">
                Experience
              </Button>
            </Stack>
          </Box>
          <Box className={styles.imageContainer}>
            <div className={styles.imageWrapper}>
              <div className={styles.profileImage} />
            </div>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
