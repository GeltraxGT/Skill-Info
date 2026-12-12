"use client";

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface BreadcrumbItemDef {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItemDef[];
  separator?: string;
}

export function BreadcrumbWrapper({
  props,
  emit,
}: ComponentRenderProps<BreadcrumbProps>) {
  const { items = [], separator } = props;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <span key={item.label + index} className="contents">
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    href={item.href ?? "#"}
                    onClick={(e) => {
                      e.preventDefault();
                      emit("navigate", e.nativeEvent);
                    }}
                  >
                    {item.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && (
                <BreadcrumbSeparator>
                  {separator ?? undefined}
                </BreadcrumbSeparator>
              )}
            </span>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
