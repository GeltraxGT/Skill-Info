export interface IconLibrary {
  name: string;
  displayName: string;
  packages: string[];
  importTemplate: string;
  iconMap: Record<string, string>;
}

export const ICON_LIBRARIES: Record<string, IconLibrary> = {
  lucide: {
    name: "lucide",
    displayName: "Lucide",
    packages: ["lucide-react"],
    importTemplate: 'import { {icon} } from "lucide-react"',
    iconMap: {
      X: "X",
      Check: "Check",
      ChevronDown: "ChevronDown",
      ChevronUp: "ChevronUp",
      ChevronRight: "ChevronRight",
      Search: "Search",
      Plus: "Plus",
      Minus: "Minus",
      Eye: "Eye",
      EyeOff: "EyeOff",
    },
  },
  tabler: {
    name: "tabler",
    displayName: "Tabler Icons",
    packages: ["@tabler/icons-react"],
    importTemplate: 'import { {icon} } from "@tabler/icons-react"',
    iconMap: {
      X: "IconX",
      Check: "IconCheck",
      ChevronDown: "IconChevronDown",
      ChevronUp: "IconChevronUp",
      ChevronRight: "IconChevronRight",
      Search: "IconSearch",
      Plus: "IconPlus",
      Minus: "IconMinus",
      Eye: "IconEye",
      EyeOff: "IconEyeOff",
    },
  },
  phosphor: {
    name: "phosphor",
    displayName: "Phosphor Icons",
    packages: ["@phosphor-icons/react"],
    importTemplate: 'import { {icon} } from "@phosphor-icons/react"',
    iconMap: {
      X: "X",
      Check: "Check",
      ChevronDown: "CaretDown",
      ChevronUp: "CaretUp",
      ChevronRight: "CaretRight",
      Search: "MagnifyingGlass",
      Plus: "Plus",
      Minus: "Minus",
      Eye: "Eye",
      EyeOff: "EyeSlash",
    },
  },
  heroicons: {
    name: "heroicons",
    displayName: "Heroicons",
    packages: ["@heroicons/react"],
    importTemplate: 'import { {icon} } from "@heroicons/react/24/outline"',
    iconMap: {
      X: "XMarkIcon",
      Check: "CheckIcon",
      ChevronDown: "ChevronDownIcon",
      ChevronUp: "ChevronUpIcon",
      ChevronRight: "ChevronRightIcon",
      Search: "MagnifyingGlassIcon",
      Plus: "PlusIcon",
      Minus: "MinusIcon",
      Eye: "EyeIcon",
      EyeOff: "EyeSlashIcon",
    },
  },
  remix: {
    name: "remix",
    displayName: "Remix Icons",
    packages: ["@remixicon/react"],
    importTemplate: 'import { {icon} } from "@remixicon/react"',
    iconMap: {
      X: "RiCloseLine",
      Check: "RiCheckLine",
      ChevronDown: "RiArrowDownSLine",
      ChevronUp: "RiArrowUpSLine",
      ChevronRight: "RiArrowRightSLine",
      Search: "RiSearchLine",
      Plus: "RiAddLine",
      Minus: "RiSubtractLine",
      Eye: "RiEyeLine",
      EyeOff: "RiEyeOffLine",
    },
  },
};

export const DEFAULT_ICON_LIBRARY = "lucide";
export const ICON_LIBRARY_NAMES = Object.keys(ICON_LIBRARIES);
