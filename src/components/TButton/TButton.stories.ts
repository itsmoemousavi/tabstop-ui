import preview from "../../../.storybook/preview";
import TButton from "./TButton.vue";
import { ref } from "vue";

const meta = preview.meta({
  title: "Components/TButton",
  component: TButton,
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    disabled: { control: "boolean" },
  },
  render: (args) => ({
    components: { TButton },
    setup: () => ({ args }),
    template: '<TButton v-bind="args">Button</TButton>',
  }),
  tags: ["autodocs"],
});

export const Primary = meta.story({
  args: { variant: "primary" },
});
export const Secondary = meta.story({ args: { variant: "secondary" } });
export const OverrideTokens = meta.story({
  render: () => ({
    components: { TButton },
    template: `<div :style="{'--t-color-primary': '#c2d23a','--t-radius':'0px'}"><TButton>Override Tokens</TButton></div>`,
  }),
});

// e2e/TButton.e2e.ts reads [data-testid="clicks"]
export const ClickCounter = meta.story({
  render: () => ({
    components: { TButton },
    setup: () => {
      const clicks = ref(0);
      return { clicks };
    },
    template: `<div><TButton @click="clicks++">Click</TButton><p data-testid="clicks">Clicks: {{clicks}}</p></div>`,
  }),
});
