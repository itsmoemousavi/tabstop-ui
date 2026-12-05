import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import TTextField from "./TTextField.vue";

function mountTextField(options: {
  props: {
    type?: "email" | "text" | "password";
    label: string;
    modelValue: string;
    hint?: string;
    error?: string;
    disabled?: boolean;
  };
}) {
  return mount(TTextField, {
    ...options,
  });
}

describe("TTextField", () => {
  it("links the label to the input", () => {
    const wrapper = mountTextField({
      props: { label: "Name", modelValue: "" },
    });

    expect(wrapper.get("label").attributes("for")).toBe(
      wrapper.get("input").attributes("id"),
    );
  });

  it("is not marked invalid when there is only a hint", () => {
    const wrapper = mountTextField({
      props: { label: "Name", modelValue: "", hint: "This is a hint" },
    });

    expect(wrapper.get("input").attributes("aria-invalid")).toBeUndefined();
  });

  it("is marked invalid when there is an error", () => {
    const wrapper = mountTextField({
      props: { label: "Name", modelValue: "", error: "This is an error" },
    });

    expect(wrapper.get("input").attributes("aria-invalid")).toBe("true");
  });

  it("describes the input with the hint, then the error", () => {
    const wrapper = mountTextField({
      props: {
        label: "Name",
        modelValue: "",
        hint: "This is a hint",
        error: "This is an error",
      },
    });

    const ids =
      wrapper.get("input").attributes("aria-describedby")?.split(" ") ?? [];

    const texts = ids.map((id) => {
      return wrapper.get(`[id="${id}"]`).text();
    });

    expect(texts).toEqual(["This is a hint", "This is an error"]);
  });

  it("emits the updated value properly", async () => {
    const wrapper = mountTextField({
      props: {
        label: "Name",
        modelValue: "",
      },
    });

    await wrapper.get("input").setValue("Test");
    expect(wrapper.emitted("update:modelValue")).toEqual([["Test"]]);
  });
});
