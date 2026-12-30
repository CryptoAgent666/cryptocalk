/**
 * Protects React from other scripts that edit text on the page.
 *
 * AdSense Ad intents turns words into ad links: it puts a copy of a text node with a link inside
 * (`a.google-anno`) before the node and removes the node itself. React does not know that. When it later
 * removes a node or inserts one next to it, the browser throws NotFoundError and the calculator disappears;
 * when it updates the text, the old text and the old amount stay on the screen. Page translation in Chrome
 * breaks React the same way.
 *
 * The guard remembers which nodes replaced each text node and puts the original back as soon as React touches it.
 * Links in text that does not change stay in place, so ads keep working. If somebody else removed the node,
 * the guard only prevents the crash.
 *
 * Installed in src/layouts/Layout.astro, before the AdSense tag is added.
 * The same file runs on calk.kz, calk.kg, calk-ca.com, calk-usa.com, calk-au.com, calk.nz, calk24.de and cryptocalk.com;
 * keep the copies identical apart from comments.
 */
const pieces = new WeakMap<Node, Node[]>(); // original text node → what replaced it
const owner = new WeakMap<Node, Node>(); // inserted node → original text node

const isAnno = (n: Node) => n instanceof Element && (n.matches('.google-anno') || n.querySelector('.google-anno') !== null);

function remember(records: MutationRecord[]) {
  const before = new Map<Node, Node[]>(); // inserted before this node in the same batch
  for (const r of records) {
    const added = Array.from(r.addedNodes);
    if (added.length && r.nextSibling) before.set(r.nextSibling, [...(before.get(r.nextSibling) ?? []), ...added]);
    r.removedNodes.forEach((gone) => {
      const instead = [...(before.get(gone) ?? []), ...added];
      const source = owner.get(gone);
      if (source) { // an already inserted piece was replaced again
        const list = pieces.get(source);
        const at = list ? list.indexOf(gone) : -1;
        if (!list || at < 0 || !instead.length) return;
        list.splice(at, 1, ...instead);
        instead.forEach((n) => owner.set(n, source));
      } else if (gone.nodeType === Node.TEXT_NODE && !gone.parentNode && instead.some(isAnno)) {
        pieces.set(gone, instead);
        instead.forEach((n) => owner.set(n, gone));
      }
    });
  }
}

let installed = false;

export function protectDom(): void {
  if (installed || typeof MutationObserver === 'undefined') return;
  const value = Object.getOwnPropertyDescriptor(Node.prototype, 'nodeValue');
  if (!value?.set || !value.get) return;
  installed = true;

  const { removeChild, insertBefore, appendChild } = Node.prototype;
  const observer = new MutationObserver(remember);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  /** Replacements of the original node that are still on the page */
  const standing = (text: Node) => {
    const waiting = observer.takeRecords();
    if (waiting.length) remember(waiting);
    return (pieces.get(text) ?? []).filter((n) => n.parentNode);
  };
  const forget = (text: Node) => {
    pieces.get(text)?.forEach((n) => owner.delete(n));
    pieces.delete(text);
  };
  /** Put the original node back in place of its replacements */
  const restore = (text: Node) => {
    const now = standing(text);
    const parent = now[0]?.parentNode;
    if (parent && !text.parentNode) {
      insertBefore.call(parent, text, now[0]);
      now.forEach((n) => n.parentNode && removeChild.call(n.parentNode, n));
    }
    forget(text);
  };
  /** The node is being moved: its replacements in the old place are not needed any more */
  const discard = (text: Node) => {
    standing(text).forEach((n) => n.parentNode && removeChild.call(n.parentNode, n));
    forget(text);
  };
  const lost = (n: Node) => n.nodeType === Node.TEXT_NODE && !n.parentNode;

  Object.defineProperty(Node.prototype, 'nodeValue', {
    ...value,
    set(this: Node, text: string | null) {
      if (lost(this)) restore(this);
      value.set!.call(this, text);
    },
  });
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child && child.parentNode !== this) {
      if (lost(child)) restore(child);
      if (child.parentNode !== this) return child;
    }
    return removeChild.call(this, child) as T;
  };
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, next: Node | null): T {
    if (node && pieces.has(node) && lost(node)) discard(node);
    const place = next && next.parentNode !== this ? standing(next).find((n) => n.parentNode === this) ?? null : next;
    return insertBefore.call(this, node, place) as T;
  };
  Node.prototype.appendChild = function <T extends Node>(this: Node, node: T): T {
    if (node && pieces.has(node) && lost(node)) discard(node);
    return appendChild.call(this, node) as T;
  };
}
