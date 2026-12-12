/**
 * TUI Slider component — horizontal range input for terminal.
 *
 * Renders as: `[label] ████████░░░░░░ [value]`
 *
 * Supports arrow key adjustment when focused (via parent keyboard handler)
 * and mouse click to set position.
 */

import { useTheme } from "../context/theme.js";
import { formatSliderBar } from "../routes/theme-data.js";

export interface SliderProps {
  label: string;
  min: number;
  max: number;
  value: number;
  step: number;
  onChange: (value: number) => void;
  width?: number;
  focused?: boolean;
  formatValue?: (value: number) => string;
}

export function Slider({
  label,
  min,
  max,
  value,
  step,
  onChange,
  width = 20,
  focused = false,
  formatValue,
}: SliderProps) {
  const { colors } = useTheme();

  const bar = formatSliderBar(value, min, max, width);
  const displayValue = formatValue ? formatValue(value) : String(value);

  const handleClick = (evt: any) => {
    // Approximate position from click x relative to bar start
    if (evt.x != null && width > 0) {
      // The label takes some space; estimate bar start offset
      const labelWidth = label.length + 2; // "L " padding
      const clickPos = evt.x - labelWidth;
      if (clickPos >= 0 && clickPos <= width) {
        const ratio = clickPos / width;
        const newValue = min + ratio * (max - min);
        // Snap to step
        const snapped = Math.round(newValue / step) * step;
        onChange(Math.max(min, Math.min(max, snapped)));
      }
    }
  };

  return (
    <box flexDirection="row" gap={1} onMouseUp={handleClick}>
      <box width={3}>
        <text
          content={label}
          fg={focused ? colors.primary : colors.textMuted}
          attributes={focused ? 1 : 0}
        />
      </box>
      <text content={bar} fg={focused ? colors.primary : colors.textDim} />
      <box width={8}>
        <text
          content={displayValue}
          fg={focused ? colors.text : colors.textMuted}
        />
      </box>
    </box>
  );
}
