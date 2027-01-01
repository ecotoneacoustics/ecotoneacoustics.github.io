import type { Company, Landing } from '@/types/content'
import { readContent } from '@/services/source'

export const getCompany = () => readContent('company') as Promise<Company>

/** the texts of the landing page */
export const getLanding = () => readContent('landing') as Promise<Landing>
