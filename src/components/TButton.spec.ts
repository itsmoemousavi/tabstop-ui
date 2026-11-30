import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import TButton from "./TButton.vue";

function mountButton() {
  return mount(TButton, {
    slots: { default: "Button" },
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
});
