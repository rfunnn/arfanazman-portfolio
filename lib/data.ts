import rawData from './portfolio-data.json'

export type Project = {
  num: string
  title: string
  desc: string
  tags: string[]
  live: boolean
  url?: string
}

export type Skill = {
  name: string
  idx: string
  tags: string[]
}

export type Experience = {
  period: string
  role: string
  company: string
  desc: string
  active: boolean
  isEdu?: boolean
}

export const projects: Project[]    = rawData.projects as Project[]
export const skills: Skill[]        = rawData.skills   as Skill[]
export const experiences: Experience[] = rawData.experiences as Experience[]
