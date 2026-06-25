export type Project = {
  id: number
  name: string
  description: string
  startDate: string
  budget: number
}

const STORAGE_KEY = 'projects'

export function loadProjects(): Project[] {
  if (typeof window === 'undefined') {
    return []
  }

  const stored = window.localStorage.getItem(STORAGE_KEY)

  if (!stored) {
    return []
  }

  try {
    return JSON.parse(stored) as Project[]
  } catch {
    return []
  }
}

export function saveProjects(projects: Project[]) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

export function addProject(project: Project) {
  const projects = loadProjects()
  saveProjects([...projects, project])
}

export function updateProject(updatedProject: Project) {
  const projects = loadProjects().map((project) =>
    project.id === updatedProject.id ? updatedProject : project,
  )
  saveProjects(projects)
}

export function removeProjectById(id: number) {
  const projects = loadProjects().filter((project) => project.id !== id)
  saveProjects(projects)
}
