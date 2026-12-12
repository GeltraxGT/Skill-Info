"use client";

import {
  TreeView,
  TreeViewItem,
  TreeViewGroup,
  TreeViewLeaf,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface TreeItemDef {
  label: string;
  value: string;
  children?: TreeItemDef[];
}

interface TreeViewProps {
  items: TreeItemDef[];
}

function renderTreeItems(
  items: TreeItemDef[],
  emit: (event: string, nativeEvent?: Event) => void,
) {
  return items.map((item) => {
    if (item.children && item.children.length > 0) {
      return (
        <TreeViewItem key={item.value} itemKey={item.value} label={item.label}>
          <TreeViewGroup>{renderTreeItems(item.children, emit)}</TreeViewGroup>
        </TreeViewItem>
      );
    }
    return (
      <TreeViewLeaf key={item.value} onClick={() => emit("select")}>
        {item.label}
      </TreeViewLeaf>
    );
  });
}

export function TreeViewWrapper({
  props,
  emit,
}: ComponentRenderProps<TreeViewProps>) {
  const { items = [] } = props;

  return <TreeView defaultExpandAll>{renderTreeItems(items, emit)}</TreeView>;
}
