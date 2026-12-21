"use client";

import {
  createTabsController,
  TabsList,
  TabsPanel,
  Tabs as TabsPrimitive,
  TabsTab,
  TabsTabIcon,
} from "@ui-sdk/react/tabs";
import type React from "react";
import { cn } from "@/lib/utils";

/*
 * UI SDK's tabs as an app's bottom bar: the list is a `tablist` named
 * "Main" unless you name it, one tab stop, the arrow keys moving between
 * items by the reading direction (selecting them unless
 * `activation="manual"`, which waits for Enter or Space, as links want).
 * Each item opens the content of the same `value`, which unmounts when
 * another is selected unless it's `keepMounted`. The selected item is
 * `data-selected`. An item rendered as a link keeps its tab role.
 */

export { createTabsController as createBottomNavigationController };

type TabsPrimitiveProps = React.ComponentProps<typeof TabsPrimitive>;

export type BottomNavigationProps = Omit<TabsPrimitiveProps, "className"> & {
  /** Classes for the root, merged with its own. */
  className?: string;
};

export const BottomNavigation = (props: BottomNavigationProps) => {
  const { className, ...rest } = props;

  return (
    <TabsPrimitive
      className={cn(
        "min-h-[calc(var(--spacing)*14+env(safe-area-inset-bottom,0px))] w-full",
        className
      )}
      {...rest}
    />
  );
};

export type BottomNavigationListProps = Omit<
  React.ComponentProps<typeof TabsList>,
  "className"
> & {
  /** Classes for the bar, merged with its own. */
  className?: string;
};

/**
 * The bar, fixed to the bottom of the viewport and clear of the home
 * indicator (`safe-area-inset-bottom`). Pass `static` in a class to place it
 * in a layout of your own.
 */
export const BottomNavigationList = (props: BottomNavigationListProps) => {
  const { "aria-label": ariaLabel = "Main", className, ...rest } = props;

  return (
    <TabsList
      aria-label={ariaLabel}
      className={cn(
        "border-t bg-background/60 backdrop-blur-sm fixed inset-x-0 bottom-0 z-10 flex min-h-14 w-full shrink-0 items-stretch justify-around pb-[env(safe-area-inset-bottom,0px)]",
        className
      )}
      {...rest}
    />
  );
};

export type BottomNavigationItemProps = Omit<
  React.ComponentProps<typeof TabsTab>,
  "className"
> & {
  /** Classes for the item, merged with its own. */
  className?: string;
};

/**
 * One destination. Give an item with only an icon an `aria-label`. A
 * disabled item keeps its focus, as the tabs pattern asks, but never
 * selects.
 */
export const BottomNavigationItem = (props: BottomNavigationItemProps) => {
  const { className, ...rest } = props;

  return (
    <TabsTab
      className={cn(
        "gap-0.5 p-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-selected:text-primary data-disabled:opacity-64 motion-reduce:transition-none [&_svg:not([class*='size-'])]:size-5 has-data-[slot=bottom-navigation-item-label]:[&_svg:not([class*='size-'])]:size-4 group/bottom-navigation-item relative flex min-h-11 min-w-0 flex-1 cursor-pointer select-none flex-col items-center justify-center outline-none data-disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      {...rest}
    />
  );
};

export type BottomNavigationItemIconProps = Omit<
  React.ComponentProps<typeof TabsTabIcon>,
  "className"
> & {
  /** Classes for the icon wrapper, merged with its own. */
  className?: string;
};

/** The item's icon, kept out of its name. `mirror` flips one that points a way in RTL. */
export const BottomNavigationItemIcon = (
  props: BottomNavigationItemIconProps
) => {
  const { className, ...rest } = props;

  return (
    <TabsTabIcon
      className={cn(
        "relative flex items-center justify-center",
        className
      )}
      {...rest}
    />
  );
};

export const BottomNavigationItemLabel = (
  props: React.ComponentProps<"span">
) => {
  const { className, ...rest } = props;

  return (
    <span
      className={cn("text-xs font-medium truncate", className)}
      data-slot="bottom-navigation-item-label"
      {...rest}
    />
  );
};

export type BottomNavigationContentProps = Omit<
  React.ComponentProps<typeof TabsPanel>,
  "className"
> & {
  /** Classes for the section, merged with its own. */
  className?: string;
};

export const BottomNavigationContent = (
  props: BottomNavigationContentProps
) => {
  const { className, ...rest } = props;

  return (
    <TabsPanel
      className={cn("outline-none min-h-0 flex-1", className)}
      {...rest}
    />
  );
};
