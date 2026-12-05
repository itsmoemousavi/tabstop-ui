import preview from "../../../.storybook/preview";
import TTextField from "./TTextField.vue";

const meta = preview.meta({
  title: "Components/TTextField",
  component: TTextField,
  argTypes: {
    type: { control: "select", options: ["text", "email", "password"] },
    disabled: { control: "boolean" },
  },
  args: { label: "Email", modelValue: "", type: "email" },
  tags: ["autodocs"],
});

export const Default = meta.story({});

export const WithHint = meta.story({
  args: { hint: "We never share it." },
});

export const WithError = meta.story({
  args: { modelValue: "jane@example", error: "Enter a full email address." },
});

export const Disabled = meta.story({
  args: { modelValue: "jane@example.com", disabled: true },
});
