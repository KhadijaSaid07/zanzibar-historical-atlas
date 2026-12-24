import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { AUDIO_STORIES } from '../../data/audioStoriesData';
import { HISTORICAL_SITES } from '../../data/historicalSites';
import { VERIFIED_MEDIA } from '../../data/homeData';
import { THEN_AND_NOW_COMPARISONS } from '../../data/thenAndNowData';
import { TIMELINE_ENTRIES, TIMELINE_PERIODS } from '../../data/timelineData';

export function AdminMediaAndTimelinePanel({ section, onLog }) {
  const [periods, setPeriods] = useState(TIMELINE_PERIODS);
  const [periodName, setPeriodName] = useState('');
  const [periodSpan, setPeriodSpan] = useState('');
  const [siteTitle, setSiteTitle] = useState('Zanzibar Historical Atlas');
  const [whatsappNumber, setWhatsappNumber] = useState('+255 675 788 310');
  const [settingsSaved, setSettingsSaved] = useState(false);

  const handleAddPeriod = (e) => {
    e.preventDefault();
    if (!periodName.trim()) return;
    const next = {
      id: `period-${Date.now()}`,
      name: periodName.trim(),
      span: periodSpan.trim() || 'Period span',
      summary: 'Added by administrator.',
    };
    setPeriods((prev) => [...prev, next]);
    setPeriodName('');
    setPeriodSpan('');
    if (onLog) onLog('Added Timeline Period', next.name);
  };

  if (section === 'timeline') {
    return (
      <div className="space-y-6">
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          Timeline &amp; Historical Periods ({periods.length} periods, {TIMELINE_ENTRIES.length} entries)
        </h2>

        <form
          onSubmit={handleAddPeriod}
          className="flex flex-wrap items-center gap-3 rounded-[24px] bg-soft-white p-5 ring-1 ring-border-warm"
        >
          <input
            type="text"
            required
            value={periodName}
            onChange={(e) => setPeriodName(e.target.value)}
            placeholder="New historical period name"
            className="min-h-[42px] flex-1 min-w-[200px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          />
          <input
            type="text"
            value={periodSpan}
            onChange={(e) => setPeriodSpan(e.target.value)}
            placeholder="Span (e.g., 1964 - Present)"
            className="min-h-[42px] w-56 rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          />
          <Button type="submit" size="sm" icon={Plus} iconPosition="left">
            Add Period
          </Button>
        </form>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {periods.map((p) => (
            <div key={p.id} className="rounded-2xl bg-soft-white p-5 ring-1 ring-border-warm">
              <p className="text-xs font-semibold uppercase text-terracotta">{p.span}</p>
              <h3 className="mt-1 font-editorial text-xl text-charcoal">{p.name}</h3>
              <p className="mt-1.5 text-xs text-ink-muted">{p.summary}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'claims') {
    return (
      <div className="space-y-4">
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          Historical Claims &amp; Certainty Tracking
        </h2>
        <div className="overflow-x-auto rounded-[24px] bg-soft-white ring-1 ring-border-warm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-warm bg-ivory text-xs uppercase text-olive">
              <tr>
                <th className="px-5 py-3">Record</th>
                <th className="px-5 py-3">Date / Period Claim</th>
                <th className="px-5 py-3">Certainty Label</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-warm">
              {HISTORICAL_SITES.map((s) => (
                <tr key={s.id}>
                  <td className="px-5 py-3 font-medium text-charcoal">{s.name}</td>
                  <td className="px-5 py-3 text-ink-muted">{s.dateDisplay}</td>
                  <td className="px-5 py-3 text-xs font-semibold uppercase text-heritage">
                    {s.dateUncertainty}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === 'sources') {
    const allRefs = HISTORICAL_SITES.flatMap((s) =>
      s.references.map((r) => ({ ...r, siteName: s.name }))
    );
    return (
      <div className="space-y-4">
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          References &amp; Sources ({allRefs.length})
        </h2>
        <div className="space-y-3">
          {allRefs.map((ref, idx) => (
            <div key={idx} className="rounded-2xl bg-soft-white p-5 ring-1 ring-border-warm">
              <p className="text-xs font-semibold uppercase text-terracotta">
                {ref.type} - {ref.year}
              </p>
              <h3 className="mt-1 font-editorial text-lg text-charcoal">{ref.title}</h3>
              <p className="text-xs text-ink-muted">
                {ref.author} (Supports: {ref.siteName})
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'photographs') {
    const photos = Object.values(VERIFIED_MEDIA);
    return (
      <div className="space-y-4">
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          Verified Photographs ({photos.length})
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <div key={photo.src} className="overflow-hidden rounded-2xl bg-soft-white p-3 ring-1 ring-border-warm">
              <img src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full rounded-xl object-cover" />
              <p className="mt-2.5 font-medium text-sm text-charcoal">{photo.title}</p>
              <p className="text-xs text-olive">
                {photo.artist} ({photo.date}) - {photo.license}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'then-now') {
    return (
      <div className="space-y-4">
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          Then and Now Comparisons ({THEN_AND_NOW_COMPARISONS.length})
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {THEN_AND_NOW_COMPARISONS.map((pair) => (
            <div key={pair.id} className="rounded-2xl bg-soft-white p-5 ring-1 ring-border-warm">
              <p className="text-xs font-semibold uppercase text-terracotta">
                {pair.island} - {pair.region}
              </p>
              <h3 className="mt-1 font-editorial text-xl text-charcoal">{pair.title}</h3>
              <p className="mt-1 text-xs text-olive">
                {pair.thenDate} vs {pair.nowDate}
              </p>
              <p className="mt-2 text-xs text-ink-muted">{pair.usageRights}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'audio') {
    return (
      <div className="space-y-4">
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          Audio Stories ({AUDIO_STORIES.length})
        </h2>
        <div className="space-y-3">
          {AUDIO_STORIES.map((story) => (
            <div key={story.id} className="rounded-2xl bg-soft-white p-5 ring-1 ring-border-warm">
              <p className="text-xs text-terracotta font-semibold">
                {story.island} - {story.region}
              </p>
              <h3 className="mt-1 font-editorial text-xl text-charcoal">{story.title}</h3>
              <p className="mt-1 text-xs text-olive">{story.recordingStatus}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg space-y-4 rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm">
      <h2 className="font-editorial text-2xl font-medium text-charcoal">Platform Settings</h2>
      {settingsSaved && (
        <p className="rounded-xl bg-surface-tinted px-4 py-2 text-xs font-medium text-heritage">
          Settings saved.
        </p>
      )}
      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-olive">Platform Name</label>
          <input
            type="text"
            value={siteTitle}
            onChange={(e) => setSiteTitle(e.target.value)}
            className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-olive">Official WhatsApp Chat</label>
          <input
            type="text"
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          />
        </div>
        <Button
          size="sm"
          onClick={() => {
            setSettingsSaved(true);
            if (onLog) onLog('Updated Platform Settings', siteTitle);
          }}
        >
          Save Settings
        </Button>
      </div>
    </div>
  );
}
