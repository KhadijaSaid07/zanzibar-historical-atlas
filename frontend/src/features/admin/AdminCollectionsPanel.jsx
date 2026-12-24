import { useEffect, useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { ARCHIVE_ITEMS, ARCHIVE_MATERIAL_TYPES } from '../../data/archivesData';
import { HISTORICAL_EVENTS } from '../../data/eventsData';
import { PERSONALITIES, PERSONALITY_CATEGORIES } from '../../data/personalitiesData';
import { ISLANDS, getRegionsByIsland } from '../../data/regions';
import { apiClient, USE_BACKEND_API } from '../../services/api/apiClient';

/**
 * Live Admin manager for Personalities, Historical Events, and Digital Archives.
 */
export function AdminCollectionsPanel({ kind, onLog }) {
  const isPeople = kind === 'personalities';
  const isEvents = kind === 'events';
  const isArchives = kind === 'archives';

  const endpoint = isPeople
    ? '/admin/personalities'
    : isEvents
      ? '/admin/events'
      : '/admin/archives';

  const fallbackItems = isPeople
    ? PERSONALITIES
    : isEvents
      ? HISTORICAL_EVENTS
      : ARCHIVE_ITEMS;

  const [items, setItems] = useState(fallbackItems);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState(
    isPeople ? PERSONALITY_CATEGORIES[0] : ARCHIVE_MATERIAL_TYPES[0]
  );
  const [islandId, setIslandId] = useState('unguja');
  const [regionId, setRegionId] = useState('mjini-magharibi');
  const [dateDisplay, setDateDisplay] = useState('');
  const [details, setDetails] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const regions = getRegionsByIsland(islandId);

  useEffect(() => {
    setItems(fallbackItems);
    setMessage('');
    setError('');
    if (!USE_BACKEND_API) return;
    apiClient
      .get(endpoint)
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setItems(res.data);
        }
      })
      .catch(() => {
        // Keep fallback list if offline
      });
  }, [kind]);

  const handleIslandChange = (nextIsland) => {
    setIslandId(nextIsland);
    const nextRegions = getRegionsByIsland(nextIsland);
    setRegionId(nextRegions[0]?.id || '');
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!title.trim()) {
      setError('Title / Name is required.');
      return;
    }

    const slug = `${title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const regionObj = regions.find((r) => r.id === regionId);

    const payload = isPeople
      ? {
          slug,
          fullName: title.trim(),
          historicalRole: subtitle.trim(),
          category,
          biography: details.trim(),
          dateUncertainty: 'confirmed',
        }
      : isEvents
        ? {
            slug,
            title: title.trim(),
            dateDisplay: dateDisplay.trim() || 'Unknown',
            uncertaintyStatus: 'estimated',
            islandId,
            island: islandId === 'unguja' ? 'Unguja' : 'Pemba',
            regionId,
            region: regionObj?.name || '',
            detailedDescription: details.trim(),
          }
        : {
            title: title.trim(),
            materialType: category,
            creator: subtitle.trim() || 'Unknown',
            creationDate: dateDisplay.trim() || 'Unknown',
            islandId,
            regionId,
            licence: 'Public Domain',
            description: details.trim(),
          };

    if (USE_BACKEND_API) {
      try {
        const res = await apiClient.post(endpoint, payload);
        setItems((prev) => [res.data, ...prev]);
        setTitle('');
        setSubtitle('');
        setDateDisplay('');
        setDetails('');
        setMessage(`Saved "${title.trim()}" as Draft in PostgreSQL.`);
        if (onLog) onLog(`Created ${kind} draft`, title.trim());
        return;
      } catch (err) {
        setError(err.message || 'Could not save record.');
        return;
      }
    }

    setItems((prev) => [{ ...payload, id: Date.now(), published: false }, ...prev]);
    setTitle('');
    setSubtitle('');
    setDateDisplay('');
    setDetails('');
    setMessage(`Saved "${title.trim()}" as Draft.`);
  };

  const handlePublish = async (item) => {
    if (USE_BACKEND_API && typeof item.id === 'number') {
      try {
        const res = await apiClient.patch(`${endpoint}/${item.id}/publish`);
        setItems((prev) => prev.map((x) => (x.id === item.id ? res.data : x)));
        if (onLog) onLog(`Published ${kind}`, item.fullName || item.title);
        return;
      } catch {
        // Fallback below
      }
    }
    setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, published: true } : x)));
  };

  const heading = isPeople
    ? 'Historical Personalities'
    : isEvents
      ? 'Historical Events'
      : 'Digital Archives';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          {heading} ({items.length})
        </h2>
        <p className="text-sm text-ink-muted">
          Add new records as Draft and publish them to PostgreSQL once verified.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm"
      >
        <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
          <Plus className="h-5 w-5 text-gold" />
          <span>Add New Record</span>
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
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={isPeople ? 'Full Name' : 'Title'}
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          />

          {(isPeople || isArchives) && (
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder={isPeople ? 'Historical role' : 'Creator / Institution'}
              className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
            />
          )}

          {(isPeople || isArchives) && (
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
            >
              {(isPeople ? PERSONALITY_CATEGORIES : ARCHIVE_MATERIAL_TYPES).map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )}

          {(isEvents || isArchives) && (
            <input
              type="text"
              value={dateDisplay}
              onChange={(e) => setDateDisplay(e.target.value)}
              placeholder="Date or year (e.g., 1907)"
              className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
            />
          )}

          {(isEvents || isArchives) && (
            <>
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
            </>
          )}
        </div>

        <textarea
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Clear historical description or biography..."
          className="w-full rounded-xl border border-border-strong bg-ivory p-3.5 text-sm text-charcoal"
        />

        <Button type="submit" variant="primary" size="sm" icon={Plus} iconPosition="left">
          Save Draft
        </Button>
      </form>

      <div className="overflow-x-auto rounded-[24px] bg-soft-white ring-1 ring-border-warm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-warm bg-ivory text-xs uppercase text-olive">
            <tr>
              <th className="px-5 py-3">Title / Name</th>
              <th className="px-5 py-3">Details</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-warm">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-5 py-3 font-medium text-charcoal">
                  {item.fullName || item.title}
                </td>
                <td className="px-5 py-3 text-xs text-ink-muted">
                  {item.historicalRole || item.dateDisplay || item.materialType || '-'}
                </td>
                <td className="px-5 py-3">
                  {item.published === false ? (
                    <button
                      type="button"
                      onClick={() => handlePublish(item)}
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
