export interface Project {
  id: string
  name: string
  description: string | null
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'STALLED'
  startDate: string | null
  completionDate: string | null
}

export interface Task {
  id: string
  title: string
  description: string | null
  status: 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE'
  projectId: string
}



export const projects: Project[] = [
  {
    id: '1',
    name: 'Task Management API',
    description: 'Building a GraphQL task management system',
    status: 'IN_PROGRESS',
    startDate: '2026-11-01T00:00:00.000Z',
    completionDate: null,
  },
  {
    id: '2',
    name: 'E-commerce Platform',
    description: null,
    status: 'PENDING',
    startDate: null,
    completionDate: null,
  },
]

export const tasks: Task[] = [
  {
    id: '101',
    title: 'Create GraphQL API',
    status: 'IN_PROGRESS',
    description: null,
    projectId: '1',
  },
  {
    id: '102',
    title: 'Implement Authentication',
    status: 'TODO',
    description: null,
    projectId: '1',
  },
  {
    id: '103',
    title: 'Design Product Catalog',
    status: 'TODO',
    description: null,
    projectId: '2',
  },
]
