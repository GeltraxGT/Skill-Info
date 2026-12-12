import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerTrigger,
} from "@/registry/ui/color-picker";

const presets = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#6366f1",
  "#a855f7",
  "#ec4899",
  "#f43f5e",
  "#64748b",
  "#000000",
];

export default function ColorPickerSwatchesDemo() {
  return (
    <ColorPicker defaultValue="#3b82f6">
      <ColorPickerTrigger />
      <ColorPickerContent>
        <ColorPickerArea />
        <ColorPickerSlider channel="hue" />
        <div className="flex gap-2">
          <ColorPickerEyeDropper />
          <ColorPickerInput />
        </div>
        <ColorPickerSwatches>
          {presets.map((color) => (
            <ColorPickerSwatch key={color} value={color} />
          ))}
        </ColorPickerSwatches>
      </ColorPickerContent>
    </ColorPicker>
  );
}
