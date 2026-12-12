"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/ui/navigation-menu";

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[400px] gap-1 md:w-[500px] md:grid-cols-2">
              <NavigationMenuLink href="#">
                <div>
                  <div className="font-medium">Introduction</div>
                  <p className="text-muted-foreground text-xs leading-snug">
                    Learn the basics and get up and running quickly.
                  </p>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink href="#">
                <div>
                  <div className="font-medium">Installation</div>
                  <p className="text-muted-foreground text-xs leading-snug">
                    Step-by-step guide to install and configure.
                  </p>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink href="#">
                <div>
                  <div className="font-medium">Typography</div>
                  <p className="text-muted-foreground text-xs leading-snug">
                    Styles for headings, paragraphs, and lists.
                  </p>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink href="#">
                <div>
                  <div className="font-medium">CLI</div>
                  <p className="text-muted-foreground text-xs leading-snug">
                    Add components using the command line.
                  </p>
                </div>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[400px] gap-1 md:w-[500px] md:grid-cols-2">
              <NavigationMenuLink href="#">
                <div>
                  <div className="font-medium">Button</div>
                  <p className="text-muted-foreground text-xs leading-snug">
                    Trigger actions and events.
                  </p>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink href="#">
                <div>
                  <div className="font-medium">Dialog</div>
                  <p className="text-muted-foreground text-xs leading-snug">
                    Modal and non-modal overlays.
                  </p>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink href="#">
                <div>
                  <div className="font-medium">Select</div>
                  <p className="text-muted-foreground text-xs leading-snug">
                    Pick a value from a dropdown list.
                  </p>
                </div>
              </NavigationMenuLink>
              <NavigationMenuLink href="#">
                <div>
                  <div className="font-medium">Tabs</div>
                  <p className="text-muted-foreground text-xs leading-snug">
                    Organize content into tabbed panels.
                  </p>
                </div>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            Documentation
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
