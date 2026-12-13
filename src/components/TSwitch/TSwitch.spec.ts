import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import TSwitch from "./TSwitch.vue";

function mountSwitch(
  options: {
    props?: { modelValue?: boolean; disabled?: boolean };
    attrs?: { class?: string; role?: string };
  } = {},
) {
  return mount(TSwitch, {
    props: { label: "Test", modelValue: false, ...options.props },
    attrs: options.attrs,
  });
}

describe("TSwitch", () => {
  it("links the label to the input", () => {
    const wrapper = mountSwitch();

    expect(wrapper.get("label").attributes("for")).toBe(
      wrapper.get("input").element.id,
    );
  });

  it("has checkbox type and switch role", () => {
    const wrapper = mountSwitch();

    expect(wrapper.get("input").attributes("type")).toBe("checkbox");
    expect(wrapper.get("input").attributes("role")).toBe("switch");
  });

  it("sets disabled attribute on input", () => {
    const wrapper = mountSwitch({ props: { disabled: true } });

    expect(wrapper.get("input").attributes("disabled")).toBeDefined();
    expect(wrapper.attributes("disabled")).toBeUndefined();
  });

  it("checked follows the model", () => {
    const wrapper = mountSwitch({ props: { modelValue: true } });

    expect(wrapper.get<HTMLInputElement>("input").element.checked).toBe(true);
  });

  it("emits update:modelValue with true when checked", async () => {
    const wrapper = mountSwitch();

    await wrapper.get("input").setValue(true);

    expect(wrapper.emitted("update:modelValue")).toEqual([[true]]);
  });

  it("ignores a role override", () => {
    const wrapper = mountSwitch({ attrs: { role: "button" } });

    expect(wrapper.get("input").attributes("role")).toBe("switch");
  });
});
