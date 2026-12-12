import {
  TreeView,
  TreeViewItem,
  TreeViewGroup,
  TreeViewLeaf,
} from "@/registry/ui/tree-view";

export default function TreeViewDemo() {
  return (
    <TreeView className="w-64 rounded-lg border border-border p-2">
      <TreeViewItem itemKey="src" label="src">
        <TreeViewGroup>
          <TreeViewItem itemKey="components" label="components">
            <TreeViewGroup>
              <TreeViewLeaf>button.tsx</TreeViewLeaf>
              <TreeViewLeaf>dialog.tsx</TreeViewLeaf>
              <TreeViewLeaf>input.tsx</TreeViewLeaf>
            </TreeViewGroup>
          </TreeViewItem>
          <TreeViewItem itemKey="lib" label="lib">
            <TreeViewGroup>
              <TreeViewLeaf>utils.ts</TreeViewLeaf>
            </TreeViewGroup>
          </TreeViewItem>
          <TreeViewLeaf>app.tsx</TreeViewLeaf>
          <TreeViewLeaf>index.tsx</TreeViewLeaf>
        </TreeViewGroup>
      </TreeViewItem>
      <TreeViewItem itemKey="public" label="public">
        <TreeViewGroup>
          <TreeViewLeaf>favicon.ico</TreeViewLeaf>
          <TreeViewLeaf>index.html</TreeViewLeaf>
        </TreeViewGroup>
      </TreeViewItem>
      <TreeViewLeaf>package.json</TreeViewLeaf>
      <TreeViewLeaf>tsconfig.json</TreeViewLeaf>
    </TreeView>
  );
}
