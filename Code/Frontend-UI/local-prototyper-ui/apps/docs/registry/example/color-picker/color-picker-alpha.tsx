import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerTrigger,
} from "@/registry/ui/color-picker";

export default function ColorPickerAlphaDemo() {
  return (
    <ColorPicker defaultValue="#6366f1" enableAlpha>
      <ColorPickerTrigger />
      <ColorPickerContent>
        <ColorPickerArea />
        <ColorPickerSlider channel="hue" />
        <ColorPickerSlider channel="alpha" />
        <ColorPickerInput />
      </ColorPickerContent>
    </ColorPicker>
  );
}
