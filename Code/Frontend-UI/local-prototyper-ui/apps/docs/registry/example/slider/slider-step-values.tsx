import { FieldLabel } from "@/registry/ui/field";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@/registry/ui/slider";

export default function SliderStepValues() {
  return (
    <Slider min={0} max={100} step={5} className="w-3/5">
      <FieldLabel>Amount</FieldLabel>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}
