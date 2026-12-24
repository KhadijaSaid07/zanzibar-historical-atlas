import { HISTORICAL_SITES } from '../../data/historicalSites';
import { ALL_REGIONS } from '../../data/regions';

export function AdminReportsPanel() {
  const certaintyCounts = HISTORICAL_SITES.reduce((acc, site) => {
    acc[site.dateUncertainty] = (acc[site.dateUncertainty] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          Heritage Coverage &amp; Verification Reports
        </h2>
        <p className="text-sm text-ink-muted">
          Summary of published sites across Unguja (3 regions) and Pemba (2 regions).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm">
          <h3 className="font-editorial text-xl font-medium text-charcoal">
            Sites by Official Region
          </h3>
          <div className="mt-4 space-y-3">
            {ALL_REGIONS.map((reg) => {
              const count = HISTORICAL_SITES.filter((s) => s.regionId === reg.id).length;
              const percent = Math.round((count / Math.max(HISTORICAL_SITES.length, 1)) * 100);
              return (
                <div key={reg.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-charcoal">
                      {reg.name} ({reg.islandName})
                    </span>
                    <span className="text-olive">{count} sites</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-tinted">
                    <div
                      className="h-full rounded-full bg-heritage"
                      style={{ width: `${Math.max(percent, 6)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm">
          <h3 className="font-editorial text-xl font-medium text-charcoal">
            Date Verification Breakdown
          </h3>
          <div className="mt-4 space-y-3 text-sm">
            {Object.entries(certaintyCounts).map(([label, count]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-xl bg-ivory px-4 py-3"
              >
                <span className="capitalize font-medium text-charcoal">{label}</span>
                <span className="rounded-full bg-surface-tinted px-3 py-0.5 text-xs font-semibold text-heritage">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
