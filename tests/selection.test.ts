import { beforeAll, describe, expect, it, vi } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
// The mock library has no BasesView runtime class; supply only the public base class for pure selection tests.
vi.mock('obsidian', async importOriginal => { const original=await importOriginal<Record<string,unknown>>(); return {...original,BasesView:class {}}; });
let prune: typeof import('../src/view').pruneSelection;
let invert: typeof import('../src/view').invertSelection;
let applyRange: typeof import('../src/view').applyRangeSelection;
let EditViewCtor: typeof import('../src/view').EditView;
let EditModalCtor: typeof import('../src/view').EditModal;
beforeAll(async()=> {
 const mod = await import('../src/view');
 prune = mod.pruneSelection;
 invert = mod.invertSelection;
 applyRange = mod.applyRangeSelection;
 EditViewCtor = mod.EditView;
 EditModalCtor = mod.EditModal;
});
describe('query-scoped temporary selection',()=> {
 it('drops hidden paths',()=> {const selected=new Set(['a.md','b.md']);prune(selected,['b.md']);expect([...selected]).toEqual(['b.md']);});
 it('clears selection when the query is empty',()=> {const selected=new Set(['a.md']);prune(selected,[]);expect(selected.size).toBe(0);});
 it('does not select new query rows',()=> {const selected=new Set(['a.md']);prune(selected,['a.md','b.md']);expect([...selected]).toEqual(['a.md']);});
});
describe('shift-click range selection', () => {
 const visible = ['a.md', 'b.md', 'c.md', 'd.md'];
 it('selects a forward range from anchor to target', () => {
  const selected = new Set(['a.md']);
  applyRange(selected, visible, 'a.md', 'c.md', true);
  expect([...selected]).toEqual(['a.md', 'b.md', 'c.md']);
 });
 it('deselects a reverse range from anchor to target', () => {
  const selected = new Set(visible);
  applyRange(selected, visible, 'd.md', 'b.md', false);
  expect([...selected]).toEqual(['a.md']);
 });
 it('falls back to toggling only the target when anchor is missing', () => {
  const selected = new Set<string>();
  applyRange(selected, visible, null, 'c.md', true);
  expect([...selected]).toEqual(['c.md']);
 });
});

describe('invert selection', () => {
 const visible = ['a.md', 'b.md', 'c.md'];
 it('selects all visible rows when none are selected', () => {
  const selected = new Set<string>();
  invert(selected, visible);
  expect([...selected]).toEqual(visible);
 });
 it('flips a partial selection and drops hidden paths', () => {
  const selected = new Set(['a.md', 'hidden.md']);
  invert(selected, visible);
  expect([...selected]).toEqual(['b.md', 'c.md']);
 });
 it('clears selection when all visible rows are selected', () => {
  const selected = new Set(visible);
  invert(selected, visible);
  expect(selected.size).toBe(0);
 });
});

describe('view and modal accessibility', () => {
 function makeView(entries: Array<{ file: { path: string; basename: string; extension: string }; getValue: () => unknown }>, historyLength = 0) {
  const container = document.createElement('div');
  const plugin = {
   generation: 'gen-1',
   views: new Set(),
   dialogs: new Set(),
   history: Array.from({ length: historyLength }, () => ({ property: 'status', changes: [] })),
   busy: false,
   settings: { actions: [] },
   undo: vi.fn(async () => 'Restored'),
   openNote: vi.fn(async () => undefined),
  };
  const view = new EditViewCtor({} as never, container, plugin as never) as unknown as {
   data: { data: typeof entries };
   config: { getOrder: () => string[]; getDisplayName: (col: string) => string };
   render: () => void;
   onunload: () => void;
  };
  view.data = { data: entries };
  view.config = { getOrder: () => ['status'], getDisplayName: (col) => col };
  view.render();
  return { container, view, plugin };
 }

 it('renders toolbar role, disables Undo when history is empty, and shows empty-query message', () => {
  const { container, view } = makeView([], 0);
  const toolbar = container.querySelector('.bme-toolbar');
  expect(toolbar?.getAttribute('role')).toBe('toolbar');
  expect(toolbar?.getAttribute('aria-label')).toBe('Bulk edit actions');
  const undoBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'Undo last batch');
  expect(undoBtn?.disabled).toBe(true);
  const headers = Array.from(container.querySelectorAll('th'));
  expect(headers.every((th) => th.getAttribute('scope') === 'col')).toBe(true);
  expect(container.querySelector('.bme-empty-row')?.textContent).toContain('No Markdown notes match this query.');
  view.onunload();
 });

 it('tracks aria-selected on table rows and enables Undo when history exists', () => {
  const { container, view } = makeView([
   { file: { path: 'a.md', basename: 'a', extension: 'md' }, getValue: () => 'todo' },
  ], 1);
  const undoBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'Undo last batch');
  expect(undoBtn?.disabled).toBe(false);
  const row = container.querySelector('tbody tr');
  const checkbox = container.querySelector<HTMLInputElement>('tbody input[type="checkbox"]');
  expect(row?.getAttribute('aria-selected')).toBe('false');
  checkbox!.checked = true;
  checkbox!.dispatchEvent(new Event('change'));
  expect(row?.getAttribute('aria-selected')).toBe('true');
  view.onunload();
 });

 it('flips selected rows when Invert selection is clicked and disables it when empty', () => {
  const empty = makeView([], 0);
  const emptyInvert = Array.from(empty.container.querySelectorAll('button')).find((b) => b.textContent === 'Invert selection');
  expect(emptyInvert?.disabled).toBe(true);
  empty.view.onunload();

  const { container, view } = makeView([
   { file: { path: 'a.md', basename: 'a', extension: 'md' }, getValue: () => 'todo' },
   { file: { path: 'b.md', basename: 'b', extension: 'md' }, getValue: () => 'done' },
  ], 0);
  const firstCheckbox = container.querySelector<HTMLInputElement>('tbody input[type="checkbox"]');
  firstCheckbox!.checked = true;
  firstCheckbox!.dispatchEvent(new Event('change'));
  const invertBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'Invert selection');
  expect(invertBtn?.disabled).toBe(false);
  invertBtn!.click();
  const rows = Array.from(container.querySelectorAll('tbody tr'));
  expect(rows[0]?.getAttribute('aria-selected')).toBe('false');
  expect(rows[1]?.getAttribute('aria-selected')).toBe('true');
  expect(container.querySelector('.bme-toolbar span')?.textContent).toBe('1 of 2 selected');
  view.onunload();
 });

 it('hides Value type and Value fields when operation is remove-property', () => {
  const app = App.createConfigured__();
  const plugin = { dialogs: new Set(), settings: { actions: [] } };
  const modal = new EditModalCtor(app as never, plugin as never, ['a.md']);
  modal.action = { property: 'status', operation: 'remove-property', type: 'text', input: 'done' };
  modal.form();
  const settings = Array.from(modal.contentEl.querySelectorAll<HTMLElement>('.setting-item'));
  const byName = (name: string) => settings.find((el) => el.querySelector('.setting-item-name')?.textContent === name);
  expect(byName('Value type')?.style.display).toBe('none');
  expect(byName('Value')?.style.display).toBe('none');
  expect(byName('Find items')?.style.display).toBe('none');
  modal.onClose();
 });
});
