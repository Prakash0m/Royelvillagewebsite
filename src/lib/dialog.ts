/**
 * Fallback helper for browsers lacking `<dialog closedby="any">` support (e.g. Safari).
 * Checks pointerdown + pointerup outside the dialog's bounding box so text-selection
 * drags ending on the backdrop do not accidentally dismiss the modal.
 */
export function attachBackdropLightDismiss(dialog: HTMLDialogElement): () => void {
  if ("closedBy" in HTMLDialogElement.prototype) {
    return () => {};
  }

  let pressedOutside = false;

  const isOutside = (event: PointerEvent) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const handlePointerDown = (event: PointerEvent) => {
    pressedOutside = isOutside(event);
  };

  const handlePointerUp = (event: PointerEvent) => {
    if (pressedOutside && isOutside(event)) {
      dialog.close();
    }
    pressedOutside = false;
  };

  dialog.addEventListener("pointerdown", handlePointerDown);
  dialog.addEventListener("pointerup", handlePointerUp);

  return () => {
    dialog.removeEventListener("pointerdown", handlePointerDown);
    dialog.removeEventListener("pointerup", handlePointerUp);
  };
}
