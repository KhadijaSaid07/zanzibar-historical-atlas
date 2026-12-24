import { useEffect, useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { HISTORICAL_SITES, SITE_CATEGORIES } from '../../data/historicalSites';
import { ISLANDS, getRegionsByIsland } from '../../data/regions';
import { apiClient, USE_BACKEND_API } from '../../services/api/apiClient';

/**
 * Live Admin Historical Sites manager: create draft sites and publish them to PostgreSQL.
 */
export function AdminSitesPanel({ onLog }) {
  const [sites, setSites] = useState(HISTORICAL_SITES);
  const [name, setName] = useState('');
  const [islandId, setIslandId] = useState('unguja');
  const [regionId, setRegionId] = useState('mjini-magharibi');
  const [category, setCategory] = useState(SITE_CATEGORIES[0]);
  const [dateDisplay, setDateDisplay] = useState('');
  const [dateUncertainty, setDateUncertainty] = useState('estimated');
  const [shortDescription, setShortDescription] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const regions = getRegionsByIsland(islandId);

  useEffect(() => {
    if (!USE_BACKEND_API) return;
    apiClient
      .get('/admin/historical-sites')
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setSites(res.data);
        }
      })
      .catch(() => {
        // Keep local list if backend is offline
      });
  }, []);

  const handleIslandChange = (nextIsland) => {
    setIslandId(nextIsland);
    const nextRegions = getRegionsByIsland(nextIsland);
    setRegionId(nextRegions[0]?.id || '');
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!name.trim() || !shortDescription.trim()) {
      setError('Site name and short description are required.');
      return;
    }

    const regionObj = regions.find((r) => r.id === regionId);
    const slug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const payload = {
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      islandId,
      island: islandId === 'unguja' ? 'Unguja' : 'Pemba',
      regionId,
      region: regionObj?.name || '',
      category,
      dateDisplay: dateDisplay.trim() || 'Unknown',
      dateUncertainty,
      shortDescription: shortDescription.trim(),
    };

    if (USE_BACKEND_API) {
      try {
        const res = await apiClient.post('/admin/historical-sites', payload);
        setSites((prev) => [res.data, ...prev]);
        setName('');
        setDateDisplay('');
        setShortDescription('');
        setMessage(`Saved "${res.data.name}" as Draft in PostgreSQL.`);
        if (onLog) onLog('Created Historical Site (Draft)', res.data.name);
        return;
      } catch (err) {
        setError(err.message || 'Could not save site.');
        return;
      }
    }

    const localSite = { ...payload, id: Date.now(), published: false };
    setSites((prev) => [localSite, ...prev]);
    setName('');
    setDateDisplay('');
    setShortDescription('');
    setMessage(`Saved "${localSite.name}" as Draft.`);
  };

  const handlePublish = async (site) => {
    if (USE_BACKEND_API && typeof site.id === 'number') {
      try {
        const res = await apiClient.patch(`/admin/historical-sites/${site.id}/publish`);
        setSites((prev) => prev.map((s) => (s.id === site.id ? res.data : s)));
        if (onLog) onLog('Published Historical Site', site.name);
        return;
      } catch {
        // Fallback below
      }
    }
    setSites((prev) => prev.map((s) => (s.id === site.id ? { ...s, published: true } : s)));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          Historical Sites ({sites.length})
        </h2>
        <p className="text-sm text-ink-muted">
          Add new verified historical sites (saved as Draft first) and publish them to PostgreSQL.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm space-y-4"
      >
        <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
          <Plus className="h-5 w-5 text-gold" />
          <span>Add Historical Site</span>
        </h3>

        {error && (
          <p className="rounded-xl bg-terracotta/10 px-4 py-2.5 text-xs font-medium text-terracotta">
            {error}
          </p>
        )}
        {message && (
          <p className="rounded-xl bg-surface-tinted px-4 py-2.5 text-xs font-medium text-heritage">
            {message}
          </p>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Official site name"
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          />
          <select
            value={islandId}
            onChange={(e) => handleIslandChange(e.target.value)}
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          >
            {ISLANDS.map((i) => (
              <option key={i.id} value={i.id}>
                {i.name}
              </option>
            ))}
          </select>
          <select
            value={regionId}
            onChange={(e) => setRegionId(e.target.value)}
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          >
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          >
            {SITE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={dateDisplay}
            onChange={(e) => setDateDisplay(e.target.value)}
            placeholder="Date or period (e.g., 1883 or 15th c.)"
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          />
          <select
            value={dateUncertainty}
            onChange={(e) => setDateUncertainty(e.target.value)}
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          >
            <option value="confirmed">Confirmed</option>
            <option value="estimated">Estimated</option>
            <option value="disputed">Disputed</option>
            <option value="oral_tradition">Oral Tradition</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        <textarea
          rows={3}
          required
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
          placeholder="Clear, accurate historical description..."
          className="w-full rounded-xl border border-border-strong bg-ivory p-3.5 text-sm text-charcoal"
        />

        <Button type="submit" variant="primary" size="sm" icon={Plus} iconPosition="left">
          Save Draft Site
        </Button>
      </form>

      <div className="overflow-x-auto rounded-[24px] bg-soft-white ring-1 ring-border-warm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-warm bg-ivory text-xs uppercase text-olive">
            <tr>
              <th className="px-5 py-3">Site Name</th>
              <th className="px-5 py-3">Island / Region</th>
              <th className="px-5 py-3">Certainty</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-warm">
            {sites.map((s) => (
              <tr key={s.id}>
                <td className="px-5 py-3 font-medium text-charcoal">{s.name}</td>
                <td className="px-5 py-3 text-ink-muted">
                  {s.island} - {s.region}
                </td>
                <td className="px-5 py-3 text-xs uppercase text-heritage">
                  {s.dateUncertainty}
                </td>
                <td className="px-5 py-3">
                  {s.published === false ? (
                    <button
                      type="button"
                      onClick={() => handlePublish(s)}
                      className="inline-flex items-center gap-1 rounded-full bg-charcoal px-3 py-1 text-xs font-medium text-soft-white hover:bg-heritage cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Publish</span>
                    </button>
                  ) : (
                    <span className="rounded-full bg-surface-tinted px-2.5 py-0.5 text-xs font-medium text-heritage">
                      Published
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
