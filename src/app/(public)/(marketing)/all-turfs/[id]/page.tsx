import TurfDetailsSkeleton from '@/components/loading/skeleton/turf-details-skeleton';
import TurfDetails from '@/components/modules/turfpage/turf-details/TurfDetails';
import React, { Suspense } from 'react';

const TurfDetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;

    return (
        <div>
            <Suspense fallback={<TurfDetailsSkeleton />}>
                {params.then(({ id }) => (
                    <TurfDetails id={id} />
                ))}
            </Suspense>
        </div>
    );
};

export default TurfDetailsPage;