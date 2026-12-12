import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/registry/ui/accordion";

export default function AccordionDemo() {
  return (
    <Accordion>
      <AccordionItem>
        <AccordionTrigger>What is Prototyper UI?</AccordionTrigger>
        <AccordionContent>
          A composable, design-first React component library built on Base UI
          primitives. It features shadcn-compatible distribution with copy-paste
          components.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger>How do I install components?</AccordionTrigger>
        <AccordionContent>
          Use the shadcn CLI to add components to your project. Each component
          is a standalone file you can customize freely.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger>Can I customize the styling?</AccordionTrigger>
        <AccordionContent>
          Yes. All components use Tailwind CSS and expose data-slot attributes
          for targeted styling. You own the source code and can modify anything.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
