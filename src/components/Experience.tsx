import { Box, Container, Typography, Card, CardContent, Chip } from '@mui/material';
import styles from '../styles/Experience.module.scss';
import DoubleArrowIcon from '@mui/icons-material/DoubleArrow';
const experiences = [
  {
    title: 'Co-Lead Tech | Senior Software Engineer',
    company: 'Aqwire Inc.',
    period: 'Sep 2024 - Present',
    description: [
      {
        subtitle: 'Data Related',
        points: [
          'Handle data requests, perform cleaning and convert raw data into visual charts',
          'Developed Web Scraping Bots reconciling PTS settlement data',
          'Developed daily email report with visual charts and insights on Aqwire\'s operations',
          'Developed Merchant Ledger containing merchant receivables and settlements',
          'Conducted data analysis on income segmentation and projections',
          'Participated in database overhaul schematics modelling discussions'
        ]
      },
      {
        subtitle: 'Software Engineering',
        points: [
          'Thunes API integration to enable Aqwire in EU market',
          "Developer changes to Aqwire's platforms - dashboard, portals, and database"
        ]
      }
    ]
  },
  {
    title: 'Software Engineering Sr. Analyst',
    company: 'Accenture',
    period: 'Aug 2021 - Aug 2024',
    description: [
      {
        subtitle: 'AEM Developer - Helios Team',
        points: [
          'Participated in sprint refinement and triage calls',
          'Analyzed and reviewed user stories to develop code using React JS and Tailwind CSS',
          'E2E deployment for initial testing (AWS pipeline)',
          'Created pull requests for technical architects approval'
        ]
      },
      {
        subtitle: 'ATCP Bench Scrum Master (Sep 2021 - Dec 2021)',
        points: [
          "Conducted daily scrum to check on team members' progress on tasks and trainings"
        ]
      }
    ]
  },
  {
    title: 'Technical Consultant',
    company: 'Barhead Solutions',
    period: 'Aug 2020 - Jul 2021',
    description: []
  },
  {
    title: 'Associate Software Engineer',
    company: 'Diebold Nixdorf',
    period: 'Jan 2020 - Jul 2020',
    description: []
  }
];

export default function Experience() {
  return (
    <Box id="experience" className={styles.experience}>
      <Container maxWidth="lg">
        <Typography variant="h3" className={styles.sectionTitle}>
          Work Experience
        </Typography>
        <Box className={styles.timeline}>
          {experiences.map((exp, index) => (
            <Card key={index} className={styles.timelineItem}>
              <CardContent>
                <Box className={styles.header}>
                  <Typography variant="h5" component="h3">
                    {exp.title}
                  </Typography>
                  <Chip label={exp.company} className={styles.company} />
                  <Typography variant="body2" className={styles.period}>
                    {exp.period}
                  </Typography>
                </Box>
                {exp.description.map((section, idx) => (
                  <Box key={idx} className={styles.section}>
                    {section.subtitle && (
                      <Typography variant="h6" className={styles.subtitle}>
                        {section.subtitle}
                      </Typography>
                    )}
                    <ul className={styles.points}>
                      {section.points.map((point, pidx) => (
                        <li key={pidx} className={styles.pointItem}>
                          <DoubleArrowIcon className={styles.bulletIcon} />
                          <Typography variant="body2">{point}</Typography>
                        </li>
                      ))}
                    </ul>
                  </Box>
                ))}
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
