import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerTrigger,
} from "@/registry/ui/color-picker";

export default function ColorPickerDemo() {
  return (
    <ColorPicker defaultValue="#6366f1">
      <ColorPickerTrigger />
      <ColorPickerContent>
        <ColorPickerArea />
        <ColorPickerSlider channel="hue" />
        <div className="flex gap-2">
          <ColorPickerEyeDropper />
          <ColorPickerInput />
        </div>
      </ColorPickerContent>
    </ColorPicker>
  );
}
