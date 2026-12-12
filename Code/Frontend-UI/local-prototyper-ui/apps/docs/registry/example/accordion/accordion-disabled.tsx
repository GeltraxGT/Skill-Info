import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/registry/ui/accordion";

export default function AccordionDisabled() {
  return (
    <Accordion disabled>
      <AccordionItem>
        <AccordionTrigger>What is Prototyper UI?</AccordionTrigger>
        <AccordionContent>
          A composable, design-first React component library built on Base UI
          primitives.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger>How do I install components?</AccordionTrigger>
        <AccordionContent>
          Use the shadcn CLI to add components to your project.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger>Can I customize the styling?</AccordionTrigger>
        <AccordionContent>
          Yes. All components use Tailwind CSS and expose data-slot attributes
          for targeted styling.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
