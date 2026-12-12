# Questionnaire (`questionnaire`) — PanelUI Native

One question at a time, with progress, validation and a way back.

- **Category:** Forms and input
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/questionnaire/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-svg`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../icons`, `../../primitives/refs`, `../../primitives/text`, `../../utils/cn`, `../button`, `../frame`, `../input`
- **Exports:** `Questionnaire`, `QuestionnaireActionProps`, `QuestionnaireActionState`, `QuestionnaireAnswers`, `QuestionnaireChoiceProps`, `QuestionnaireChoicesProps`, `QuestionnaireDescriptionProps`, `QuestionnaireErrorProps`, `QuestionnaireFooterProps`, `QuestionnaireInputProps`, `QuestionnaireItemDefinition`, `QuestionnaireItemProps`, `QuestionnaireItemStatus`, `QuestionnaireProgressProps`, `QuestionnaireProgressState`, `QuestionnaireProgressVariant`, `QuestionnaireProps`, `QuestionnaireQuestionProps`, `QuestionnaireShortcutMode`, `QuestionnaireTitleProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Questionnaire } from 'panelui-native';
```

```tsx
<Questionnaire />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
