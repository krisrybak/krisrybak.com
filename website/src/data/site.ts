export const profile = {
  name: 'Kris Rybak',
  fullName: 'Krzysztof Piotr Rybak',
  headline: 'Cloud architect, platform engineer & technology entrepreneur',
  linkedin: 'https://www.linkedin.com/in/krisrybak/',
  github: 'https://github.com/krisrybak',
  gists: 'https://gist.github.com/krisrybak'
};

export function local(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + '/' + path.replace(/^\//, '');
}

export const expertise = [
  { number: '01', title: 'Cloud architecture', description: 'Designing secure, resilient cloud systems with an eye on long-term maintainability.', tools: 'Google Cloud · AWS · Terraform' },
  { number: '02', title: 'Platform engineering', description: 'Creating paved paths for developers, from infrastructure automation to continuous delivery.', tools: 'Kubernetes · GitOps · CI/CD' },
  { number: '03', title: 'Security by design', description: 'Bringing identity, security and risk awareness into the architecture and delivery lifecycle.', tools: 'Identity · Cloud security · Governance' }
] as const;

export const projects = [
  { name: 'UCC', type: 'Open-source PHP package', description: 'A public package from my software engineering portfolio.', url: 'https://packagist.org/packages/rybakdigital/ucc', label: 'View package' },
  { name: 'Security Bundle', type: 'Elective Technology · PHP', description: 'A publicly available security-related software package from Elective Technology.', url: 'https://packagist.org/packages/electivetechnology/security-bundle', label: 'View package' },
  { name: 'API Clients', type: 'Elective Group · PHP', description: 'Public PHP API client library from the Elective ecosystem.', url: 'https://packagist.org/packages/electivegroup/api-clients-php', label: 'View package' }
] as const;
