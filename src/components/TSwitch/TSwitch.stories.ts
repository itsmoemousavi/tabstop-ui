import preview from "../../../.storybook/preview";
import TSwitch from "./TSwitch.vue";

const meta = preview.meta({
  title: "Components/TSwitch",
  component: TSwitch,
  argTypes: {
    disabled: { control: "boolean" },
  },
  args: { label: "Email notifications", modelValue: false },
  tags: ["autodocs"],
});

export const Default = meta.story({});

export const Checked = meta.story({
  args: { modelValue: true },
});

export const Disabled = meta.story({
  args: { disabled: true },
});

export const CheckedDisabled = meta.story({
  args: { modelValue: true, disabled: true },
});
