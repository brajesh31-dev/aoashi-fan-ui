/** DOM selectors for the Five-a-side Board panel. These are not a network API. */
export type ControlId = "shape" | "position" | "assign" | "undo" | "reset";
export type OutputId = "summary" | "squad" | "field" | "status";
export type ComponentSlug = "five-a-side-board";
export type FixtureAction = {kind: "click"; selector: string} | {kind: "value"; selector: string; value: string};
export interface ExampleScenario {
  component: ComponentSlug;
  title: string;
  description: string;
  actions: FixtureAction[];
  expected: {selector: string; text: string};
}
export interface InitialControlState {
  value: string | null;
  checked: boolean | null;
  disabled: boolean;
}
export interface InitialState {
  summary: string;
  status: string;
  controls: Partial<Record<ControlId, InitialControlState>>;
}
