import { Box, Container, Typography } from '@mui/material';
import styles from '../styles/About.module.scss';

export default function About() {
  return (
    <Box id="about" className={styles.about}>
      <Container maxWidth="lg">
        <Typography variant="h3" className={styles.sectionTitle}>
          About Me
        </Typography>
        <Box className={styles.content}>
          <Typography
            variant="body1"
            paragraph
            sx={{ textAlign: 'justify' }}
          >
            I'm a Software Engineer with a strong background in data science and full-stack development.
            As tech co-lead at Aqwire, I've implemented Sprint Agile Framework and robust branching strategies while mentoring junior developers in DevOps ensuring a streamlined deployment process. My technical stack spans React, Flask, and PostgreSQL, delivering features for our ERP dashboard but
            my most impactful work has been pioneering our company's transformation into a data-driven organization. I deliver strategic insights and develop cutting-edge solutions for critical business challenges. Currently, I'm upskilling in Agentic AI, building actionable tools that connect domain expertise with large language models creating solutions that drive real business value.
            If you would like to know more, feel free to contact me through these <a className={styles.aboutLink} href="#contact">links</a>.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
