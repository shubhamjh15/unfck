"use client";

import { useEffect, useState } from "react";
import { I } from "@/components/icons";
import type { ToolDef } from "@/registry/types";
import type { WorkedCase } from "@/registry/worked-cases";
import type { ToolExample } from "@/registry/content";
import { track } from "@/runtime/analytics";
import { missingCapabilities } from "@/runtime/capabilities";
import { CUSTOM } from "./custom";
import "./custom/registry";
import { FileTool } from "./FileTool";
import { FormTool } from "./FormTool";
import { GenerateTool } from "./GenerateTool";
import { TextTool } from "./TextTool";

export default function ToolRunner({ tool, example, cases }: { tool: ToolDef; example?: ToolExample; cases?: WorkedCase[] }) {
  const [missing, setMissing] = useState<string[]>([]);
  useEffect(() => {
    track("tool_viewed", { tool: tool.id });
    missingCapabilities(tool.capabilities).then(setMissing);
  }, [tool]);

  // a tool with its own component uses it, even when a plain engine sits behind it (coin, dice)
  const Custom = tool.component ? CUSTOM[tool.component] : null;
  return (
    <>
      {missing.length > 0 && (
        <div className="msg msg--warn" role="alert" style={{ border: "1px solid var(--line)", borderRadius: 10, marginBottom: 12 }}>
          <I.warn size={16} />
          <span>
            Your browser is missing {missing.join(", ")}, which this tool needs. It may not work here; try a recent Chrome, Edge, Firefox or Safari.
          </span>
        </div>
      )}
      {Custom ? (
        <Custom tool={tool} />
      ) : tool.kind === "text" || tool.kind === "text2" ? (
        <TextTool tool={tool} example={example} cases={cases} />
      ) : tool.kind === "file" ? (
        <FileTool tool={tool} />
      ) : tool.kind === "form" ? (
        <FormTool tool={tool} example={example} cases={cases} />
      ) : tool.kind === "generate" ? (
        <GenerateTool tool={tool} />
      ) : (
        <p className="msg msg--error">This tool's interface failed to load. Reload the page to try again.</p>
      )}
    </>
  );
}
