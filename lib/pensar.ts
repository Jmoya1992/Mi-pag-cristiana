/** Eventos para abrir el cuadro de publicación rápida y avisar que se publicó. */
export const OPEN_THOUGHT_EVENT = "abrir-pensamiento";
export const THOUGHT_POSTED_EVENT = "pensamiento-publicado";

export type QuickKind = "pensamiento" | "testimonio";

export function openThought(kind: QuickKind = "pensamiento") {
  window.dispatchEvent(new CustomEvent<QuickKind>(OPEN_THOUGHT_EVENT, { detail: kind }));
}
