/* global React, ReactDOM, StoreProvider, useStore, DragProvider, Shell, PlannerPage, LibraryPage, OutputsPage, SettingsPage, MealEditor */

const { useState: aUseState } = React;

function App() {
  return (
    <StoreProvider>
      <DragProvider>
        <Inner />
      </DragProvider>
    </StoreProvider>
  );
}

function Inner() {
  const { route, createMeal, updateMeal } = useStore();
  const [editorOpen, setEditorOpen] = aUseState(false);
  const [editing, setEditing] = aUseState(null);

  function openEditor(meal) {
    setEditing(meal);
    setEditorOpen(true);
  }

  function handleSubmit(data) {
    if (editing) updateMeal(editing.id, data);
    else createMeal(data);
  }

  return (
    <Shell>
      {route === 'planner' && <PlannerPage onOpenEditor={openEditor} />}
      {route === 'library' && <LibraryPage onOpenEditor={openEditor} />}
      {route === 'outputs' && <OutputsPage />}
      {route === 'settings' && <SettingsPage />}
      <MealEditor
        open={editorOpen}
        meal={editing}
        onClose={() => setEditorOpen(false)}
        onSubmit={handleSubmit}
      />
    </Shell>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
