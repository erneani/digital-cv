export const sectionIds = ['profile', 'experience', 'education'] as const
export type SectionId = (typeof sectionIds)[number]
