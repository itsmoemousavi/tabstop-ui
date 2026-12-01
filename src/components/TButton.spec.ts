import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import TButton from "./TButton.vue";

function mountButton(
  options: {
    props?: { variant?: "primary" | "secondary"; disabled?: boolean };
    attrs?: { type?: string };
  } = {},
) {
  return mount(TButton, {
    slots: { default: "Button" },
    ...options,
  });
}

describe("TButton", () => {
  it("renders its slot content", () => {
    const wrapper = mountButton();

    expect(wrapper.text()).toBe("Button");
  });

  it('defaults to type="button"', () => {
    const wrapper = mountButton();

    expect(wrapper.attributes("type")).toBe("button");
  });

  it('defaults to variant="primary"', () => {
    const wrapper = mountButton();
    expect(wrapper.classes()).toContain("primary");
    expect(wrapper.classes()).not.toContain("secondary");
  });

  it('passes variant props as "secondary"', () => {
    const wrapper = mountButton({ props: { variant: "secondary" } });
    expect(wrapper.classes()).toContain("secondary");
    expect(wrapper.classes()).not.toContain("primary");
  });

  it('passes type="submit" to override default type', () => {
    const wrapper = mountButton({ attrs: { type: "submit" } });

    expect(wrapper.attributes("type")).toBe("submit");
  });

  it("is not disabled by default", () => {
    const wrapper = mountButton();

    expect(wrapper.attributes("disabled")).toBeUndefined();
  });

  it("sets the disabled attribute when disabled", () => {
    const wrapper = mountButton({ props: { disabled: true } });

    expect(wrapper.attributes("disabled")).toBeDefined();
  });
});
