/* global React, useStore, useDroppable, useDraggable, FoodIllustration, IconClose, IconPlus, IconClock, IconCopy, IconTrash, IconArrowRight, IconChevronLeft, IconChevronRight, IconToday, IconSparkle, Ring, MacroBar, MealChip, LibraryRail, WeekNav, MACRO_COLORS, fmt, formatWeekRange, addDays, DAY_LABELS_SHORT, DAY_LABELS_LONG */

const { useMemo: pUseMemo, useState: pUseState, useEffect: pUseEffect, useRef: pUseRef } = React;

// ============================================================
// PLANNER PAGE — editorial timeline + Today focus
// ============================================================

function PlannerPage({ onOpenEditor }) {
  const store = useStore();
  const { weekStart, isLiveWeek, todayDow, planned, dayTotals, targetFor, weekTotals, removePlannedAt, copyDayToDay } = store;
  const totals = weekTotals();
  const drag = useDrag();
  const [copyMode, setCopyMode] = pUseState(null); // { sourceDay: number } | null

  pUseEffect(() => {
    // Drag a planned item off a day to remove it
    drag.setMissHandler((d) => {
      if (d.type === 'planned' && d.payload && typeof d.payload._idx === 'number') {
        removePlannedAt(d.payload._idx);
      }
    });
    return () => drag.setMissHandler(null);
  }, [removePlannedAt, drag.setMissHandler]);

  pUseEffect(() => {
    if (!copyMode) return;
    const onKey = (e) => { if (e.key === 'Escape') setCopyMode(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [copyMode]);

  const startCopy = (day) => setCopyMode({ sourceDay: day });
  const cancelCopy = () => setCopyMode(null);
  const completeCopy = (toDay) => {
    if (copyMode && copyMode.sourceDay !== toDay) {
      copyDayToDay(copyMode.sourceDay, toDay);
    }
    setCopyMode(null);
  };

  return (
    <div>
      {copyMode && (
        <div className="copy-banner" role="status">
          <span className="label">Copy mode</span>
          <span className="name">
            Copying <span style={{ fontStyle: 'normal', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', fontFamily: 'Geist', fontSize: 12, marginLeft: 4 }}>{DAY_LABELS_LONG[copyMode.sourceDay]}</span>
          </span>
          <span className="hint">Click a day to copy meals into it · Esc to cancel</span>
          <button type="button" onClick={cancelCopy}>Cancel</button>
        </div>
      )}
      <div className="page-head">
        <div className="page-head-row">
          <div className="eyebrow">The Week of</div>
          <WeekNav />
        </div>
        <div className="title-block">
          <h1>
            {formatWeekRange(weekStart)} <span className="italic">·</span>
          </h1>
          <p className="sub">Plan your days. Drag from the cookbook on the right onto any day. The header tracks your balance for the week.</p>
        </div>
      </div>

      {/* Week balance ribbon */}
      <WeekBalance t={totals} />

      <div className="planner-grid">
        <div>
          {/* Today focus, if the live week */}
          {isLiveWeek && (
            <TodayHero
              day={todayDow}
              copyMode={copyMode}
              onStartCopy={startCopy}
              onCompleteCopy={completeCopy}
              onCancelCopy={cancelCopy}
            />
          )}

          {/* Timeline of remaining (or all) days */}
          <Timeline
            excludeDay={isLiveWeek ? todayDow : -1}
            copyMode={copyMode}
            onStartCopy={startCopy}
            onCompleteCopy={completeCopy}
            onCancelCopy={cancelCopy}
          />
        </div>

        <LibraryRail onNewMeal={() => onOpenEditor(null)} />
      </div>
    </div>
  );
}

// ============================================================
// WEEK BALANCE
// ============================================================

function WeekBalance({ t }) {
  const dayCount = 7;
  const items = [
    { label: 'Calories', cur: t.cal, tgt: t.tcal, color: MACRO_COLORS.cal },
    { label: 'Protein', cur: t.p, tgt: t.tp, color: MACRO_COLORS.protein },
    { label: 'Carbs', cur: t.c, tgt: t.tc, color: MACRO_COLORS.carbs },
    { label: 'Fat', cur: t.f, tgt: t.tf, color: MACRO_COLORS.fat },
  ];

  // Balance score: how close each macro is to target, averaged. 1 = perfect, lower = off.
  const score = pUseMemo(() => {
    if (t.tcal === 0) return 0;
    const calPct = t.cal / t.tcal;
    const pPct = t.tp ? t.p / t.tp : 0;
    const cPct = t.tc ? t.c / t.tc : 0;
    const fPct = t.tf ? t.f / t.tf : 0;
    const dev = (
      Math.abs(1 - calPct) +
      Math.abs(1 - pPct) * 0.7 +
      Math.abs(1 - cPct) * 0.7 +
      Math.abs(1 - fPct) * 0.7
    ) / 3.1;
    return Math.max(0, Math.min(1, 1 - dev));
  }, [t]);

  let scoreLabel = 'building';
  if (score >= 0.92) scoreLabel = 'pristine';
  else if (score >= 0.82) scoreLabel = 'balanced';
  else if (score >= 0.65) scoreLabel = 'close';
  else if (score >= 0.4) scoreLabel = 'rough';

  // ±10% of target counts as "on plan". Otherwise: over or under by significant margin.
  const targetKcal = t.tcal || 1;
  const delta = t.cal - t.tcal;
  const pctDelta = delta / targetKcal;
  const onPlan = Math.abs(pctDelta) <= 0.10;
  const significantlyOver = pctDelta > 0.10;
  const tone = onPlan ? 'good' : significantlyOver ? 'over' : 'under';
  const toneLabel = onPlan ? 'on plan' : significantlyOver ? 'over' : 'deficit';

  return (
    <div className="balance">
      <div className="b-head">
        <div className="eyebrow">Week at a glance</div>
        <h2><span className="italic">Plate</span> the week</h2>
        <p>
          <span style={{ color: 'var(--ink-2)', fontWeight: 600 }}>{fmt(t.cal, 0)}</span> kcal planned ·{' '}
          avg <span style={{ color: 'var(--ink-2)', fontWeight: 600 }}>{fmt(t.cal / dayCount, 0)}</span> per day ·{' '}
          target {fmt(t.tcal / dayCount, 0)}
        </p>
      </div>
      {items.map((m) => {
        const pct = m.tgt > 0 ? Math.min(100, (m.cur / m.tgt) * 100) : 0;
        const over = m.cur > m.tgt && m.tgt > 0;
        return (
          <div className="balance-cell" key={m.label}>
            <div className="label">
              <span className="dot" style={{ background: m.color }} />
              {m.label}
            </div>
            <div className="num-line">
              <span className="v" style={over ? { color: 'var(--terracotta)' } : undefined}>{fmt(m.cur, 0)}</span>
              <span className="of">/ {fmt(m.tgt, 0)}{m.label === 'Calories' ? '' : 'g'}</span>
            </div>
            <div className="bar"><div style={{ width: `${pct}%`, background: over ? 'var(--terracotta)' : m.color }} /></div>
          </div>
        );
      })}
      <div className="b-right">
        <div className="eyebrow">Balance</div>
        <div className="score"><b className={'score-num tone-' + tone}>{Math.round(score * 100)}</b>%</div>
        <div className={'eyebrow tone-' + tone} style={{ letterSpacing: '0.22em' }}>{toneLabel}</div>
        <div
          className={'deficit-pill ' + tone}
          title="Net energy balance vs. target"
        >
          <div className="row">
            <span className="v">{t.cal > t.tcal ? '+' : '−'}{fmt(Math.abs(t.tcal - t.cal), 0)}</span>
            <span className="u">/ week</span>
          </div>
          <div className="row sub">
            <span className="v">{t.cal > t.tcal ? '+' : '−'}{fmt(Math.abs(t.tcal - t.cal) / 7, 0)}</span>
            <span className="u">/ day avg</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// TODAY HERO
// ============================================================

function TodayHero({ day }) {
  const { dateForDay, dayTotals, targetFor, plannedForDay, getMeal, removePlannedAt, addMealToDay, meals } = useStore();
  const date = dateForDay(day);
  const tt = dayTotals(day);
  const target = targetFor(day);
  const items = plannedForDay(day);

  const drop = useDroppable({
    id: `day-${day}`,
    accept: ['library', 'planned'],
    onDrop: (d) => {
      if (d.type === 'library') {
        const meal = meals.find((m) => m.id === d.payload.mealId);
        if (meal) addMealToDay(meal, day);
      } else if (d.type === 'planned') {
        const { _idx } = d.payload;
        const item = useStore.__store?.planned?.[_idx]; // no-op safety
        // movePlannedToDay handled via store
        if (typeof window.__movePlannedToDay === 'function') {
          window.__movePlannedToDay(_idx, day);
        }
      }
    },
  });

  const dateStr = date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  const calOver = tt.cal > target.cal && target.cal > 0;

  return (
    <div className="today-hero">
      <div className="today-hero-head">
        <div className="today-date">
          <span className="eyebrow-warm">Today · Focus</span>
          <div className="dateline"><span className="italic">{dateStr.split(',')[0]}</span>{dateStr.includes(',') ? `, ${dateStr.split(',').slice(1).join(',').trim()}` : ''}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>
            {items.length} meal{items.length === 1 ? '' : 's'} planned ·{' '}
            <span style={calOver ? { color: 'var(--terracotta-2)', fontWeight: 600 } : { color: 'var(--ink-2)', fontWeight: 600 }}>
              {fmt(Math.abs(target.cal - tt.cal), 0)} kcal {calOver ? 'over' : 'to goal'}
            </span>
          </div>
        </div>

        <div className="today-gauges-inline">
          <GaugeCell label="Calories" v={tt.cal} t={target.cal} color={MACRO_COLORS.cal} unit="" />
          <GaugeCell label="Protein" v={tt.p} t={target.p} color={MACRO_COLORS.protein} unit="g" />
          <GaugeCell label="Carbs" v={tt.c} t={target.c} color={MACRO_COLORS.carbs} unit="g" />
          <GaugeCell label="Fat" v={tt.f} t={target.f} color={MACRO_COLORS.fat} unit="g" />
        </div>
      </div>

      <div
        className={'today-meals' + (items.length === 0 ? ' empty' : '') + (drop.isOver ? ' drag-over' : '')}
        data-drop-id={`day-${day}`}
        style={items.length === 0 ? { border: '1.5px dashed var(--rule)', borderRadius: 'var(--r-md)', padding: 22, color: 'var(--ink-3)', fontStyle: 'italic', textAlign: 'center' } : undefined}
      >
        {items.length === 0
          ? (drop.isActive ? 'Drop a meal here' : 'No meals yet — drag from the library to begin today.')
          : items.map((p) => {
            const meal = getMeal(p.meal_id);
            if (!meal) return null;
            return (
              <PlannedMealChip
                key={p._idx + '_' + p.meal_id}
                meal={meal}
                idx={p._idx}
                large
                onRemove={() => removePlannedAt(p._idx)}
              />
            );
          })}
      </div>
    </div>
  );
}

function GaugeCell({ label, v, t, color, unit }) {
  const over = t > 0 && v > t;
  return (
    <div className="gauge">
      <Ring size={50} stroke={6} cur={v} tgt={t} color={color} over={over} />
      <div className="text">
        <span className="label" style={{ color }}>{label}</span>
        <span className="val" style={over ? { color: 'var(--terracotta)' } : undefined}>{fmt(v, 0)}<span style={{ fontSize: 11, color: 'var(--ink-3)', marginLeft: 3, fontWeight: 500, fontFamily: 'Geist' }}>{unit && unit}</span></span>
        <span className="of">of {fmt(t, 0)}{unit}</span>
      </div>
    </div>
  );
}

// ============================================================
// TIMELINE
// ============================================================

function Timeline({ excludeDay = -1, copyMode, onStartCopy, onCompleteCopy, onCancelCopy }) {
  const { isLiveWeek, todayDow } = useStore();
  const days = [0, 1, 2, 3, 4, 5, 6].filter((d) => d !== excludeDay);
  return (
    <div className="timeline">
      {days.map((d) => (
        <DayRow
          key={d}
          day={d}
          copyMode={copyMode}
          onStartCopy={onStartCopy}
          onCompleteCopy={onCompleteCopy}
          onCancelCopy={onCancelCopy}
        />
      ))}
    </div>
  );
}

function PlannedMealChip({ meal, idx, large, onRemove }) {
  const drag = useDraggable({
    type: 'planned',
    payload: { _idx: idx, mealId: meal.id },
    render: <div className="meal-chip large">
      <div className="thumb"><FoodIllustration meal={meal} /></div>
      <div className="body">
        <div className="name">{meal.name}</div>
        <div className="macros"><span className="kcal">{fmt(meal.per_serving_calories, 0)}</span><span>kcal</span></div>
      </div>
    </div>,
  });
  return (
    <div
      ref={drag.ref}
      onPointerDown={drag.onPointerDown}
      className={'meal-chip' + (large ? ' large' : '') + (drag.isDragging ? ' dragging' : '')}
    >
      <div className="thumb"><FoodIllustration meal={meal} /></div>
      <div className="body">
        <div className="name">{meal.name}</div>
        <div className="macros">
          <span className="kcal">{fmt(meal.per_serving_calories, 0)}</span>
          <span className="p">P{fmt(meal.per_serving_protein_g, 0)}</span>
          <span className="c">C{fmt(meal.per_serving_carbs_g, 0)}</span>
          <span className="f">F{fmt(meal.per_serving_fat_g, 0)}</span>
        </div>
      </div>
      {onRemove && (
        <button
          className="remove"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          aria-label="Remove"
        >
          <IconClose size={11} />
        </button>
      )}
    </div>
  );
}

function DayRow({ day, copyMode, onStartCopy, onCompleteCopy, onCancelCopy }) {
  const store = useStore();
  const {
    dateForDay, isTodayCol, isPastDay,
    plannedForDay, dayTotals, targetFor, meals,
    addMealToDay, movePlannedToDay, removePlannedAt, copyDayToDay, clearDay, getMeal,
  } = store;

  // Expose movePlannedToDay globally for the drag handler in TodayHero (a hack to avoid prop drilling)
  pUseEffect(() => { window.__movePlannedToDay = movePlannedToDay; }, [movePlannedToDay]);

  const date = dateForDay(day);
  const items = plannedForDay(day);
  const tt = dayTotals(day);
  const target = targetFor(day);
  const today = isTodayCol(day);
  const past = isPastDay(day);

  const drop = useDroppable({
    id: `day-${day}`,
    accept: ['library', 'planned'],
    onDrop: (d) => {
      if (d.type === 'library') {
        const meal = meals.find((m) => m.id === d.payload.mealId);
        if (meal) addMealToDay(meal, day);
      } else {
        movePlannedToDay(d.payload._idx, day);
      }
    },
  });

  const calPct = target.cal > 0 ? Math.min(100, (tt.cal / target.cal) * 100) : 0;
  const calOver = tt.cal > target.cal && target.cal > 0;

  const isCopySource = copyMode && copyMode.sourceDay === day;
  const isCopyTarget = copyMode && copyMode.sourceDay !== day;

  return (
    <div
      className={
        'day-row' +
        (today ? ' is-today' : '') +
        (past ? ' is-past' : '') +
        (isCopySource ? ' copy-source' : '') +
        (isCopyTarget ? ' copy-target' : '')
      }
      onClick={isCopyTarget ? () => onCompleteCopy(day) : undefined}
      role={isCopyTarget ? 'button' : undefined}
      title={isCopyTarget ? `Copy ${DAY_LABELS_SHORT[copyMode.sourceDay]} \u2192 ${DAY_LABELS_SHORT[day]}` : undefined}
    >
      <div className="day-rail">
        <div className={'dow' + (today ? ' today' : '')}>{DAY_LABELS_SHORT[day]}</div>
        <div className="date">{date.getDate()}</div>
        <div className="month">{date.toLocaleDateString(undefined, { month: 'short' })}</div>
        {today && !isCopySource && <div className="today-tag">Today</div>}
        {isCopySource && <div className="copy-source-tag">Copying</div>}
        {isCopyTarget && <div className="copy-target-hint">Paste here</div>}
      </div>

      <div
        className={'day-meals' + (items.length === 0 ? ' empty' : '') + (drop.isOver ? ' drag-over' : '')}
        data-drop-id={`day-${day}`}
      >
        {items.length === 0
          ? (drop.isActive ? 'Drop here' : 'Nothing planned — drag a meal in')
          : items.map((p) => {
            const meal = getMeal(p.meal_id);
            if (!meal) return null;
            return (
              <PlannedMealChip
                key={p._idx + '_' + p.meal_id}
                meal={meal}
                idx={p._idx}
                onRemove={() => removePlannedAt(p._idx)}
              />
            );
          })}
      </div>

      <div className="day-summary">
        <div className="kcal-row">
          <span className={'kcal' + (calOver ? ' over' : '')}>{fmt(tt.cal, 0)}</span>
          <span className="kcal-target">/ {fmt(target.cal, 0)} kcal</span>
        </div>
        <div className={'kcal-bar' + (calOver ? ' over' : '')}>
          <div style={{ width: `${calPct}%` }} />
        </div>
        <div className="macros">
          <MacroBar cur={tt.p} tgt={target.p} color={MACRO_COLORS.protein} label="P" />
          <MacroBar cur={tt.c} tgt={target.c} color={MACRO_COLORS.carbs} label="C" />
          <MacroBar cur={tt.f} tgt={target.f} color={MACRO_COLORS.fat} label="F" />
        </div>
        {items.length > 0 && (
          <div className="flex gap-1" style={{ marginTop: 4 }}>
            <button
              className={'icon-btn' + (isCopySource ? ' active' : '')}
              title={isCopySource ? 'Cancel copy' : 'Copy day to\u2026'}
              onClick={(e) => {
                e.stopPropagation();
                if (isCopySource) onCancelCopy();
                else onStartCopy(day);
              }}
              style={{ width: 26, height: 26 }}
            >
              <IconCopy size={12} />
            </button>
            <button
              className="icon-btn danger"
              title="Clear day"
              onClick={(e) => { e.stopPropagation(); clearDay(day); }}
              style={{ width: 26, height: 26 }}
            >
              <IconTrash size={12} />
            </button>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--ink-3)' }}>
              {items.length} meal{items.length !== 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

window.PlannerPage = PlannerPage;
