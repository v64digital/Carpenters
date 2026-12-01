export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  scope: string[];
  location?: string;
  materials?: string[];
  imagePlaceholders: { aspect: string; label: string }[];
  relatedServiceSlugs: string[];
  published: boolean;
}


export const projects: Project[] = [];

export function getPublishedProjects(): Project[] {
  return projects.filter((p) => p.published);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug && p.published);
}
