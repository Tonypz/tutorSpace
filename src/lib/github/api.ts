const GITHUB_API = 'https://api.github.com'

interface GitHubConfig {
  token: string
  owner: string
  repo: string
}

let config: GitHubConfig | null = null

export function initGitHub(cfg: GitHubConfig) {
  config = cfg
}

async function githubFetch(path: string, options: RequestInit = {}) {
  if (!config) throw new Error('GitHub not initialized. Call initGitHub() first.')

  const res = await fetch(`${GITHUB_API}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${config.token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...options.headers,
    },
  })

  if (!res.ok) {
    const error = await res.text()
    throw new Error(`GitHub API error ${res.status}: ${error}`)
  }

  if (res.status === 204) return null
  return res.json()
}

export async function ensureLabels() {
  const { AGENT_LABELS } = await import('./schema')
  const existing = await githubFetch(`/repos/${config!.owner}/${config!.repo}/labels`)
  const existingNames = new Set((existing as any[]).map((l: any) => l.name))

  for (const [name, data] of Object.entries(AGENT_LABELS)) {
    if (existingNames.has(name)) continue
    await githubFetch(`/repos/${config!.owner}/${config!.repo}/labels`, {
      method: 'POST',
      body: JSON.stringify({ name, color: data.color, description: data.description }),
    })
  }
}

export async function ensureMilestones() {
  const { SPRINT_MILESTONES } = await import('./schema')
  const existing = await githubFetch(`/repos/${config!.owner}/${config!.repo}/milestones`)
  const existingTitles = new Set((existing as any[]).map((m: any) => m.title))

  const created: Record<string, number> = {}
  for (const ms of SPRINT_MILESTONES) {
    if (existingTitles.has(ms.title)) {
      const match = (existing as any[]).find((m: any) => m.title === ms.title)
      created[ms.title] = match.number
      continue
    }
    const result = await githubFetch(`/repos/${config!.owner}/${config!.repo}/milestones`, {
      method: 'POST',
      body: JSON.stringify({ title: ms.title, due_on: ms.due_on || undefined }),
    }) as any
    created[ms.title] = result.number
  }
  return created
}

export async function createIssue(input: {
  title: string
  body?: string
  labels?: string[]
  assignees?: string[]
  milestone?: number
}) {
  return githubFetch(`/repos/${config!.owner}/${config!.repo}/issues`, {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export async function createProject(title: string, body?: string) {
  return githubFetch(`/repos/${config!.owner}/${config!.repo}/projects`, {
    method: 'POST',
    body: JSON.stringify({ title, body }),
  })
}

export async function addIssueToProject(projectNumber: number, issueId: string) {
  const projectId = await getProjectId(projectNumber)
  const contentId = await getIssueNodeId(issueId)
  return githubFetch('/graphql', {
    method: 'POST',
    body: JSON.stringify({
      query: `mutation($projectId: ID!, $contentId: ID!) {
        addProjectV2ItemById(input: { projectId: $projectId, contentId: $contentId }) {
          item { id }
        }
      }`,
      variables: { projectId, contentId },
    }),
  })
}

async function getProjectId(number: number) {
  const result = await githubFetch('/graphql', {
    method: 'POST',
    body: JSON.stringify({
      query: `query($owner: String!, $number: Int!) {
        repository(owner: $owner, name: "${config!.repo}") {
          projectV2(number: $number) { id }
        }
      }`,
      variables: { owner: config!.owner, number },
    }),
  }) as any
  return result.data.repository.projectV2.id
}

async function getIssueNodeId(issueNumber: string | number) {
  const result = await githubFetch(`/repos/${config!.owner}/${config!.repo}/issues/${issueNumber}`) as any
  return result.node_id
}
