export const typeDefs = `#graphql
  type Query {
    health: String!
    projects:[Project!]!
    project(id:ID!):Project
  }
  
  type Mutation{
  createProject(input:CreateProjectInput!):Project!
  updateProject(id:ID!,input:UpdateProjectInput!): Project!
  deleteProject(id:ID!):Boolean!
  createTask(input: CreateTaskInput!): Task!
  updateTask(id: ID!, input: UpdateTaskInput!): Task!
  deleteTask(id:ID!):Boolean!
  }

  enum ProjectStatus{
  PENDING
  IN_PROGRESS
  COMPLETED
  STALLED
}

scalar DateTime

type Project{
  id: ID!
  name:String!
  description:String
  status: ProjectStatus!
  startDate: DateTime
  completionDate: DateTime
  tasks:[Task!]!
}

type Task{
 id: ID!
 title:String!
 description:String
 status: TaskStatus!
 project:Project!
}

enum TaskStatus{
 TODO
  IN_PROGRESS
  IN_REVIEW
  DONE
}

input CreateProjectInput{
name: String!
description:String
}

input UpdateProjectInput{
 name: String,
 description:String,
 status: ProjectStatus
}

input CreateTaskInput{
 title: String !
 description: String
 projectId:ID !
}

 input UpdateTaskInput{
 title:String
 description:String
 status: TaskStatus
 }
`
