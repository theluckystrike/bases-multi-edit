import { beforeAll, describe, expect, it, vi } from 'vitest';
// The mock library has no BasesView runtime class; supply only the public base class for pure selection tests.
vi.mock('obsidian', async importOriginal => { const original=await importOriginal<Record<string,unknown>>(); return {...original,BasesView:class {}}; });
let prune: typeof import('../src/view').pruneSelection;
let applyRange: typeof import('../src/view').applyRangeSelection;
beforeAll(async()=> {
 const mod = await import('../src/view');
 prune = mod.pruneSelection;
 applyRange = mod.applyRangeSelection;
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
