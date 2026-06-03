import {
  Cloud, Server, Layers, Code2, GitBranch,
  Terminal, Shield, Cpu, Github, Linkedin, Mail, Zap,
} from 'lucide-react'

const MAP = { Cloud, Server, Layers, Code2, GitBranch, Terminal, Shield, Cpu, Github, Linkedin, Mail, Zap }

/**
 * Resolves a lucide icon name string → React element
 * @param {{ name: string, size?: number }} props
 */
export default function Icon({ name, size = 20 }) {
  const Comp = MAP[name]
  if (!Comp) return null
  return <Comp size={size} />
}
