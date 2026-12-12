"use client";

import type { ComponentRegistry } from "../react";
import type { Catalog } from "../catalog";

import { AccordionWrapper } from "./wrappers/accordion";
import { AlertWrapper } from "./wrappers/alert";
import { AlertDialogWrapper } from "./wrappers/alert-dialog";
import { AutocompleteWrapper } from "./wrappers/autocomplete";
import { AvatarWrapper } from "./wrappers/avatar";
import { BadgeWrapper } from "./wrappers/badge";
import { BreadcrumbWrapper } from "./wrappers/breadcrumb";
import { ButtonWrapper } from "./wrappers/button";
import { CardWrapper } from "./wrappers/card";
import { CheckboxWrapper } from "./wrappers/checkbox";
import { ColumnsWrapper, ColumnWrapper } from "./wrappers/columns";
import { ContainerWrapper } from "./wrappers/container";
import { CheckboxGroupWrapper } from "./wrappers/checkbox-group";
import { CollapsibleWrapper } from "./wrappers/collapsible";
import { ColorPickerWrapper } from "./wrappers/color-picker";
import { ComboboxWrapper } from "./wrappers/combobox";
import { CommandPaletteWrapper } from "./wrappers/command-palette";
import { ContextMenuWrapper } from "./wrappers/context-menu";
import { DialogWrapper } from "./wrappers/dialog";
import { DrawerWrapper } from "./wrappers/drawer";
import { FieldWrapper } from "./wrappers/field";
import { FieldsetWrapper } from "./wrappers/fieldset";
import { FlexWrapper } from "./wrappers/flex";
import { FormWrapper } from "./wrappers/form";
import { GridWrapper } from "./wrappers/grid";
import { HeadingWrapper } from "./wrappers/heading";
import { IconWrapper, setIconRegistry } from "./wrappers/icon";
export { setIconRegistry };
import { InputWrapper } from "./wrappers/input";
import { InputGroupWrapper } from "./wrappers/input-group";
import { LabelWrapper } from "./wrappers/label";
import { LayoutWrapper } from "./wrappers/layout";
import { MenuWrapper } from "./wrappers/menu";
import { MenubarWrapper } from "./wrappers/menubar";
import { MeterWrapper } from "./wrappers/meter";
import { NavigationMenuWrapper } from "./wrappers/navigation-menu";
import { NumberFieldWrapper } from "./wrappers/number-field";
import { PopoverWrapper } from "./wrappers/popover";
import { PreviewCardWrapper } from "./wrappers/preview-card";
import { ProgressWrapper } from "./wrappers/progress";
import { RadioGroupWrapper } from "./wrappers/radio-group";
import { ResizablePanelWrapper } from "./wrappers/resizable-panel";
import { RowWrapper } from "./wrappers/row";
import { ScrollAreaWrapper } from "./wrappers/scroll-area";
import { SectionWrapper } from "./wrappers/section";
import { SegmentedControlWrapper } from "./wrappers/segmented-control";
import { SelectWrapper } from "./wrappers/select";
import { SeparatorWrapper } from "./wrappers/separator";
import { SkeletonWrapper } from "./wrappers/skeleton";
import { SliderWrapper } from "./wrappers/slider";
import { SpacerWrapper } from "./wrappers/spacer";
import { SpinnerWrapper } from "./wrappers/spinner";
import { StackWrapper } from "./wrappers/stack";
import { SwitchWrapper } from "./wrappers/switch";
import { TabsWrapper } from "./wrappers/tabs";
import { TextWrapper } from "./wrappers/text";
import { TextareaWrapper } from "./wrappers/textarea";
import { ToastWrapper } from "./wrappers/toast";
import { ToggleWrapper } from "./wrappers/toggle";
import { ToggleGroupWrapper } from "./wrappers/toggle-group";
import { ToolbarWrapper } from "./wrappers/toolbar";
import { TooltipWrapper } from "./wrappers/tooltip";
import { TreeViewWrapper } from "./wrappers/tree-view";

// Re-export the generated catalog instance
export { catalog } from "./catalog.generated";
import { catalog as _catalog } from "./catalog.generated";

/**
 * Pre-built component registry mapping component type names to their
 * stream-ui wrapper renderers. Pass this to <Renderer registry={prototyperComponents} />.
 */
export const prototyperComponents: ComponentRegistry = {
  Accordion: AccordionWrapper,
  Alert: AlertWrapper,
  AlertDialog: AlertDialogWrapper,
  Autocomplete: AutocompleteWrapper,
  Avatar: AvatarWrapper,
  Badge: BadgeWrapper,
  Breadcrumb: BreadcrumbWrapper,
  Button: ButtonWrapper,
  Card: CardWrapper,
  Checkbox: CheckboxWrapper,
  CheckboxGroup: CheckboxGroupWrapper,
  Collapsible: CollapsibleWrapper,
  ColorPicker: ColorPickerWrapper,
  Column: ColumnWrapper,
  Columns: ColumnsWrapper,
  Container: ContainerWrapper,
  Combobox: ComboboxWrapper,
  CommandPalette: CommandPaletteWrapper,
  ContextMenu: ContextMenuWrapper,
  Dialog: DialogWrapper,
  Drawer: DrawerWrapper,
  Field: FieldWrapper,
  Fieldset: FieldsetWrapper,
  Flex: FlexWrapper,
  Form: FormWrapper,
  Grid: GridWrapper,
  Heading: HeadingWrapper,
  Icon: IconWrapper,
  Input: InputWrapper,
  InputGroup: InputGroupWrapper,
  Label: LabelWrapper,
  Layout: LayoutWrapper,
  Menu: MenuWrapper,
  Menubar: MenubarWrapper,
  Meter: MeterWrapper,
  NavigationMenu: NavigationMenuWrapper,
  NumberField: NumberFieldWrapper,
  Popover: PopoverWrapper,
  PreviewCard: PreviewCardWrapper,
  Progress: ProgressWrapper,
  RadioGroup: RadioGroupWrapper,
  ResizablePanel: ResizablePanelWrapper,
  Row: RowWrapper,
  ScrollArea: ScrollAreaWrapper,
  Section: SectionWrapper,
  SegmentedControl: SegmentedControlWrapper,
  Select: SelectWrapper,
  Separator: SeparatorWrapper,
  Skeleton: SkeletonWrapper,
  Slider: SliderWrapper,
  Spacer: SpacerWrapper,
  Spinner: SpinnerWrapper,
  Stack: StackWrapper,
  Switch: SwitchWrapper,
  Tabs: TabsWrapper,
  Text: TextWrapper,
  Textarea: TextareaWrapper,
  Toast: ToastWrapper,
  Toggle: ToggleWrapper,
  ToggleGroup: ToggleGroupWrapper,
  Toolbar: ToolbarWrapper,
  Tooltip: TooltipWrapper,
  TreeView: TreeViewWrapper,
};

/**
 * Validate that every component in the catalog has a matching renderer in the
 * registry, and vice versa. Returns arrays of missing/extra component names.
 */
export function validateRegistry(
  registry: ComponentRegistry = prototyperComponents,
  cat: Catalog = _catalog,
): { missingRenderers: string[]; extraRenderers: string[] } {
  const catalogNames = new Set(cat.componentNames());
  const registryNames = new Set(Object.keys(registry));

  const missingRenderers = [...catalogNames].filter(
    (n) => !registryNames.has(n),
  );
  const extraRenderers = [...registryNames].filter((n) => !catalogNames.has(n));

  for (const name of missingRenderers) {
    console.warn(
      `[compose] Catalog component '${name}' has no renderer in the registry`,
    );
  }
  for (const name of extraRenderers) {
    console.warn(`[compose] Registry renderer '${name}' is not in the catalog`);
  }

  return { missingRenderers, extraRenderers };
}

// Validate on module load (dev only)
if (process.env.NODE_ENV !== "production") {
  validateRegistry();
}
