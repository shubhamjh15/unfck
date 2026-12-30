import dynamic from "next/dynamic";
import { createElement } from "react";
import type { ComponentType } from "react";
import type { ToolDef } from "@/registry/types";

/** Bespoke tool UIs, each lazy-loaded so they never weigh down other pages. */
export const CUSTOM: Record<string, ComponentType<{ tool: ToolDef }>> = {};
export const registerCustom = (name: string, loader: () => Promise<{ default: ComponentType<{ tool: ToolDef }> }>) => {
  CUSTOM[name] = dynamic(loader, { ssr: false, loading: () => createElement("div", { className: "tp__hold" }) });
};
