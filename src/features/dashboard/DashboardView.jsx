import React from "react";
import { useSession } from "./hooks/useSession";
import { useOverview } from "./hooks/useOverview";
import { useDelayedLoading } from "./hooks/useDelayedLoading";

import WelcomeHeader from "./components/WelcomeHeader";
import MerchantBanner from "./components/MerchantBanner";
import StatsCards from "./components/StatsCards";
import QuickActions from "./components/QuickActions";
import PurposeBuiltOperations from "./components/PurposeBuiltOperations";
import RecentTransactions from "./components/RecentTransactions";
import MoneyMovementChart from "./components/MoneyMovementChart";
import SmartRouteBanner from "./components/SmartRouteBanner";
import DashboardError from "./components/DashboardError";
import ModuleSearch from "../../components/shared/ModuleSearch";

const DashboardView = () => {
  const session = useSession();
  const overview = useOverview();

  const isLoading = session.loading || overview.loading;
  const showSkeleton = useDelayedLoading(isLoading, 200);

  // Auth failure
  if (session.error) {
    return (
      <div className="max-w-[1400px] mx-auto py-16 text-center">
        <p className="text-slate-700 mb-2">You're not signed in.</p>
        <p className="text-sm text-slate-500 mb-6">{session.error}</p>
        <a
          href="/login"
          className="px-4 py-2 bg-[#0a4bcc] text-white rounded-lg text-sm font-medium"
        >
          Go to login
        </a>
      </div>
    );
  }

  // Overview failure
  if (overview.error) {
    return (
      <DashboardError message={overview.error} onRetry={overview.refetch} />
    );
  }

  const data = overview.data;
  const officerFirstName = session.session?.officer?.name?.split(" ")[0];
  const skeletonLoading = showSkeleton || !data;

  return (
    <div className="max-w-[1400px] mx-auto pb-16" aria-busy={isLoading}>
      <ModuleSearch />
      <WelcomeHeader
        greeting={data?.greeting}
        heading={data?.heading}
        isOnline={data?.isOnline}
        officerName={officerFirstName}
        loading={skeletonLoading}
      />
      <MerchantBanner workspace={data?.activeWorkspace} loading={skeletonLoading} />
      <StatsCards
        summary={data?.summary}
        pendingApprovalsCount={data?.pendingApprovalsCount}
        loading={skeletonLoading}
      />
      <QuickActions actions={data?.quickActions} loading={skeletonLoading} />
      <PurposeBuiltOperations
        heading={data?.merchantWorkspace?.heading}
        cards={data?.merchantWorkspace?.cards}
        loading={skeletonLoading}
      />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
        <div className="xl:col-span-2">
          <RecentTransactions
            transactions={data?.recentTransactions}
            loading={skeletonLoading}
          />
        </div>
        <div className="xl:col-span-1">
          <MoneyMovementChart
            days={data?.sevenDayMoneyMovement}
            totals={data?.sevenDayTotals}
            loading={skeletonLoading}
          />
        </div>
      </div>
      <SmartRouteBanner smartRoute={data?.smartRoute} loading={skeletonLoading} />
    </div>
  );
};

export default DashboardView;