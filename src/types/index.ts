export interface Project {
  id: string
  title: string
  category: string
  categoryColor: string
  problem: string
  solution: string
  stack: string[]
  impact: string
  github?: string
  demo?: string
  featured?: boolean
  architecture?: ArchNode[]
}

export interface ArchNode {
  label: string
  sublabel?: string
  color?: string
}

export interface ArchDiagram {
  title: string
  description: string
  nodes: ArchNode[]
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  current: boolean
  type: 'work' | 'education' | 'volunteer'
  description: string
  highlights: string[]
  link?: string
  credentialLink?: string
}

export interface SkillGroup {
  title: string
  icon: string
  description: string
  skills: string[]
  accent: string
}

export interface Certification {
  title: string
  issuer: string
  date: string
  skills: string[]
  link: string
}

export interface NavItem {
  label: string
  href: string
}

export interface CommandItem {
  id: string
  label: string
  description: string
  shortcut?: string
  action: () => void
  icon: string
  group: string
}
