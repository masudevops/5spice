import { MapPinned } from 'lucide-react';
import LocationCard from '../components/LocationCard';
import { PageHeader } from '../components/ui';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { PAGE_META } from '../config/pageMeta';
import { anyVisibleLocationHasFlag, getVisibleLocations } from '../data/locations';

const Locations = () => {
    const visibleLocations = getVisibleLocations();
    const hasAnyMarket = anyVisibleLocationHasFlag('hasMarket');

    useDocumentHead(PAGE_META.locations);

    return (
        <div className="min-h-screen bg-ink-900 text-brand-cream">
            <PageHeader
                eyebrow={<span className="inline-flex items-center gap-2"><MapPinned size={16} aria-hidden="true" /> Our Locations</span>}
                title={hasAnyMarket
                    ? 'Halal grocery and authentic Bangladeshi cuisine, closer to you.'
                    : 'Authentic Halal Bangladeshi Cuisine, closer to you.'}
                intro={`Authentic halal Bangladeshi cuisine and South Asian favorites${hasAnyMarket ? ', with a full halal grocery market coming to Plano' : ''}. Each location shows what it offers: Kitchen, Market, or both, with addresses, directions, and contact details.`}
            />

            <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
                <div className="mx-auto max-w-7xl">
                    {visibleLocations.length > 0 ? (
                        <div className="grid gap-5 md:grid-cols-2">
                            {visibleLocations.map((location) => (
                                <LocationCard key={location.slug} location={location} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-white/62">No locations are available to show yet. Check back soon.</p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Locations;
