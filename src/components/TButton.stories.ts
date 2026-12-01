import preview from "../../.storybook/preview";
import TButton from "./TButton.vue";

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
});

export const Primary = meta.story({
  args: { variant: "primary" },
});
export const Secondary = meta.story({ args: { variant: "secondary" } });
