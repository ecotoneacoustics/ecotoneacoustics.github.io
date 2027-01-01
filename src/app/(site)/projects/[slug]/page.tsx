import { notFound } from 'next/navigation'
import { InnerPage } from '@/components/layout/inner-page'
import { PageControls } from '@/components/layout/page-controls'
import { ProjectDetail } from '@/components/projects/project-detail'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbData, projectData } from '@/lib/structured-data'
import { getPhotoBook } from '@/services/photos'
import { getProject, getProjects } from '@/services/projects'

type Props = PageProps<'/projects/[slug]'>

/** the pages that are made in advance */
export const generateStaticParams = async () => (await getProjects()).map(({ slug }) => ({ slug }))
export const dynamicParams = false

async function projectOf({ params }: Props) {
  return (await getProject((await params).slug)) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const { title, overview, slug } = await projectOf(props)
  return pageMetadata({
    title: `${title} | Projects`,
    text: overview[0],
    path: `/projects/${slug}/`,
    picture: `project-${slug}`,
    type: 'article',
  })
}

export default async function ProjectPage(props: Props) {
  const project = await projectOf(props)
  const { title, slug } = project
  const steps = breadcrumbData({ name: 'Projects', path: '/projects/' }, { name: title, path: `/projects/${slug}/` })
  const [width, height] = (await getPhotoBook()).sizes[project.photos[0].n]
  return (
    <InnerPage
      name="project"
      mainClass={`case ${height > width * 0.9 ? 'upright' : 'wide'}`}
      controls={<PageControls />}
      facts={[projectData(project), steps]}
    >
      <ProjectDetail project={project} />
    </InnerPage>
  )
}
