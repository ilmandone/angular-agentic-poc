import { FrontendToolConfig, RegisterComponentConfig } from '@copilotkit/angular';

// Code from Manfred Steyer workshop

//#region Tool definition

const TERMINAL_TOOL_HINT =
  `\n\nCalling this tool ENDS your turn — the agent is not invoked again ` +
  `afterwards. Do all data gathering and other tool calls BEFORE it, and emit ` +
  `it (together with any other end-of-turn widgets) as the LAST tool calls of ` +
  `the turn.`;

function withTerminalHint(description: string | undefined): string {
  if (!description) {
    return TERMINAL_TOOL_HINT.trimStart();
  }
  if (description.includes(TERMINAL_TOOL_HINT)) {
    return description;
  }
  return description + TERMINAL_TOOL_HINT;
}

/**
 * Enrich the frontend tool definition with the terminal hint definition
 * @param tool
 */
export function createFrontendTool<Args extends Record<string, unknown>>(
  tool: FrontendToolConfig<Args>,
): FrontendToolConfig<Args> {
  if (tool.followUp === false) {
    return { ...tool, description: withTerminalHint(tool.description) };
  }
  return tool;
}

/**
 * Enrich the component tool definition with the terminal hint definition
 * @param component
 */
export function createComponentTool<Args extends Record<string, unknown>>(
  component: RegisterComponentConfig<Args>,
): RegisterComponentConfig<Args> {
  if (component.followUp === false) {
    return {
      ...component,
      description: withTerminalHint(component.description),
    };
  }
  return component;
}

//#endregion


