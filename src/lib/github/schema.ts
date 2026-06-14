import { z } from 'zod'

export const createIssueSchema = z.object({
  title: z.string().min(1),
  body: z.string().optional(),
  labels: z.array(z.string()).optional(),
  assignees: z.array(z.string()).optional(),
  milestone: z.string().optional(),
})

export const createProjectSchema = z.object({
  title: z.string().min(1),
  body: z.string().optional(),
})

export const agentLabelSchema = z.object({
  agent: z.enum(['architect', 'frontend', 'backend', 'integrator']),
  sprint: z.number().min(1).max(4),
  priority: z.enum(['high', 'medium', 'low']).default('medium'),
  dependsOn: z.array(z.number()).default([]),
})

export type CreateIssueInput = z.infer<typeof createIssueSchema>
export type CreateProjectInput = z.infer<typeof createProjectInput>
export type AgentLabel = z.infer<typeof agentLabelSchema>

export const AGENT_LABELS = {
  architect: { color: '6366f1', description: 'Architect agent zone' },
  frontend: { color: '10b981', description: 'Frontend agent zone' },
  backend: { color: 'f59e0b', description: 'Backend agent zone' },
  integrator: { color: 'ef4444', description: 'Integrator agent zone' },
} as const

export const SPRINT_MILESTONES = [
  { title: 'Sprint 1: Фундамент', due_on: '' },
  { title: 'Sprint 2: Расписание', due_on: '' },
  { title: 'Sprint 3: Занятие', due_on: '' },
  { title: 'Sprint 4: Прогресс + полировка', due_on: '' },
] as const
