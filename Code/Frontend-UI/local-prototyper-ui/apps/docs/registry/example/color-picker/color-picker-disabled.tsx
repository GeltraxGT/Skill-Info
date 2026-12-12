import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerTrigger,
} from "@/registry/ui/color-picker";

export default function ColorPickerDisabledDemo() {
  return (
    <ColorPicker defaultValue="#6366f1" disabled>
      <ColorPickerTrigger />
      <ColorPickerContent>
        <ColorPickerArea />
        <ColorPickerSlider channel="hue" />
        <ColorPickerInput />
      </ColorPickerContent>
    </ColorPicker>
  );
}
