/* global React, useStore, DAY_LABELS_LONG, fmt, IconSparkle */

const { useState: sUseState, useEffect: sUseEffect, useMemo: sUseMemo } = React;

function SettingsPage() {
  const { settings, updateSettings } = useStore();
  const [draft, setDraft] = sUseState(structuredClone(settings));
  const [saving, setSaving] = sUseState(false);

  sUseEffect(() => { setDraft(structuredClone(settings)); }, [settings]);

  const split = sUseMemo(() => {
    const p = draft.defaults.default_protein_g * 4;
    const c = draft.defaults.default_carbs_g * 4;
    const f = draft.defaults.default_fat_g * 9;
    const total = p + c + f || 1;
    return { p: (p / total) * 100, c: (c / total) * 100, f: (f / total) * 100, totalKcal: p + c + f };
  }, [draft]);

  function setDefault(k, v) {
    setDraft((d) => ({ ...d, defaults: { ...d.defaults, [k]: v } }));
  }

  function getDayTarget(day) {
    const found = draft.per_day.find((d) => d.day_of_week === day);
    return found || { day_of_week: day, calories: null, protein_g: null, carbs_g: null, fat_g: null };
  }

  function setDayTarget(day, key, val) {
    setDraft((d) => {
      const list = [...d.per_day];
      const idx = list.findIndex((x) => x.day_of_week === day);
      const next = {
        ...(idx >= 0 ? list[idx] : { day_of_week: day, calories: null, protein_g: null, carbs_g: null, fat_g: null }),
        [key]: val,
      };
      if (idx >= 0) list[idx] = next; else list.push(next);
      return { ...d, per_day: list };
    });
  }

  function clearOverride(day) {
    setDraft((d) => ({ ...d, per_day: d.per_day.filter((x) => x.day_of_week !== day) }));
  }

  function copyDefaultsTo(day) {
    setDayTarget(day, 'calories', draft.defaults.default_calories);
    setDayTarget(day, 'protein_g', draft.defaults.default_protein_g);
    setDayTarget(day, 'carbs_g', draft.defaults.default_carbs_g);
    setDayTarget(day, 'fat_g', draft.defaults.default_fat_g);
  }

  function save() {
    setSaving(true);
    setTimeout(() => { updateSettings(draft); setSaving(false); }, 200);
  }

  return (
    <div style={{ maxWidth: 1080, paddingBottom: 80 }}>
      <div className="page-head">
        <div className="page-head-row">
          <div className="eyebrow">Settings · The dial</div>
        </div>
        <div className="title-block">
          <h1><span className="italic">Daily</span> targets</h1>
          <p className="sub">Set your defaults below, then override individual days for training, rest, or social.</p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="card" style={{ padding: 22 }}>
          <div className="flex between" style={{ alignItems: 'baseline', marginBottom: 14 }}>
            <h2 style={{ fontSize: 22 }}>Default daily targets</h2>
            <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>Applied to every day unless overridden</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            <TargetField
              label="Calories" unit="kcal" color="var(--ink)"
              value={draft.defaults.default_calories}
              onChange={(v) => setDefault('default_calories', v)}
            />
            <TargetField
              label="Protein" unit="g" color="var(--terracotta)"
              value={draft.defaults.default_protein_g}
              onChange={(v) => setDefault('default_protein_g', v)}
            />
            <TargetField
              label="Carbs" unit="g" color="var(--mustard)"
              value={draft.defaults.default_carbs_g}
              onChange={(v) => setDefault('default_carbs_g', v)}
            />
            <TargetField
              label="Fat" unit="g" color="var(--plum)"
              value={draft.defaults.default_fat_g}
              onChange={(v) => setDefault('default_fat_g', v)}
            />
          </div>
        </div>

        <div className="card split-card">
          <h3 style={{ fontSize: 18 }}>Macro split</h3>
          <p style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>Based on your defaults ({fmt(split.totalKcal, 0)} kcal)</p>
          <div className="bar-stack">
            <div style={{ background: 'var(--terracotta)', width: `${split.p}%`, height: '100%' }} />
            <div style={{ background: 'var(--mustard)', width: `${split.c}%`, height: '100%' }} />
            <div style={{ background: 'var(--plum)', width: `${split.f}%`, height: '100%' }} />
          </div>
          <div style={{ marginTop: 12 }}>
            <SplitRow color="var(--terracotta)" label="Protein" pct={split.p} grams={draft.defaults.default_protein_g} />
            <SplitRow color="var(--mustard)" label="Carbs" pct={split.c} grams={draft.defaults.default_carbs_g} />
            <SplitRow color="var(--plum)" label="Fat" pct={split.f} grams={draft.defaults.default_fat_g} />
          </div>
        </div>
      </div>

      <div className="overrides">
        <div className="o-head">
          <h2 style={{ fontSize: 22 }}>Per-day overrides</h2>
          <p style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Leave fields blank to inherit defaults. Training days lean higher-carb; rest days a touch lower-cal.</p>
        </div>
        <div className="o-row header">
          <div>Day</div>
          <div>Calories</div>
          <div>Protein g</div>
          <div>Carbs g</div>
          <div>Fat g</div>
          <div />
        </div>
        {Array.from({ length: 7 }).map((_, day) => {
          const t = getDayTarget(day);
          const has = t.calories != null || t.protein_g != null || t.carbs_g != null || t.fat_g != null;
          return (
            <div key={day} className={'o-row' + (has ? ' has-override' : '')}>
              <div className={'day-cell' + (has ? ' has-override' : '')}>
                <span className="dot" />
                {DAY_LABELS_LONG[day]}
                {has && <span className="tag">Override</span>}
              </div>
              <OverrideInput value={t.calories} placeholder={fmt(draft.defaults.default_calories, 0)} onChange={(v) => setDayTarget(day, 'calories', v)} />
              <OverrideInput value={t.protein_g} placeholder={fmt(draft.defaults.default_protein_g, 0)} onChange={(v) => setDayTarget(day, 'protein_g', v)} />
              <OverrideInput value={t.carbs_g} placeholder={fmt(draft.defaults.default_carbs_g, 0)} onChange={(v) => setDayTarget(day, 'carbs_g', v)} />
              <OverrideInput value={t.fat_g} placeholder={fmt(draft.defaults.default_fat_g, 0)} onChange={(v) => setDayTarget(day, 'fat_g', v)} />
              {has ? (
                <button className="btn btn-ghost btn-sm" onClick={() => clearOverride(day)}>Clear</button>
              ) : (
                <button className="btn btn-ghost btn-sm" style={{ color: 'var(--terracotta-2)' }} onClick={() => copyDefaultsTo(day)}>Override</button>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ position: 'sticky', bottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginTop: 22 }}>
        <div className="tip-bar">
          <span className="ic"><IconSparkle size={14} /></span>
          <span>Higher-carb days fuel training; rest days can lean slightly lower-cal.</span>
        </div>
        <button className="btn btn-primary btn-lg" onClick={save} disabled={saving}>
          {saving ? 'Saving…' : 'Save settings'}
        </button>
      </div>
    </div>
  );
}

function TargetField({ label, unit, color, value, onChange }) {
  return (
    <div className="target-field">
      <div className="lbl">
        <span className="dot" style={{ background: color }} />
        {label}
      </div>
      <div className="val-row">
        <input type="number" min={0} value={value} onChange={(e) => onChange(Number(e.target.value) || 0)} />
        <span className="u">{unit}</span>
      </div>
    </div>
  );
}

function OverrideInput({ value, placeholder, onChange }) {
  return (
    <input
      type="number" min={0}
      className="input num sm"
      value={value == null ? '' : value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
    />
  );
}

function SplitRow({ color, label, pct, grams }) {
  return (
    <div className="row-line">
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
        <span style={{ fontWeight: 600 }}>{label}</span>
      </span>
      <span className="num" style={{ color: 'var(--ink-3)' }}>
        <span style={{ color: 'var(--ink)', fontWeight: 700 }}>{fmt(pct, 0)}%</span>
        <span style={{ margin: '0 6px', color: 'var(--muted-2)' }}>·</span>
        <span>{fmt(grams, 0)} g</span>
      </span>
    </div>
  );
}

window.SettingsPage = SettingsPage;
