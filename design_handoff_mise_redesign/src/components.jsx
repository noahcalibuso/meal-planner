/* global React, useStore, FoodIllustration, IconClose, IconSearch, IconChevronLeft, IconChevronRight, IconToday, IconPlus, IconClock, fmt, formatWeekRange, IconChef, IconSparkle, DAY_LABELS_SHORT, IconCart, IconList, IconCalendar, IconSettings, IconBowl, IconCheck, computeBatchBadge */
// (hook helpers already destructured in store.jsx — reuse the same globals)

// ============================================================
// DRAG & DROP — custom, pointer-based
// ============================================================
// API: each draggable element registers itself; on pointer-down it captures and
// the global Drag layer tracks position, computes the hovered drop target by
// elementsFromPoint, and on release fires onDrop on the matched target.
// ============================================================

const DragContext = React.createContext(null);

function DragProvider({ children }) {
  const [drag, setDrag] = useState(null);
  const dropTargetsRef = useRef(new Map());
  const [hoverId, setHoverId] = useState(null);
  const onMissRef = useRef(null);

  const registerTarget = useCallback((id, info) => {
    dropTargetsRef.current.set(id, info);
    return () => dropTargetsRef.current.delete(id);
  }, []);

  const setMissHandler = useCallback((handler) => {
    onMissRef.current = handler;
  }, []);

  function startDrag({ type, payload, render, e, sourceEl }) {
    const rect = sourceEl?.getBoundingClientRect();
    setDrag({
      type, payload, render,
      x: e.clientX, y: e.clientY,
      offX: rect ? e.clientX - rect.left : 0,
      offY: rect ? e.clientY - rect.top : 0,
      w: rect ? rect.width : 200,
      h: rect ? rect.height : 80,
    });
  }

  useEffect(() => {
    if (!drag) return;
    function onMove(ev) {
      setDrag((d) => d ? { ...d, x: ev.clientX, y: ev.clientY } : d);
      // hit-test drop targets
      const els = document.elementsFromPoint(ev.clientX, ev.clientY);
      let foundId = null;
      for (const el of els) {
        const id = el.getAttribute('data-drop-id');
        if (id) { foundId = id; break; }
      }
      setHoverId(foundId);
    }
    function onUp(ev) {
      const els = document.elementsFromPoint(ev.clientX, ev.clientY);
      let foundId = null;
      for (const el of els) {
        const id = el.getAttribute('data-drop-id');
        if (id) { foundId = id; break; }
      }
      let handled = false;
      if (foundId) {
        const t = dropTargetsRef.current.get(foundId);
        if (t && t.onDrop) {
          t.onDrop(drag);
          handled = true;
        }
      }
      // Missed drop — fire fallback (e.g. remove planned item)
      if (!handled && onMissRef.current) {
        onMissRef.current(drag);
      }
      setDrag(null);
      setHoverId(null);
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [drag]);

  // Determine if this drag would result in a removal:
  // dragging a planned item AND either no hover OR hovering somewhere
  // other than a valid day-N target.
  const wouldRemove = drag && drag.type === 'planned' && !(hoverId && hoverId.startsWith('day-'));

  return (
    <DragContext.Provider value={{ drag, hoverId, startDrag, registerTarget, setMissHandler, wouldRemove }}>
      {children}
      {drag && (
        <div
          style={{
            position: 'fixed',
            left: drag.x - drag.offX,
            top: drag.y - drag.offY,
            width: drag.w,
            zIndex: 100,
            pointerEvents: 'none',
            transform: 'rotate(-2deg)',
            filter: 'drop-shadow(0 18px 28px rgba(20,15,10,0.18))',
            opacity: 0.97,
          }}
        >
          <div style={{ position: 'relative' }}>
            {drag.render}
            {wouldRemove && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(178, 61, 84, 0.18)',
                  borderRadius: 'var(--r-md)',
                  border: '2px solid var(--rose)',
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
          {wouldRemove && (
            <div
              style={{
                position: 'absolute',
                top: -14,
                right: -14,
                width: 36, height: 36,
                background: 'var(--rose)',
                color: '#fff',
                borderRadius: '50%',
                display: 'grid', placeItems: 'center',
                boxShadow: '0 6px 18px rgba(178,61,84,0.4)',
                animation: 'pulse 1.6s ease-in-out infinite',
              }}
            >
              <IconTrash size={16} />
            </div>
          )}
        </div>
      )}
      {/* Floating banner near cursor when a remove is staged */}
      {drag && wouldRemove && (
        <div
          style={{
            position: 'fixed',
            left: drag.x + 24,
            top: drag.y + 18,
            zIndex: 101,
            pointerEvents: 'none',
            background: 'var(--rose)',
            color: '#fff',
            padding: '7px 14px',
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.04em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            boxShadow: '0 10px 28px rgba(178,61,84,0.35)',
            whiteSpace: 'nowrap',
          }}
        >
          <IconTrash size={12} />
          Release to remove
        </div>
      )}
    </DragContext.Provider>
  );
}

function useDrag() {
  return React.useContext(DragContext);
}

function useDraggable({ type, payload, render }) {
  const { startDrag, drag } = useDrag();
  const ref = useRef(null);
  const isMine = drag && drag.payload && payload &&
    JSON.stringify(drag.payload) === JSON.stringify(payload);
  function onPointerDown(e) {
    if (e.button !== 0) return;
    // Don't trigger drag on interactive children
    if (e.target.closest('button, input, select, textarea, a')) return;
    e.preventDefault();
    startDrag({ type, payload, render, e, sourceEl: ref.current });
  }
  return { ref, onPointerDown, isDragging: !!isMine };
}

function useDroppable({ id, onDrop, accept }) {
  const { registerTarget, drag, hoverId } = useDrag();
  const isOver = hoverId === id && drag && (!accept || accept.includes(drag.type));
  const isActive = !!drag && (!accept || accept.includes(drag.type));
  useEffect(() => {
    return registerTarget(id, {
      onDrop: (d) => {
        if (accept && !accept.includes(d.type)) return;
        onDrop(d);
      },
      kind: accept,
    });
  }, [id, onDrop, accept, registerTarget]);
  return { isOver, isActive };
}

// ============================================================
// Macro split helpers
// ============================================================

const MACRO_COLORS = {
  cal: 'var(--ink)',
  protein: 'var(--terracotta)',
  carbs: 'var(--mustard)',
  fat: 'var(--plum)',
};

function Dot({ color, size = 7 }) {
  return <span style={{ width: size, height: size, borderRadius: '50%', background: color, display: 'inline-block', flexShrink: 0 }} />;
}

function MacroBar({ cur, tgt, color, label }) {
  const pct = tgt > 0 ? Math.min(100, (cur / tgt) * 100) : 0;
  const over = tgt > 0 && cur > tgt;
  return (
    <div className="macro-mini">
      <div className="row">
        <span className="lbl" style={{ color }}>{label}</span>
        <span className={'v' + (over ? ' over' : '')}>{fmt(cur, 0)}<span style={{ color: 'var(--muted)' }}>/{fmt(tgt, 0)}</span></span>
      </div>
      <div className="bar"><div style={{ width: `${pct}%`, background: over ? 'var(--terracotta)' : color }} /></div>
    </div>
  );
}

function Ring({ size = 44, stroke = 5, cur = 0, tgt = 1, color = 'var(--ink)', over = false }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = tgt > 0 ? Math.min(1, cur / tgt) : 0;
  const dash = c * pct;
  const finalColor = over ? 'var(--terracotta)' : color;
  return (
    <svg width={size} height={size} className="ring">
      <circle cx={size/2} cy={size/2} r={r} stroke="rgba(26,20,13,0.08)" strokeWidth={stroke} fill="none" />
      <circle
        cx={size/2} cy={size/2} r={r}
        stroke={finalColor} strokeWidth={stroke} fill="none"
        strokeDasharray={`${dash} ${c}`} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}
        style={{ transition: 'stroke-dasharray 300ms ease, stroke 200ms ease' }}
      />
    </svg>
  );
}

// ============================================================
// Modal
// ============================================================

function Modal({ open, onClose, children, eyebrow, title, footer, maxWidth = 1180 }) {
  useEffect(() => {
    if (!open) return;
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" style={{ maxWidth }}>
        <div className="modal-head">
          <div>
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            <h2>{title}</h2>
          </div>
          <button className="icon-btn close" onClick={onClose} aria-label="Close"><IconClose size={16} /></button>
        </div>
        <div className="modal-body scroll">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

// ============================================================
// Toaster
// ============================================================

function Toaster() {
  const { toasts } = useStore();
  return (
    <div className="toast-wrap">
      {toasts.map((t) => <div key={t.id} className="toast">{t.msg}</div>)}
    </div>
  );
}

// ============================================================
// Layout shell
// ============================================================

function Shell({ children }) {
  const { route, setRoute, weekStart, isLiveWeek, planned } = useStore();
  const NAV = [
    { id: 'planner', label: 'Planner', icon: IconCalendar },
    { id: 'library', label: 'Cookbook', icon: IconBowl },
    { id: 'outputs', label: 'Kitchen', icon: IconList },
  ];

  // Week status relative to today
  const liveStart = (() => {
    const d = new Date();
    const day = d.getDay();
    const diff = (day + 6) % 7;
    d.setDate(d.getDate() - diff);
    d.setHours(0, 0, 0, 0);
    return d;
  })();
  const hasPlan = planned.length > 0;
  let status;
  if (weekStart < liveStart) {
    status = { label: 'Completed', tone: 'past' };
  } else if (isLiveWeek) {
    status = hasPlan
      ? { label: 'This week', tone: 'live' }
      : { label: 'To plan', tone: 'empty' };
  } else {
    status = hasPlan
      ? { label: 'Planned ahead', tone: 'future' }
      : { label: 'To be planned', tone: 'empty' };
  }
  return (
    <div className="shell">
      <header className="masthead">
        <div className="masthead-inner">
          <div className="brand" onClick={() => setRoute('planner')}>
            <div className="brand-mark">M</div>
            <div className="brand-words">
              <span className="name">Mise</span>
              <span className="tag">Weekly Meal Planner</span>
            </div>
          </div>
          <nav className="nav-pill">
            {NAV.map((n) => (
              <a
                key={n.id}
                className={route === n.id ? 'active' : ''}
                onClick={() => setRoute(n.id)}
              >
                <n.icon size={14} />
                {n.label}
              </a>
            ))}
          </nav>
          <div className="shell-right">
            <div className={'iss status-' + status.tone}>
              <span className="vol">Vol. {weekStart.getFullYear() - 2024} · No. {Math.ceil((Math.floor((weekStart - new Date(weekStart.getFullYear(), 0, 1)) / 86400000) + 1) / 7)}</span>
              <span className="status-line">
                <span className="status-dot" />
                {status.label}
              </span>
            </div>
            <span style={{ width: 1, height: 28, background: 'var(--rule)' }} />
            <button
              className={'icon-btn settings-btn' + (route === 'settings' ? ' active' : '')}
              onClick={() => setRoute('settings')}
              aria-label="Settings"
              title="Settings"
            >
              <IconSettings size={17} />
            </button>
          </div>
        </div>
      </header>
      <main className="main">{children}</main>
      <Toaster />
    </div>
  );
}

// ============================================================
// Week navigator (used on Planner + Outputs)
// ============================================================

function WeekNav({ extra }) {
  const { weekStart, jumpWeek, jumpToToday, isLiveWeek } = useStore();
  return (
    <div className="flex center gap-2">
      <button className="icon-btn" onClick={() => jumpWeek(-1)} aria-label="Previous week"><IconChevronLeft size={16} /></button>
      <button className="btn btn-outline btn-sm" onClick={jumpToToday} disabled={isLiveWeek}>
        <IconToday size={14} /> This week
      </button>
      <button className="icon-btn" onClick={() => jumpWeek(1)} aria-label="Next week"><IconChevronRight size={16} /></button>
      {extra}
    </div>
  );
}

// ============================================================
// Meal chips (used in planner + library rail)
// ============================================================

function MealChip({ meal, large, onRemove, draggable, dragType = 'planned', dragPayload }) {
  const drag = useDraggable({
    type: dragType,
    payload: dragPayload,
    render: <div className="meal-chip large" style={{ background: 'var(--card)' }}>
      <div className="thumb"><FoodIllustration meal={meal} /></div>
      <div className="body">
        <div className="name">{meal.name}</div>
        <div className="macros">
          <span className="kcal">{fmt(meal.per_serving_calories, 0)}</span>
          <span style={{ color: 'var(--muted)' }}>kcal</span>
        </div>
      </div>
    </div>,
  });
  return (
    <div
      ref={draggable ? drag.ref : null}
      onPointerDown={draggable ? drag.onPointerDown : undefined}
      className={'meal-chip' + (large ? ' large' : '') + (drag.isDragging ? ' dragging' : '')}
    >
      <div className="thumb">
        <FoodIllustration meal={meal} />
      </div>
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

// ============================================================
// Faceted filters
// ============================================================

const FACETS = [
  { id: 'protein', label: 'Protein', tags: ['chicken', 'beef', 'salmon', 'fish', 'shrimp', 'turkey', 'tofu', 'eggs', 'pork', 'vegetarian'] },
  { id: 'cuisine', label: 'Cuisine', tags: ['asian', 'thai', 'mediterranean', 'italian', 'mexican', 'indian', 'american', 'greek', 'argentinian', 'french', 'korean', 'japanese', 'tex-mex'] },
  { id: 'method',  label: 'Method',  tags: ['oven', 'stovetop', 'slow-cooker', 'grill', 'no-cook', 'instant-pot', 'air-fryer'] },
  { id: 'style',   label: 'Style',   tags: ['high-protein', 'quick', 'meal-prep', 'fresh', 'comfort', 'spicy', 'weekend-project', 'light', 'vegan'] },
];

function buildFacetIndex(meals) {
  // For each facet, return the subset of its tags that actually appear in the library, ordered.
  const present = new Set();
  meals.forEach((m) => m.tags.forEach((t) => present.add(t)));
  return FACETS.map((f) => ({
    ...f,
    tags: f.tags.filter((t) => present.has(t)),
  })).filter((f) => f.tags.length > 0);
}

function applyFacetFilter(meal, active) {
  // active = { protein: Set, cuisine: Set, ... }
  for (const facetId of Object.keys(active)) {
    const sel = active[facetId];
    if (!sel || sel.size === 0) continue;
    // meal must have AT LEAST ONE matching tag in this facet
    const hit = meal.tags.some((t) => sel.has(t));
    if (!hit) return false;
  }
  return true;
}

function FacetFilters({ meals, value, onChange, openAtMount = false }) {
  const facets = useMemo(() => buildFacetIndex(meals), [meals]);
  const [open, setOpen] = useState(openAtMount);

  const activeCount = Object.values(value).reduce((s, set) => s + (set?.size || 0), 0);

  function toggle(facetId, tag) {
    const current = value[facetId] ? new Set(value[facetId]) : new Set();
    if (current.has(tag)) current.delete(tag);
    else current.add(tag);
    const next = { ...value, [facetId]: current };
    onChange(next);
  }

  function clearAll() {
    onChange({});
  }

  const allActiveChips = facets.flatMap((f) =>
    Array.from(value[f.id] || []).map((t) => ({ facet: f.id, facetLabel: f.label, tag: t }))
  );

  return (
    <div className="facet-wrap">
      <div className="facet-toggle-row">
        <button
          className={'facet-toggle' + (open ? ' open' : '')}
          onClick={() => setOpen(!open)}
        >
          <IconList size={13} />
          Filters
          {activeCount > 0 && <span className="facet-count">{activeCount}</span>}
          <IconChevronRight size={12} style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 160ms ease' }} />
        </button>
        {activeCount > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={clearAll} style={{ padding: '4px 8px', fontSize: 11 }}>
            Clear
          </button>
        )}
      </div>

      {allActiveChips.length > 0 && (
        <div className="active-chip-row">
          {allActiveChips.map((c) => (
            <span key={`${c.facet}-${c.tag}`} className="chip active-chip" onClick={() => toggle(c.facet, c.tag)}>
              <span className="facet-tag">{c.facetLabel}</span>
              <span>{c.tag}</span>
              <span className="x"><IconClose size={9} /></span>
            </span>
          ))}
        </div>
      )}

      {open && (
        <div className="facet-panel">
          {facets.map((f) => (
            <div key={f.id} className="facet-group">
              <div className="facet-label">{f.label}</div>
              <div className="facet-chips">
                {f.tags.map((t) => {
                  const isOn = value[f.id]?.has(t);
                  return (
                    <button
                      key={t}
                      className={'chip' + (isOn ? ' active' : '')}
                      onClick={() => toggle(f.id, t)}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function meetsFacetFilter(meal, value) {
  return applyFacetFilter(meal, value);
}

Object.assign(window, { FacetFilters, FACETS, applyFacetFilter, meetsFacetFilter, buildFacetIndex });

// ============================================================
// Library rail (sidebar in planner)
// ============================================================

function LibraryCard({ meal, placed }) {
  const drag = useDraggable({
    type: 'library',
    payload: { mealId: meal.id },
    render: <div className="library-card" style={{ width: 280 }}>
      <div className="thumb"><FoodIllustration meal={meal} /></div>
      <div className="meta">
        <div className="name">{meal.name}</div>
        <div className="info">
          <span className="kcal">{fmt(meal.per_serving_calories, 0)}</span>
          <span>kcal</span>
        </div>
      </div>
      <div></div>
    </div>,
  });
  const badge = computeBatchBadge(placed, meal.serving_count);
  return (
    <div
      ref={drag.ref}
      onPointerDown={drag.onPointerDown}
      className={'library-card' + (drag.isDragging ? ' dragging' : '')}
    >
      <div className="thumb"><FoodIllustration meal={meal} /></div>
      <div className="meta">
        <div className="name">{meal.name}</div>
        <div className="info">
          <span className="kcal">{fmt(meal.per_serving_calories, 0)}</span>
          <span style={{ color: 'var(--ink-3)' }}>kcal</span>
          <span className="dot">·</span>
          <span style={{ color: 'var(--terracotta-2)', fontWeight: 700 }}>P{fmt(meal.per_serving_protein_g, 0)}</span>
          <span style={{ color: 'var(--mustard-2)', fontWeight: 700 }}>C{fmt(meal.per_serving_carbs_g, 0)}</span>
          <span style={{ color: 'var(--plum-2)', fontWeight: 700 }}>F{fmt(meal.per_serving_fat_g, 0)}</span>
        </div>
      </div>
      <div className="badge">
        {placed > 0 ? (
          <>
            <span className="pill active">{badge.remaining}/{meal.serving_count}</span>
            {badge.batchesStarted > 1 && <span className="batches">×{badge.batchesStarted}</span>}
          </>
        ) : (
          <span className="pill">{meal.serving_count}×</span>
        )}
      </div>
    </div>
  );
}

function LibraryRail({ onNewMeal }) {
  const { meals, placedCounts, removePlannedAt } = useStore();
  const [query, setQuery] = useState('');
  const [facetValue, setFacetValue] = useState({});
  const counts = placedCounts();

  const drop = useDroppable({
    id: 'library-rail',
    accept: ['planned'],
    onDrop: (d) => { removePlannedAt(d.payload._idx); },
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return meals.filter((m) => {
      if (!meetsFacetFilter(m, facetValue)) return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q)) ||
        m.ingredients.some((i) => i.name.toLowerCase().includes(q));
    });
  }, [meals, query, facetValue]);

  return (
    <aside
      className={'library-rail' + (drop.isOver ? ' drop-target' : '')}
      data-drop-id="library-rail"
    >
      <div className="lr-head">
        <div className="title-row">
          <div className="flex center gap-2">
            <h3>Cookbook</h3>
            <span className="count">{filtered.length} of {meals.length}</span>
          </div>
          <button className="btn btn-outline btn-sm" onClick={onNewMeal} style={{ padding: '4px 10px' }}>
            <IconPlus size={12} /> New
          </button>
        </div>
        <div className="search-wrap">
          <IconSearch size={14} className="ic" />
          <input
            className="input sm"
            placeholder="Search meals or ingredients…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <FacetFilters meals={meals} value={facetValue} onChange={setFacetValue} />
        {drop.isActive && (
          <div style={{ fontSize: 11, color: 'var(--terracotta-2)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <IconClose size={10} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            Drop to remove from plan
          </div>
        )}
      </div>
      <div className="library-list scroll">
        {filtered.length === 0 && <div className="library-empty">No meals match.</div>}
        {filtered.map((m) => (
          <LibraryCard key={m.id} meal={m} placed={counts.get(m.id) || 0} />
        ))}
      </div>
    </aside>
  );
}

Object.assign(window, {
  DragProvider, useDrag, useDraggable, useDroppable,
  Modal, Toaster, Shell, WeekNav,
  MealChip, LibraryRail, LibraryCard,
  Dot, MacroBar, Ring, MACRO_COLORS,
});
