/* global React, INITIAL_MEALS, DEFAULT_SETTINGS, INITIAL_WEEK_PLAN, WEEK_START, computeMealMacros, getStartOfWeek */

const { createContext, useContext, useState, useMemo, useCallback, useRef, useEffect } = React;

const StoreContext = createContext(null);

const DAY_LABELS_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAY_LABELS_LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function uid() { return Math.random().toString(36).slice(2, 10); }

function fmt(n, digits = 0) {
  if (!isFinite(n)) return '0';
  return n.toLocaleString(undefined, { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}

function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function fmtMonthDay(d) {
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
function formatWeekRange(startDate) {
  const end = addDays(startDate, 6);
  const sameMonth = startDate.getMonth() === end.getMonth();
  const sameYear = startDate.getFullYear() === end.getFullYear();
  if (sameMonth) return `${fmtMonthDay(startDate)}–${end.getDate()}, ${end.getFullYear()}`;
  if (sameYear) return `${fmtMonthDay(startDate)} – ${fmtMonthDay(end)}, ${end.getFullYear()}`;
  return `${fmtMonthDay(startDate)}, ${startDate.getFullYear()} – ${fmtMonthDay(end)}, ${end.getFullYear()}`;
}

function computeBatchBadge(timesPlaced, servingCount) {
  const sc = Math.max(1, servingCount || 1);
  if (timesPlaced <= 0) return { remaining: 0, batchesStarted: 0 };
  const batchesStarted = Math.ceil(timesPlaced / sc);
  return { remaining: batchesStarted * sc - timesPlaced, batchesStarted };
}

function StoreProvider({ children }) {
  const [meals, setMeals] = useState(INITIAL_MEALS);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [weekStart, setWeekStart] = useState(WEEK_START);
  // Keyed by ISO date of Monday — each week gets its own plan
  const [plansByWeek, setPlansByWeek] = useState(() => {
    const iso = (() => {
      const y = WEEK_START.getFullYear();
      const m = String(WEEK_START.getMonth() + 1).padStart(2, '0');
      const d = String(WEEK_START.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    })();
    return { [iso]: INITIAL_WEEK_PLAN };
  });
  const [toasts, setToasts] = useState([]);
  const [route, setRoute] = useState('planner');

  const weekKey = (() => {
    const y = weekStart.getFullYear();
    const m = String(weekStart.getMonth() + 1).padStart(2, '0');
    const d = String(weekStart.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  })();
  const planned = plansByWeek[weekKey] || [];
  function setPlanned(updater) {
    setPlansByWeek((prev) => {
      const cur = prev[weekKey] || [];
      const next = typeof updater === 'function' ? updater(cur) : updater;
      return { ...prev, [weekKey]: next };
    });
  }

  function notify(msg) {
    const id = uid();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2400);
  }

  function getMeal(id) {
    return meals.find((m) => m.id === id) || null;
  }

  function placedCounts() {
    const c = new Map();
    planned.forEach((p) => c.set(p.meal_id, (c.get(p.meal_id) || 0) + 1));
    return c;
  }

  function plannedForDay(day) {
    return planned
      .map((p, idx) => ({ ...p, _idx: idx }))
      .filter((p) => p.day_of_week === day);
  }

  function addMealToDay(meal, day) {
    setPlanned((prev) => {
      const dayItems = prev.filter((p) => p.day_of_week === day);
      const rest = prev.filter((p) => p.day_of_week !== day);
      const newItem = {
        meal_id: meal.id,
        day_of_week: day,
        position_in_day: dayItems.length,
        _uid: uid(),
      };
      const updated = [...dayItems, newItem].map((p, i) => ({ ...p, position_in_day: i }));
      return [...rest, ...updated];
    });
    notify(`Added ${meal.name} to ${DAY_LABELS_LONG[day]}`);
  }

  function removePlannedAt(srcIdx) {
    setPlanned((prev) => prev.filter((_, i) => i !== srcIdx));
  }

  function movePlannedToDay(srcIdx, day) {
    setPlanned((prev) => {
      const item = prev[srcIdx];
      if (!item || item.day_of_week === day) return prev;
      const withoutSrc = prev.filter((_, i) => i !== srcIdx);
      const dayItems = withoutSrc.filter((p) => p.day_of_week === day);
      const restItems = withoutSrc.filter((p) => p.day_of_week !== day);
      const moved = { ...item, day_of_week: day, position_in_day: dayItems.length };
      const updated = [...dayItems, moved].map((p, i) => ({ ...p, position_in_day: i }));
      return [...restItems, ...updated];
    });
  }

  function copyDayToDay(fromDay, toDay) {
    setPlanned((prev) => {
      const fromItems = prev.filter((p) => p.day_of_week === fromDay);
      const rest = prev.filter((p) => p.day_of_week !== toDay);
      const cloned = fromItems.map((p, i) => ({
        meal_id: p.meal_id,
        day_of_week: toDay,
        position_in_day: i,
        _uid: uid(),
      }));
      return [...rest, ...cloned];
    });
    notify(`Copied ${DAY_LABELS_LONG[fromDay]} to ${DAY_LABELS_LONG[toDay]}`);
  }

  function clearDay(day) {
    setPlanned((prev) => prev.filter((p) => p.day_of_week !== day));
  }

  function dayTotals(day) {
    const items = planned.filter((p) => p.day_of_week === day);
    let cal = 0, p = 0, c = 0, f = 0;
    items.forEach((pl) => {
      const m = getMeal(pl.meal_id);
      if (!m) return;
      cal += m.per_serving_calories;
      p += m.per_serving_protein_g;
      c += m.per_serving_carbs_g;
      f += m.per_serving_fat_g;
    });
    return { cal, p, c, f };
  }

  function targetFor(day) {
    if (!settings) return { cal: 2000, p: 150, c: 200, f: 70 };
    const over = settings.per_day.find((d) => d.day_of_week === day);
    return {
      cal: over?.calories ?? settings.defaults.default_calories,
      p: over?.protein_g ?? settings.defaults.default_protein_g,
      c: over?.carbs_g ?? settings.defaults.default_carbs_g,
      f: over?.fat_g ?? settings.defaults.default_fat_g,
    };
  }

  function weekTotals() {
    let totals = { cal: 0, p: 0, c: 0, f: 0, tcal: 0, tp: 0, tc: 0, tf: 0 };
    for (let d = 0; d < 7; d++) {
      const t = dayTotals(d);
      const tgt = targetFor(d);
      totals.cal += t.cal; totals.p += t.p; totals.c += t.c; totals.f += t.f;
      totals.tcal += tgt.cal; totals.tp += tgt.p; totals.tc += tgt.c; totals.tf += tgt.f;
    }
    return totals;
  }

  function createMeal(data) {
    const next = computeMealMacros({
      id: Math.max(...meals.map((m) => m.id), 0) + 1,
      ...data,
    });
    setMeals((prev) => [next, ...prev]);
    notify(`Created “${next.name}”`);
    return next;
  }

  function updateMeal(id, data) {
    setMeals((prev) => prev.map((m) => (m.id === id ? computeMealMacros({ ...m, ...data }) : m)));
    notify('Saved changes');
  }

  function deleteMeal(id) {
    const m = getMeal(id);
    setMeals((prev) => prev.filter((x) => x.id !== id));
    setPlanned((prev) => prev.filter((p) => p.meal_id !== id));
    if (m) notify(`Removed ${m.name}`);
  }

  function updateSettings(next) {
    setSettings(next);
    notify('Settings saved');
  }

  function jumpWeek(delta) {
    setWeekStart(addDays(weekStart, delta * 7));
  }
  function jumpToToday() {
    setWeekStart(getStartOfWeek(new Date()));
  }

  // Is current viewed week the live week?
  const liveWeekStart = useMemo(() => getStartOfWeek(new Date()), []);
  const isLiveWeek = isSameDay(weekStart, liveWeekStart);
  const todayDow = (new Date().getDay() + 6) % 7;

  function dateForDay(day) { return addDays(weekStart, day); }

  function isTodayCol(day) {
    return isLiveWeek && day === todayDow;
  }

  function isPastDay(day) {
    if (!isLiveWeek) return false; // past weeks don't grey
    return day < todayDow;
  }

  const value = {
    meals, setMeals,
    settings, updateSettings,
    weekStart, setWeekStart, jumpWeek, jumpToToday, isLiveWeek, todayDow,
    planned, setPlanned,
    addMealToDay, removePlannedAt, movePlannedToDay, copyDayToDay, clearDay,
    getMeal, placedCounts, plannedForDay,
    dayTotals, targetFor, weekTotals,
    createMeal, updateMeal, deleteMeal,
    isTodayCol, isPastDay, dateForDay,
    toasts, notify,
    route, setRoute,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('Use inside StoreProvider');
  return ctx;
}

Object.assign(window, {
  StoreProvider, useStore,
  DAY_LABELS_SHORT, DAY_LABELS_LONG,
  fmt, addDays, formatWeekRange, fmtMonthDay, isSameDay,
  computeBatchBadge, uid,
});
