import { FieldLabel } from "@/registry/ui/field";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderOutput,
  SliderThumb,
  SliderTrack,
} from "@/registry/ui/slider";

export default function SliderDemo() {
  return (
    <Slider defaultValue={[30]} className="w-3/5">
      <FieldLabel>Opacity</FieldLabel>
      <SliderOutput />
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}
