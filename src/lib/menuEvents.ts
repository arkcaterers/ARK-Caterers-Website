/** Tiny event bus so an "Add" button can tell the My Menu tray where to fly from. */
export type AddedDetail = { x: number; y: number; name: string; added: boolean };

export function announceAdd(el: HTMLElement, name: string, added: boolean) {
  const r = el.getBoundingClientRect();
  window.dispatchEvent(
    new CustomEvent<AddedDetail>("ark:menu-add", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2, name, added } }),
  );
}
