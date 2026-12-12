import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/ui/segmented-control";

export default function SegmentedControlSmall() {
  return (
    <SegmentedControl defaultValue="list" size="sm">
      <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
      <SegmentedControlItem value="list">List</SegmentedControlItem>
      <SegmentedControlItem value="table">Table</SegmentedControlItem>
    </SegmentedControl>
  );
}
