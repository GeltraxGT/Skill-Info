import { FieldLabel } from "@/registry/ui/field";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderOutput,
  SliderThumb,
  SliderTrack,
} from "@/registry/ui/slider";

export default function SliderValues() {
  return (
    <Slider min={50} max={150} defaultValue={[100]} className="w-3/5">
      <FieldLabel>Cookies to Buy</FieldLabel>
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
