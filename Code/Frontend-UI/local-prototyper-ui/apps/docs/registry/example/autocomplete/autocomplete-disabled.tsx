import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/registry/ui/autocomplete";

const items = ["React", "Vue", "Svelte"];

export default function AutocompleteDisabled() {
  return (
    <Autocomplete items={items} disabled>
      <AutocompleteInput placeholder="Disabled autocomplete" />
      <AutocompleteContent>
        <AutocompleteList>
          {(item) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}
