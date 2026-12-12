import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
} from "@/registry/ui/meter";

export default function MeterCustomFormat() {
  return (
    <Meter value={54} className="w-3/5">
      <div className="flex w-full justify-between">
        <MeterLabel>Space used</MeterLabel>
        <span className="text-sm text-muted-foreground">54 of 60GB</span>
      </div>
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  );
}
