import { projects, tasks } from '../data/store.js'
import type { Project, Task } from './../data/store.js'
import type { createTaskLoaders } from '../loaders/task.loader.js'
import { GraphQLResolveInfo } from 'graphql'

type GraphQLContext = {
  loaders: ReturnType<typeof createTaskLoaders>
}

type CreateProjectArgs = {
  input: {
    name: string
    description?: string | null
  }
}

type UpdateProjectArgs = {
  id: string
  input: {
    name?: string | null
    description?: string | null
    status?: Project['status'] | null
  }
}

type CreateTaskArgs = {
  input: {
    title: string
    description?: string | null
    projectId: string
  }
}

type UpdateTaskArgs = {
  id: string
  input: {
    title?: string | null
    description?: string | null
    status?: Task['status'] | null
  }
}

export const resolvers = {
  Query: {
    health: () => {
      return 'Task Management GraphQL API is running!'
    },

    projects: () => {
      return projects
    },

    project: (
      parent: unknown,
      args: { id: string },
      context: GraphQLContext,
      info: GraphQLResolveInfo,
    ) => {
      const result = projects.find((project) => args.id === project.id)
      if (!result) return null
      return result
    },
  },

  Mutation: {
    createProject: (
      parent: unknown,
      args: CreateProjectArgs,
      context: GraphQLContext,
      info: GraphQLResolveInfo,
    ) => {
      const newProject: Project = {
        id: crypto.randomUUID(),
        name: args.input.name,
        description: args.input.description ?? null,
        status: 'PENDING',
        startDate: null,
        completionDate: null,
      }
      const id = projects.push(newProject)
      console.log('Id:', id)
      return newProject
    },
    updateProject: (
      parent: unknown,
      args: UpdateProjectArgs,
      context: GraphQLContext,
      info: GraphQLResolveInfo,
    ) => {
      const index = projects.findIndex((p) => p.id === args.id)
      if (index === -1) throw new Error('Project not found')

      const { name, description, status } = args.input
      if (name === null) {
        throw new Error('Project name cannot be null')
      }
      if (status === null) {
        throw new Error('Project status cannot be null')
      }
      const updatedProject = {
        ...projects[index],
        ...(name !== undefined ? { name } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(status !== undefined ? { status } : {}),
      }

      projects[index] = updatedProject
      return updatedProject
    },
    deleteProject: (
      parent: unknown,
      args: { id: string },
      context: GraphQLContext,
      info: GraphQLResolveInfo,
    ) => {
      const index = projects.findIndex((p) => p.id === args.id)
      if (index === -1) throw new Error('Project not found')
      const result = tasks.some((t) => t.projectId === args.id)
      if (result) throw new Error('Cannot delete project with associated tasks')
      projects.splice(index, 1)
      return true
    },
    createTask: (
      parent: unknown,
      args: CreateTaskArgs,
      context: GraphQLContext,
      info: GraphQLResolveInfo,
    ) => {
      const result = projects.find((p) => p.id === args.input.projectId)

      if (!result) throw new Error('Project not found ')

      const newTask: Task = {
        id: crypto.randomUUID(),
        title: args.input.title,
        description: args.input.description ?? null,
        status: 'TODO',
        projectId: args.input.projectId,
      }

      tasks.push(newTask)
      return newTask
    },
    updateTask: (
      parent: unknown,
      args: UpdateTaskArgs,
      context: GraphQLContext,
      info: GraphQLResolveInfo,
    ) => {
      const index = tasks.findIndex((t) => t.id === args.id)
      if (index === -1) throw new Error('Task not found')

      const { title, description, status } = args.input

      if (title === null) throw new Error("Title cant'be null")
      if (status === null) throw new Error("Status cant'be null")
      const updatedTask: Task = {
        ...tasks[index],
        ...(title !== undefined ? { title } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(status !== undefined ? { status } : {}),
      }
      tasks[index] = updatedTask
      return updatedTask
    },
    deleteTask: (
      parent: unknown,
      args: { id: string },
      context: GraphQLContext,
      info: GraphQLResolveInfo,
    ) => {
      const index = tasks.findIndex((t) => t.id === args.id)
      if (index === -1) throw new Error('Task not found')
      tasks.splice(index, 1)
      return true
    },
  },

  Project: {
    tasks: (
      parent: Project,
      args: Record<string, never>,
      context: GraphQLContext,
      info: GraphQLResolveInfo,
    ) => {
      return context.loaders.tasksByProjectLoader.load(parent.id)
    },
  },

  Task: {
    project: (
      parent: Task,
      args: Record<string, never>,
      context: GraphQLContext,
      info: GraphQLResolveInfo,
    ) => {
      const result = projects.find((project) => parent.projectId === project.id)
      if (!result) throw new Error('Not found ')
      return result
    },
  },
}
