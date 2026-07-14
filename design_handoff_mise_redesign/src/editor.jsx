/* global React, useStore, Modal, FoodIllustration, IconPlus, IconTrash, IconClose, IconUpload, IconImage, fmt */

const { useState: eUseState, useMemo: eUseMemo, useEffect: eUseEffect, useRef: eUseRef } = React;

const CATEGORIES = ['protein', 'produce', 'dairy', 'grains', 'pantry', 'frozen', 'condiments', 'beverages'];

const MACRO_DOT = { protein: 'var(--terracotta)', carbs: 'var(--mustard)', fat: 'var(--plum)', cal: 'var(--ink)' };

const blankIng = () => ({
  name: '', quantity_description: '', category: 'pantry',
  calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0,
});

function MealEditor({ open, meal, onClose, onSubmit }) {
  const [name, setName] = eUseState('');
  const [servingCount, setServingCount] = eUseState(4);
  const [prepTime, setPrepTime] = eUseState('');
  const [tagsInput, setTagsInput] = eUseState('');
  const [tags, setTags] = eUseState([]);
  const [notes, setNotes] = eUseState('');
  const [ingredients, setIngredients] = eUseState([]);
  const [imagePreview, setImagePreview] = eUseState(null);
  const [saving, setSaving] = eUseState(false);
  const fileRef = eUseRef(null);

  eUseEffect(() => {
    if (!open) return;
    if (meal) {
      setName(meal.name);
      setServingCount(meal.serving_count);
      setPrepTime(meal.prep_time_minutes ?? '');
      setTags(meal.tags);
      setNotes(meal.notes ?? '');
      setIngredients(meal.ingredients.map((i) => ({ ...i })));
      setImagePreview(meal.photo_path || null);
    } else {
      setName('');
      setServingCount(4);
      setPrepTime(30);
      setTags([]);
      setNotes('');
      setIngredients([blankIng(), blankIng(), blankIng()]);
      setImagePreview(null);
    }
    setTagsInput('');
  }, [open, meal]);

  const totals = eUseMemo(() => {
    const t = ingredients.reduce(
      (a, i) => {
        a.cal += +i.calories || 0;
        a.p += +i.protein_g || 0;
        a.c += +i.carbs_g || 0;
        a.f += +i.fat_g || 0;
        return a;
      },
      { cal: 0, p: 0, c: 0, f: 0 }
    );
    const sc = Math.max(1, servingCount || 1);
    return { ...t, perCal: t.cal / sc, perP: t.p / sc, perC: t.c / sc, perF: t.f / sc };
  }, [ingredients, servingCount]);

  function addTag(raw) {
    const v = raw.trim().toLowerCase();
    if (!v || tags.includes(v)) return;
    setTags([...tags, v]);
  }
  function removeTag(t) { setTags(tags.filter((x) => x !== t)); }
  function updateIng(idx, patch) {
    setIngredients((prev) => prev.map((i, n) => (n === idx ? { ...i, ...patch } : i)));
  }
  function removeIng(idx) { setIngredients((prev) => prev.filter((_, n) => n !== idx)); }
  function addIng() { setIngredients((prev) => [...prev, blankIng()]); }

  function handleImage(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setImagePreview(url);
  }

  async function submit() {
    if (!name.trim()) return;
    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        serving_count: Math.max(1, Number(servingCount) || 1),
        prep_time_minutes: prepTime === '' ? null : Number(prepTime),
        tags, notes: notes.trim() || null,
        photo_path: imagePreview,
        ingredients: ingredients
          .filter((i) => i.name.trim())
          .map((i) => ({
            ...i,
            calories: Number(i.calories) || 0,
            protein_g: Number(i.protein_g) || 0,
            carbs_g: Number(i.carbs_g) || 0,
            fat_g: Number(i.fat_g) || 0,
          })),
      };
      onSubmit(payload);
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow={meal ? 'Editing' : 'New entry'}
      title={meal ? <>{meal.name}</> : <><span className="italic">A new</span> meal card</>}
      footer={
        <>
          <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>
            {ingredients.filter((i) => i.name.trim()).length} ingredient{ingredients.filter((i) => i.name.trim()).length !== 1 ? 's' : ''}
            {' · '}
            {fmt(totals.perCal, 0)} kcal per serving
          </span>
          <div className="flex gap-2">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={submit} disabled={saving || !name.trim()}>
              {saving ? 'Saving…' : meal ? 'Save changes' : 'Create meal'}
            </button>
          </div>
        </>
      }
    >
      <div className="editor-grid">
        {/* LEFT — visual + basics */}
        <div className="editor-left">
          <div className="photo-drop" onClick={() => fileRef.current?.click()}>
            {imagePreview && imagePreview.startsWith('blob:') ? (
              <img src={imagePreview} alt="" />
            ) : (
              <FoodIllustration meal={{ name: name || 'New meal' }} className="illus" />
            )}
            <div
              className="placeholder"
              style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.42) 0%, transparent 50%)',
                color: '#fff8e8',
                display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 14, alignItems: 'flex-start',
                opacity: imagePreview && imagePreview.startsWith('blob:') ? 0 : 1,
                transition: 'opacity 120ms ease',
                gap: 2,
              }}
            >
              <span className="eyebrow" style={{ color: 'rgba(255,248,232,0.7)' }}>Cover image</span>
              <span style={{ fontFamily: 'Newsreader, serif', fontStyle: 'italic', fontSize: 16 }}>
                Tap to upload
              </span>
            </div>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImage} />
          </div>

          <div>
            <label className="field-label">Name</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Honey-Garlic Chicken Bowl" />
          </div>

          <div className="basics-row">
            <div>
              <label className="field-label">Servings / batch</label>
              <input className="input num" type="number" min={1} value={servingCount} onChange={(e) => setServingCount(Number(e.target.value) || 1)} />
            </div>
            <div>
              <label className="field-label">Prep · min</label>
              <input className="input num" type="number" min={0} value={prepTime} onChange={(e) => setPrepTime(e.target.value === '' ? '' : Number(e.target.value))} placeholder="30" />
            </div>
          </div>

          <div>
            <label className="field-label">Tags</label>
            <div className="tags-input">
              {tags.map((t) => (
                <span key={t} className="chip">
                  {t}
                  <button type="button" onClick={() => removeTag(t)} aria-label="Remove tag"><IconClose size={10} /></button>
                </span>
              ))}
              <input
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(tagsInput); setTagsInput(''); }
                  else if (e.key === 'Backspace' && !tagsInput && tags.length) setTags(tags.slice(0, -1));
                }}
                onBlur={() => { if (tagsInput.trim()) { addTag(tagsInput); setTagsInput(''); } }}
                placeholder={tags.length ? '' : 'oven, high-protein, chicken…'}
              />
            </div>
            <p style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 6 }}>
              Press Enter or comma to add. Use cooking-method tags like <em>oven, stovetop, no-cook</em> to drive smart prep grouping.
            </p>
          </div>

          <div>
            <label className="field-label">Notes</label>
            <textarea
              className="textarea"
              style={{ minHeight: 78, fontFamily: 'Geist, sans-serif', resize: 'vertical' }}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Anything to remember (substitutions, sauces, where the recipe came from)"
            />
          </div>
        </div>

        {/* RIGHT — ingredients + totals */}
        <div className="editor-right">
          <div className="flex between center">
            <h3 style={{ fontSize: 20 }}><span className="italic">Ingredients</span></h3>
            <button className="btn btn-outline btn-sm" onClick={addIng}><IconPlus size={13} /> Add ingredient</button>
          </div>

          <div className="ing-list">
            {ingredients.length === 0 && (
              <div className="card" style={{ padding: 20, textAlign: 'center', color: 'var(--ink-3)', fontStyle: 'italic' }}>
                No ingredients yet. Click "Add ingredient" to begin.
              </div>
            )}
            {ingredients.map((ing, idx) => (
              <IngredientRow
                key={idx}
                ing={ing}
                idx={idx}
                onChange={(patch) => updateIng(idx, patch)}
                onRemove={() => removeIng(idx)}
              />
            ))}
          </div>

          <div className="totals-block">
            <div className="tile batch">
              <h4>Whole batch</h4>
              <div className="h-sub">{servingCount || 1} serving{servingCount === 1 ? '' : 's'} total</div>
              <div className="stat-row"><span>Calories</span><span className="v">{fmt(totals.cal, 0)} <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 500, fontFamily: 'Geist' }}>kcal</span></span></div>
              <div className="stat-row"><span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: MACRO_DOT.protein }} />Protein</span><span className="v">{fmt(totals.p, 1)} g</span></div>
              <div className="stat-row"><span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: MACRO_DOT.carbs }} />Carbs</span><span className="v">{fmt(totals.c, 1)} g</span></div>
              <div className="stat-row"><span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: MACRO_DOT.fat }} />Fat</span><span className="v">{fmt(totals.f, 1)} g</span></div>
            </div>
            <div className="tile serving">
              <h4>Per serving</h4>
              <div className="h-sub">What lands on the plate</div>
              <div className="stat-row"><span>Calories</span><span className="v">{fmt(totals.perCal, 0)} <span style={{ fontSize: 11, color: 'rgba(250,242,220,0.55)', fontWeight: 500, fontFamily: 'Geist' }}>kcal</span></span></div>
              <div className="stat-row"><span>Protein</span><span className="v">{fmt(totals.perP, 1)} g</span></div>
              <div className="stat-row"><span>Carbs</span><span className="v">{fmt(totals.perC, 1)} g</span></div>
              <div className="stat-row"><span>Fat</span><span className="v">{fmt(totals.perF, 1)} g</span></div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function IngredientRow({ ing, idx, onChange, onRemove }) {
  return (
    <div className="ing-row">
      <div className="name-cell">
        <label className="field-label" style={{ marginBottom: 4 }}>Ingredient #{idx + 1}</label>
        <input
          className="input"
          value={ing.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="e.g., Chicken thigh, boneless"
        />
      </div>
      <div className="qty-cell">
        <label className="field-label" style={{ marginBottom: 4 }}>Quantity</label>
        <input
          className="input"
          value={ing.quantity_description}
          onChange={(e) => onChange({ quantity_description: e.target.value })}
          placeholder="1 lb · 2 cups"
        />
      </div>
      <div className="cat-cell">
        <label className="field-label" style={{ marginBottom: 4 }}>Category</label>
        <select
          className="input"
          value={ing.category}
          onChange={(e) => onChange({ category: e.target.value })}
          style={{ textTransform: 'capitalize' }}
        >
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="trash-cell">
        <button className="icon-btn danger" onClick={onRemove} aria-label="Remove ingredient" style={{ width: 36, height: 36 }}>
          <IconTrash size={15} />
        </button>
      </div>
      <NumberCell area="cal" label="Cal" color={MACRO_DOT.cal} value={ing.calories} onChange={(v) => onChange({ calories: v })} />
      <NumberCell area="protein" label="Protein g" color={MACRO_DOT.protein} value={ing.protein_g} onChange={(v) => onChange({ protein_g: v })} />
      <NumberCell area="carbs" label="Carbs g" color={MACRO_DOT.carbs} value={ing.carbs_g} onChange={(v) => onChange({ carbs_g: v })} />
      <NumberCell area="fat" label="Fat g" color={MACRO_DOT.fat} value={ing.fat_g} onChange={(v) => onChange({ fat_g: v })} />
    </div>
  );
}

function NumberCell({ area, label, color, value, onChange }) {
  return (
    <div className={`macro-cell m-${area}`}>
      <span className="ml"><span className="dot" style={{ background: color }} />{label}</span>
      <input
        type="number"
        min={0}
        step="0.1"
        value={value === 0 ? '' : value}
        onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))}
        placeholder="0"
      />
    </div>
  );
}

window.MealEditor = MealEditor;
