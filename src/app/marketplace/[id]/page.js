import { permanentRedirect } from 'next/navigation';

export default async function MarketplaceItemRedirect({ params }) {
    const { id } = await params;
    permanentRedirect(`/shop/${id}`);
}
