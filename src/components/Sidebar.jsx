import { lazy, Suspense } from "react";

import Skeleton from "./Skeleton";

const TrendingAnalytics = lazy(() =>
  import("./TrendingAnalytics")
);

function Sidebar() {
  return (
    <aside>

      <Suspense fallback={<Skeleton />}>

        <TrendingAnalytics />

      </Suspense>

    </aside>
  );
}

export default Sidebar;