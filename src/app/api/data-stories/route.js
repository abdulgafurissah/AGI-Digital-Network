import { createCrudHandlers } from '@/lib/apiHelpers';
import { getDataStories, saveDataStory, deleteDataStory } from '@/lib/researchData';

export const { GET, POST, DELETE } = createCrudHandlers({
    list: getDataStories,
    save: saveDataStory,
    remove: deleteDataStory,
});
