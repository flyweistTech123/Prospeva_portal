import Skeleton from 'react-loading-skeleton';

const DashboardSkeleton = () => (
  <div className="max-w-[1400px] mx-auto pb-16">
    {/* WelcomeHeader */}
    <div className="flex justify-between mb-6">
      <div>
        <Skeleton width={100} height={16} />
        <Skeleton width={180} height={32} style={{ marginTop: 8 }} />
      </div>
      <Skeleton width={60} height={20} />
    </div>

    {/* MerchantBanner */}
    <Skeleton height={112} borderRadius={12} style={{ marginBottom: 32 }} />

    {/* StatsCards: green card + 3 white cards */}
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-8">
      <Skeleton height={200} borderRadius={16} />
      <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map(i => (
          <Skeleton key={i} height={200} borderRadius={16} />
        ))}
      </div>
    </div>

    {/* QuickActions */}
    <div className="mt-8 mb-8">
      <Skeleton width={200} height={28} style={{ marginBottom: 20 }} />
      <div className="grid grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(i => (
          <Skeleton key={i} height={76} borderRadius={12} />
        ))}
      </div>
    </div>

    {/* Transactions + Chart */}
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
      <div className="xl:col-span-2">
        <Skeleton height={400} borderRadius={12} />
      </div>
      <div className="xl:col-span-1">
        <Skeleton height={400} borderRadius={12} />
      </div>
    </div>

    <Skeleton height={80} borderRadius={12} style={{ marginTop: 24 }} />
  </div>
);