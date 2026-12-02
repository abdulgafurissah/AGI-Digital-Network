import { createCrudHandlers } from '@/lib/apiHelpers';
import { getFaqs, saveFaq, deleteFaq } from '@/lib/researchData';

export const { GET, POST, DELETE } = createCrudHandlers({
    list: getFaqs,
    save: saveFaq,
    remove: deleteFaq,
});
