import { createCrudHandlers } from '@/lib/apiHelpers';
import { getServices, saveService, deleteService } from '@/lib/researchData';

export const { GET, POST, DELETE } = createCrudHandlers({
    list: getServices,
    save: saveService,
    remove: deleteService,
});
