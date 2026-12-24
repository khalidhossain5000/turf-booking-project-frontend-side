import { Suspense } from "react";
import ManageTurf from '../../_components/owner/manage-turf';

const page = () => {
    return (
        <div>
            <Suspense fallback={``}>
            <ManageTurf/>
            </Suspense>
        </div>
    );
};

export default page;