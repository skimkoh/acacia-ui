import { setProjectAnnotations } from "@storybook/react-vite";
import preview from "./preview";

// The Vitest addon runs the composed annotations' beforeAll hook.
setProjectAnnotations([preview]);
