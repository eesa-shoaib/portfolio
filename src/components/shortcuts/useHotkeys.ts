import { useEffect, useRef } from "react";

import { keyToId, type ShortcutId } from "./registry";

type Handlers = Partial<Record<ShortcutId, () => void>>;

function isEditable(target: EventTarget | null) {
  const element = target as HTMLElement | null;
  if (!element) return false;
  if (element.isContentEditable) return true;
  return ["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName);
}

/**
 * Attach the registry's keys to the given handlers.
 * Ignored inside editable fields and while a modifier is held, except Esc.
 */
export function useHotkeys(handlers: Handlers) {
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  });

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const id = keyToId[event.key];
      if (!id) return;

      // Esc must work from inside the filter field; everything else is ignored there.
      if (isEditable(event.target) && id !== "escape") return;

      const handler = handlersRef.current[id];
      if (!handler) return;

      event.preventDefault();
      handler();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}
