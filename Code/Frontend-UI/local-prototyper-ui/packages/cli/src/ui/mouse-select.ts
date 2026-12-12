/**
 * Mouse support extensions for SelectRenderable.
 *
 * OpenTUI's SelectRenderable handles keyboard navigation but does not
 * include built-in mouse click-to-select or scroll-to-navigate.
 * This module adds those behaviors.
 */

import type { SelectRenderable, MouseEvent } from "@opentui/core";

/**
 * Attach mouse handlers to a SelectRenderable so that:
 * - Single click selects an item (navigates to it)
 * - Double-click confirms the selection
 * - Scroll wheel moves the selection up/down
 */
export function attachMouseToSelect(
  select: SelectRenderable,
  options: {
    /** Lines per item (including description + spacing). Default: 2 */
    linesPerItem?: number;
    /** Callback on double-click (confirm). */
    onConfirm?: (index: number) => void;
    /** Double-click threshold in ms. Default: 400 */
    doubleClickMs?: number;
  } = {},
): void {
  const linesPerItem = options.linesPerItem ?? 2;
  const doubleClickMs = options.doubleClickMs ?? 400;
  let lastClickIndex = -1;
  let lastClickTime = 0;

  select.onMouseDown = (event: MouseEvent) => {
    const relativeY = event.y - select.y;
    if (relativeY < 0) return;

    const clickedVisibleIndex = Math.floor(relativeY / linesPerItem);
    const visibleCapacity = Math.floor(select.height / linesPerItem);
    const currentIndex = select.getSelectedIndex();

    const halfVisible = Math.floor(visibleCapacity / 2);
    const totalItems = select.options.length;
    const scrollOffset = Math.max(
      0,
      Math.min(currentIndex - halfVisible, totalItems - visibleCapacity),
    );

    const targetIndex = scrollOffset + clickedVisibleIndex;

    if (targetIndex >= 0 && targetIndex < totalItems) {
      const now = Date.now();

      // Double-click: same item clicked within threshold → confirm
      if (
        targetIndex === lastClickIndex &&
        now - lastClickTime < doubleClickMs &&
        options.onConfirm
      ) {
        lastClickIndex = -1;
        lastClickTime = 0;
        options.onConfirm(targetIndex);
      } else {
        // Single click: navigate to item
        select.setSelectedIndex(targetIndex);
        lastClickIndex = targetIndex;
        lastClickTime = now;
      }
    }
  };

  select.onMouseScroll = (event: MouseEvent) => {
    // Scroll events have scroll.direction on the raw event,
    // but at the Renderable level we check the button for direction.
    // Button 4 = scroll up, button 5 = scroll down in terminal mouse protocols.
    if (event.button === 4 || event.button === 64) {
      select.moveUp(1);
    } else if (event.button === 5 || event.button === 65) {
      select.moveDown(1);
    }
  };
}
