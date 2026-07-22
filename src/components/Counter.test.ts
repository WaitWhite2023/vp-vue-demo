import { describe, it, expect, beforeEach } from "vite-plus/test";
import { mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import Counter from "./Counter.vue";

describe("Counter.vue", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("renders initial count of 0", () => {
    const wrapper = mount(Counter);
    expect(wrapper.text()).toContain("0");
  });

  it("increments count when + button clicked", async () => {
    const wrapper = mount(Counter);
    const buttons = wrapper.findAll("button");
    await buttons[buttons.length - 1].trigger("click");
    expect(wrapper.text()).toContain("1");
  });

  it("decrements count when - button clicked", async () => {
    const wrapper = mount(Counter);
    const buttons = wrapper.findAll("button");
    await buttons[0].trigger("click");
    expect(wrapper.text()).toContain("-1");
  });

  it("resets count to 0 when reset button clicked", async () => {
    const wrapper = mount(Counter);
    const buttons = wrapper.findAll("button");
    // 先点 + 两次到 2
    await buttons[buttons.length - 1].trigger("click");
    await buttons[buttons.length - 1].trigger("click");
    // 中间是 reset
    await buttons[1].trigger("click");
    expect(wrapper.text()).toContain("0");
  });
});
