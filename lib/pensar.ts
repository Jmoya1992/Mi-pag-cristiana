/** Eventos para abrir el cuadro "¿Qué estás pensando?" y avisar que se publicó. */
export const OPEN_THOUGHT_EVENT = "abrir-pensamiento";
export const THOUGHT_POSTED_EVENT = "pensamiento-publicado";

export function openThought() {
  window.dispatchEvent(new Event(OPEN_THOUGHT_EVENT));
}
