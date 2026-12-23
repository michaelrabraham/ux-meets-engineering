export type ProjectTag = 'ux' | 'frontend' | 'experiments'

export interface PortfolioProject {
  slug: string
  title: string
  summary: string
  impact: string
  challenge: string
  approach: string
  outcome: string
  tags: ProjectTag[]
}

const PROJECTS: PortfolioProject[] = [
  {
    slug: 'nfm-design-system-implementation',
    title: 'NFM Design System Implementation',
    summary: 'Led the rollout of a full design system and component library at Nebraska Furniture Mart.',
    impact: 'Improved consistency and reuse across multiple internal teams.',
    challenge: 'Teams were moving fast, but needed a shared UI language and better alignment.',
    approach: 'Defined core patterns, component standards, and Storybook documentation.',
    outcome: 'Teams gained a more reliable front-end foundation for shipping features.',
    tags: ['ux', 'frontend']
  },
  {
    slug: 'workfront-azure-devops-integration',
    title: 'Workfront + Azure DevOps Integration',
    summary: 'Built a custom integration between planning and engineering tools to improve handoffs.',
    impact: 'Saved more than $50,000 by removing the need for outside contractor work.',
    challenge: 'Manual workflow handoffs were slowing teams down and introducing friction.',
    approach: 'Used Workfront Fusion to automate repeatable steps between systems.',
    outcome: 'Delivery coordination became faster and more dependable.',
    tags: ['ux', 'frontend']
  },
  {
    slug: 'nfm-cms-customization',
    title: 'NFM CMS Customization',
    summary: 'Led CMS customization work to give marketing teams better content ownership.',
    impact: 'Improved publishing speed and reduced day-to-day engineering dependency.',
    challenge: 'Marketing needed faster control while preserving UX and implementation standards.',
    approach: 'Created reusable component patterns directly in CMS workflows.',
    outcome: 'Content updates became more self-serve and easier to scale.',
    tags: ['experiments', 'frontend']
  },
  {
    slug: 'swu-meta-stats',
    title: 'SWU Meta Stats',
    summary: 'Designed and built a Star Wars Unlimited stats site with Next.js, PostgreSQL, and Tailwind.',
    impact: 'Shipped a niche product that combines UX decisions with full-stack implementation.',
    challenge: 'Players needed an easier way to compare evolving deck and tournament trends.',
    approach: 'Built clear data views and interactive filters with a lightweight component approach.',
    outcome: 'Launched a usable stats product that reflects product-minded UX engineering.',
    tags: ['ux', 'experiments']
  }
]

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.slug === slug)
}

export function useProjects() {
  const activeTag = ref<'all' | ProjectTag>('all')

  const filteredProjects = computed(() => {
    if (activeTag.value === 'all') {
      return PROJECTS
    }

    return PROJECTS.filter((project) => project.tags.includes(activeTag.value as ProjectTag))
  })

  return {
    tags: ['all', 'ux', 'frontend', 'experiments'] as const,
    projects: PROJECTS,
    activeTag,
    filteredProjects
  }
}
