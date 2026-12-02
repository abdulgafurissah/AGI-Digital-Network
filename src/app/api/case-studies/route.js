import { createCrudHandlers } from '@/lib/apiHelpers';
import { getCaseStudies, saveCaseStudy, deleteCaseStudy } from '@/lib/researchData';

export const { GET, POST, DELETE } = createCrudHandlers({
    list: getCaseStudies,
    save: saveCaseStudy,
    remove: deleteCaseStudy,
});
