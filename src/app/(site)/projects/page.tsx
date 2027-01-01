import { ProjectsOpen } from '@/components/projects/projects-open'
import { ProjectsCinemas } from '@/components/projects/projects-cinemas'
import { ProjectsBehind } from '@/components/projects/projects-behind'
import { ProjectsEnd } from '@/components/projects/projects-end'
import { ProjectsControls } from '@/components/projects/projects-controls'
import { InnerPage } from '@/components/layout/inner-page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbData, projectsData } from '@/lib/structured-data'
import { getProjects } from '@/services/projects'

export const metadata = pageMetadata({
  title: 'Projects',
  text: 'Cinemas, auditoriums, lobbies and halls by Khushnuma Enterprise, and the list of cinemas in Gujarat with their screens.',
  path: '/projects/',
})

export default async function ProjectsPage() {
  const facts = [projectsData(await getProjects()), breadcrumbData({ name: 'Projects', path: '/projects/' })]
  return (
    <InnerPage name="projects" controls={<ProjectsControls />} facts={facts}>
      <ProjectsOpen />
      <ProjectsCinemas />
      <ProjectsBehind />
      <ProjectsEnd />
    </InnerPage>
  )
}
