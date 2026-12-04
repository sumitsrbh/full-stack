import DataLoader from 'dataloader'
import { tasks } from '../data/store.js'
import type { Task } from '../data/store.js'

function taskClubbedByProjOrder(arryProjID: readonly string[]): Task[][] {
  const arryOfClubbedTasks = []
  const length = arryProjID.length
  for (let i = 0; i < length; i++) {
    const tasksFilterd = tasks.filter(
      (task) => task.projectId === arryProjID[i],
    )
    arryOfClubbedTasks.push(tasksFilterd)
  }
  return arryOfClubbedTasks
}

function createTaskLoaders() {
  const tasksByProjectLoader = new DataLoader<string, Task[]>(
    async (projectIds: readonly string[]) => {
      return taskClubbedByProjOrder(projectIds)
    },
  )
  return {
    tasksByProjectLoader,
  }
}

export { createTaskLoaders }
