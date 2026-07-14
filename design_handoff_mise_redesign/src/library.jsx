/* global React, useStore, FoodIllustration, IconPlus, IconSearch, IconEdit, IconTrash, IconClock, IconCalendar, fmt */

const { useState: lUseState, useMemo: lUseMemo } = React;

function LibraryPage({ onOpenEditor }) {
  const { meals, deleteMeal } = useStore();
  const [query, setQuery] = lUseState('');
  const [facetValue, setFacetValue] = lUseState({});

  const filtered = lUseMemo(() => {
    const q = query.trim().toLowerCase();
    return meals.filter((m) => {
      if (!meetsFacetFilter(m, facetValue)) return false;
      if (!q) return true;
      if (m.name.toLowerCase().includes(q)) return true;
      if (m.tags.some((t) => t.toLowerCase().includes(q))) return true;
      if (m.ingredients.some((i) => i.name.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [meals, query, facetValue]);

  return (
    <div>
      <div className="page-head">
        <div className="page-head-row">
          <div className="eyebrow">The Cookbook</div>
          <div className="flex gap-2 center">
            <div className="search-wrap" style={{ width: 300 }}>
              <IconSearch size={15} className="ic" />
              <input
                className="input"
                placeholder="Search name, tag, or ingredient…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button className="btn btn-accent" onClick={() => onOpenEditor(null)}>
              <IconPlus size={15} /> New meal
            </button>
          </div>
        </div>
        <div className="title-block">
          <h1>
            <span className="italic">{meals.length}</span> meal card{meals.length === 1 ? '' : 's'} ready to plan
          </h1>
          <p className="sub">Build once, plan many. Each card stores its ingredients, macros and serving count — drag any of them onto the planner.</p>
        </div>
      </div>

      <div style={{ marginBottom: 22 }}>
        <FacetFilters meals={meals} value={facetValue} onChange={setFacetValue} openAtMount />
      </div>

      {filtered.length === 0 ? (
        <EmptyLibrary query={query} hasMeals={meals.length > 0} onCreate={() => onOpenEditor(null)} />
      ) : (
        <div className="lib-grid">
          {filtered.map((m, idx) => (
            <MealCard
              key={m.id}
              meal={m}
              idx={idx}
              onEdit={() => onOpenEditor(m)}
              onDelete={() => {
                if (confirm(`Delete "${m.name}"?`)) deleteMeal(m.id);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function MealCard({ meal, idx, onEdit, onDelete }) {
  return (
    <article className="meal-card">
      <div className="photo">
        <FoodIllustration meal={meal} className="illus" />
        <span className="recipe-num">№ {String(idx + 1).padStart(2, '0')}</span>
        <div className="photo-badges">
          <div className="lefts">
            {meal.prep_time_minutes != null && (
              <span className="pill"><IconClock size={11} />{meal.prep_time_minutes} min</span>
            )}
            <span className="pill">{meal.serving_count}× batch</span>
          </div>
          <div className="actions">
            <button className="pill" onClick={onEdit} aria-label="Edit"><IconEdit size={12} /></button>
            <button className="pill" onClick={onDelete} aria-label="Delete" style={{ color: 'var(--rose)' }}><IconTrash size={12} /></button>
          </div>
        </div>
        <div className="photo-overlay">
          <h3>{meal.name}</h3>
        </div>
      </div>
      <div className="body">
        <div className="macros">
          <div className="macro-tile cal">
            <div className="lbl">Per serv</div>
            <div className="val">{fmt(meal.per_serving_calories, 0)}<span className="u">kcal</span></div>
          </div>
          <MacroTile letter="P" v={meal.per_serving_protein_g} color="var(--terracotta)" />
          <MacroTile letter="C" v={meal.per_serving_carbs_g} color="var(--mustard)" />
          <MacroTile letter="F" v={meal.per_serving_fat_g} color="var(--plum)" />
        </div>
        <div className="footer">
          <span>{meal.ingredients.length} ingredient{meal.ingredients.length === 1 ? '' : 's'}</span>
          {meal.tags.length > 0 && (
            <div className="tags">
              {meal.tags.slice(0, 2).map((t) => (
                <span key={t} className="chip" style={{ padding: '2px 7px', fontSize: 10 }}>{t}</span>
              ))}
              {meal.tags.length > 2 && <span style={{ fontSize: 10, color: 'var(--ink-3)' }}>+{meal.tags.length - 2}</span>}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function MacroTile({ letter, v, color }) {
  return (
    <div className="macro-tile macro">
      <div className="lbl">
        <span className="dot" style={{ background: color }} />
        <span style={{ color }}>{letter}</span>
      </div>
      <div className="val">{fmt(v, 0)}<span className="u">g</span></div>
    </div>
  );
}

function EmptyLibrary({ query, hasMeals, onCreate }) {
  if (hasMeals) {
    return (
      <div className="empty-state">
        <h3>No matches</h3>
        <p>Nothing in your library matches "{query}". Try clearing filters or different search terms.</p>
      </div>
    );
  }
  return (
    <div className="empty-state">
      <h3>Build your first meal card</h3>
      <p>Add a meal with its ingredients and macros. Drag it onto any day of the week and the planner will track your daily totals.</p>
      <button className="btn btn-accent" style={{ marginTop: 18 }} onClick={onCreate}><IconPlus size={14} /> Create meal</button>
    </div>
  );
}

window.LibraryPage = LibraryPage;
