import { Box, Container, Typography, Card, CardContent, Chip, Stack } from '@mui/material';
import styles from '../styles/Skills.module.scss';
import { title } from 'process';

const skillCategories = [
  {
    title: 'Data Science',
    skills: ['python', 'pandas', 'numpy', 'scikit-learn', 'matplotlib', 'seaborn', 'statsmodels', 'tensorflow', 'pytorch']
  },
  {
    title: 'Cloud',
    skills: ['AWS EC2', 'Jenkins' , 'Docker', 'Git', 'GitHub Actions', 'CI/CD']
  },
  {
    title: 'Web Development',
    skills: ['React JS', 'Angular JS', 'Node.js', 'Express', 'Next.js', 'Tailwind CSS', 'SASS']
  },
  {
    title: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB']
  },
  {
    title: 'WebScraping & Automation',
    skills: ['BeautifulSoup', 'Selenium', 'Playwright']
  },
  {
    title: 'Project Management & Collaboration',
    skills: ['Agile Scrum', 'Jira', 'Confluence', 'Linear', 'Notion']
  }

];

export default function Skills() {
  return (
    <Box id="skills" className={styles.skills}>
      <Container maxWidth="lg">
        <Typography variant="h3" className={styles.sectionTitle}>
          Skills & Technologies
        </Typography>
        <Box className={styles.grid}>
          {skillCategories.map((category, index) => (
            <Card key={index} className={styles.skillCard}>
              <CardContent>
                <Typography variant="h6" component="h3" gutterBottom>
                  {category.title}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {category.skills.map((skill, idx) => (
                    <Chip key={idx} label={skill} className={styles.skillBadge} />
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
