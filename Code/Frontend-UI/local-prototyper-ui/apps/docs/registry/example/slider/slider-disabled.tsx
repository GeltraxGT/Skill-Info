import { FieldLabel } from "@/registry/ui/field";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@/registry/ui/slider";

export default function SliderDisabled() {
  return (
    <Slider defaultValue={[25]} disabled className="w-3/5">
      <FieldLabel>Cookies to share</FieldLabel>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}
