// ── Projects data ────────────────────────────────────────────────────
// Icon names map to lucide-react — resolved in the Projects component.
export const projects = [
  {
    id: 1,
    title: 'Kubernetes Cluster Deployment',
    desc: 'Production-grade multi-node K8s cluster with auto-scaling, RBAC, and Helm-managed workloads on AWS EKS.',
    tags: ['Kubernetes', 'AWS EKS', 'Helm', 'Terraform'],
    icon: 'Layers',
    github: 'https://github.com/yourusername',
    demo: null,
  },
  {
    id: 2,
    title: 'AWS Infrastructure Automation',
    desc: 'Modular Terraform codebase provisioning VPC, EC2, RDS, S3, IAM, and CloudFront across multiple environments.',
    tags: ['Terraform', 'AWS', 'IaC', 'CloudFormation'],
    icon: 'Cloud',
    github: 'https://github.com/yourusername',
    demo: null,
  },
  {
    id: 3,
    title: 'CI/CD Pipeline — GitHub Actions',
    desc: 'End-to-end pipeline with lint, test, Docker build, security scan (Trivy), and automated ECS deployment.',
    tags: ['GitHub Actions', 'Docker', 'ECS', 'Trivy'],
    icon: 'GitBranch',
    github: 'https://github.com/yourusername',
    demo: null,
  },
  {
    id: 4,
    title: 'Dockerized Microservices',
    desc: '12-factor microservices with Docker Compose locally, promoted to K8s in production via Kustomize overlays.',
    tags: ['Docker', 'Kubernetes', 'Kustomize', 'Python'],
    icon: 'Server',
    github: 'https://github.com/yourusername',
    demo: null,
  },
  {
    id: 5,
    title: 'Prometheus & Grafana Stack',
    desc: 'Full observability platform with custom dashboards, alerting rules, and PagerDuty integration for SLO tracking.',
    tags: ['Prometheus', 'Grafana', 'Alertmanager', 'Helm'],
    icon: 'Zap',
    github: 'https://github.com/yourusername',
    demo: null,
  },
]
