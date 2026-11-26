/**
 * ProjectsPage — Users v2 Projects tab.
 * ----------------------------------------------------------------------------
 * Reference: 035. [measured] three 284px project cards with centred 64px
 * avatars and a pale social footer. Customise project data in profileData.ts.
 */
import { Box, Card, Stack, Typography } from '@mui/material';
import { IconBrandFacebook, IconBrandInstagram, IconBrandGithub, IconBrandTwitter } from '@/icons';
import { PageContainer } from '@/components/shared';
import ProfileHeader from '../components/ProfileHeader';
import { PersonAvatar, SectionHeading } from '../components/ProfileParts';
import { projects } from '../data/profileData';

const ProjectsPage = () => <PageContainer title="Projects"><ProfileHeader active="projects" /><SectionHeading title="Projects" count="20" search="Search Projects" /><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>{projects.map((project) => <Card key={project.name} sx={{ overflow: 'hidden', textAlign: 'center' }}><Box sx={{ p: 3 }}><Box sx={{ width: 64, height: 64, mx: 'auto', mb: 1.5, borderRadius: '50%', bgcolor: `${project.tone}.light`, overflow: 'hidden' }}><PersonAvatar id={project.avatar} size={64} /></Box><Typography sx={{ fontWeight: 600 }}>{project.name}</Typography><Typography variant="body2" color="text.secondary">{project.role}</Typography></Box><Stack direction="row" justifyContent="center" spacing={1.75} sx={{ py: 1.5, bgcolor: 'background.default', color: 'primary.main' }}><IconBrandFacebook size={16} /><IconBrandInstagram size={16} /><IconBrandGithub size={16} /><IconBrandTwitter size={16} /></Stack></Card>)}</Box></PageContainer>;

export default ProjectsPage;
