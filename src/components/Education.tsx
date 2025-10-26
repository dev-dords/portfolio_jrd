import { Box, Container, Typography, Card, CardContent } from '@mui/material';
import styles from '../styles/Education.module.scss';

const education = [
  {
    degree: 'MS Data Science',
    institution: 'Asian Institute of Management',
    period: 'Jan 2024 - Present'
  },
  {
    degree: 'B.S Computer Science',
    institution: 'University of the Philippines Visayas Tacloban College',
    period: 'Aug 2013 - Jun 2019'
  }
];

export default function Education() {
  return (
    <Box id="education" className={styles.education}>
      <Container maxWidth="lg">
        <Typography variant="h3" className={styles.sectionTitle}>
          Education
        </Typography>
        <Box className={styles.grid}>
          {education.map((edu, index) => (
            <Card key={index} className={styles.educationCard}>
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                  {edu.degree}
                </Typography>
                <Typography variant="body1" className={styles.institution}>
                  {edu.institution}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {edu.period}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
