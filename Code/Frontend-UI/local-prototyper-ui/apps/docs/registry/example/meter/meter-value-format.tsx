import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/registry/ui/meter";

export default function MeterValueFormat() {
  return (
    <Meter value={60} className="w-3/5">
      <div className="flex w-full justify-between">
        <MeterLabel>Currency</MeterLabel>
        <MeterValue />
      </div>
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  );
}
