import { projects } from './data/site'

export const staticRoutes = [
  '/',
  '/about/',
  '/services/',
  '/events/',
  '/venues/',
  '/gallery/',
  '/contact/',
  '/csr/',
  '/work/',
  ...projects.filter(project => !project.placeholder).map(project => `/work/${project.slug}/`),
]