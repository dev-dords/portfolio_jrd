import { Box, Container, Typography, Card, CardContent, Chip, Stack } from '@mui/material';
import styles from '../styles/Projects.module.scss';

const projects = [
  {
    title: 'Fake News Image Detector',
    description: 'Image processing model using error level analysis (ELA) with pretrained models ResNet50, VGG16, and XCeption. Won best presentation.',
    tags: ['CNN', 'Transfer Learning', 'Web App', 'React', 'Flask', 'ResNet50', 'VGG16', 'XCeption']
  },
  {
    title: 'Edge Adaptive LSBMR with Dynamic Programming',
    description: 'Improved steganographic algorithm using optimal edge adaptive LSBMR and dynamic programming for efficient data hiding in digital media.',
    tags: ['MATLAB', 'Steganography', 'Dynamic Programming']
  },
  {
    title: 'Aqwire Volume Forecasting',
    description: 'Timeseries forecasting of Aqwire transactions using SARIMA and Prophet models to predict future transaction volumes.',
    tags: ['Time Series', 'SARIMA', 'Prophet', 'Forecasting']
  },
  {
    title: 'Market Mastery Suite',
    description: 'An object-oriented program to analyze stock market portfolios and visualize projected returns.',
    tags: ['Python', 'OOP', 'Data Visualization']
  },
  {
    title: 'Draft Sequence Recommender',
    description: "Captain's mode draft context-aware recommender system adapting to pro-player meta. Uses association rules and cosine similarity for predictions.",
    tags: ['Machine Learning', 'Association Rules', 'Recommender System']
  },

  {
    title: 'Better Late than Never',
    description: 'Default risk prediction on Home Credit application users. Applied multiple ML algorithms and balanced dataset through various sampling techniques.',
    tags: ['Classification', 'XGBoost', 'SMOTE']
  }
];

export default function Projects() {
  return (
    <Box id="projects" className={styles.projects}>
      <Container maxWidth="lg">
        <Typography variant="h3" className={styles.sectionTitle}>
          Featured Projects
        </Typography>
        <Box className={styles.grid}>
          {projects.map((project, index) => (
            <Card key={index} className={styles.projectCard}>
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                  {project.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {project.description}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {project.tags.map((tag, idx) => (
                    <Chip key={idx} label={tag} size="small" className={styles.tag} />
                  ))}
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
