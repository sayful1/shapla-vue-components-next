import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { ShaplaToggle, ShaplaToggles } from "../../src/index";

const mountGroup = (
  props: Record<string, unknown> = {},
  children = [h(ShaplaToggle, { name: "One" }), h(ShaplaToggle, { name: "Two" })]
) =>
  mount(ShaplaToggles, {
    props,
    slots: { default: () => children },
  });

describe("ShaplaToggles", () => {
  test("opening a toggle closes its sibling in accordion mode", async () => {
    const wrapper = mountGroup();
    const buttons = wrapper.findAll(".shapla-toggle-panel__heading");

    await buttons[0].trigger("click");
    await buttons[1].trigger("click");

    expect(buttons[0].attributes("aria-expanded")).toBe("false");
    expect(buttons[1].attributes("aria-expanded")).toBe("true");
  });

  test("keeps multiple toggles open when accordion mode is disabled", async () => {
    const wrapper = mountGroup({ accordion: false });
    const buttons = wrapper.findAll(".shapla-toggle-panel__heading");

    await buttons[0].trigger("click");
    await buttons[1].trigger("click");

    expect(buttons[0].attributes("aria-expanded")).toBe("true");
    expect(buttons[1].attributes("aria-expanded")).toBe("true");
  });

  test("does not coordinate toggles across groups", async () => {
    const firstGroup = mountGroup();
    const secondGroup = mountGroup();
    const firstButton = firstGroup.find(".shapla-toggle-panel__heading");
    const secondButton = secondGroup.find(".shapla-toggle-panel__heading");

    await firstButton.trigger("click");
    await secondButton.trigger("click");

    expect(firstButton.attributes("aria-expanded")).toBe("true");
    expect(secondButton.attributes("aria-expanded")).toBe("true");
  });

  test("standalone toggles work without a group", async () => {
    const wrapper = mount(ShaplaToggle, { props: { name: "Standalone" } });
    const button = wrapper.find("button");

    await button.trigger("click");

    expect(button.attributes("aria-expanded")).toBe("true");
  });

  test("child options override group options, including false values", () => {
    const wrapper = mountGroup(
      {
        iconPosition: "right",
        boxedMode: true,
        showDivider: true,
        titleColor: "primary",
      },
      [
        h(ShaplaToggle, { name: "Inherited" }),
        h(ShaplaToggle, {
          name: "Overridden",
          iconPosition: "left",
          boxedMode: false,
          showDivider: false,
          titleColor: "default",
        }),
      ]
    );
    const panels = wrapper.findAll(".shapla-toggle-panel");

    expect(panels[0].classes()).toContain("shapla-toggle-panel--boxed-mode");
    expect(panels[0].find(".shapla-toggle-panel__heading").classes()).toContain(
      "has-icon-right"
    );
    expect(panels[0].find(".shapla-toggle-panel__heading").classes()).toContain(
      "is-color-primary"
    );
    expect(panels[1].classes()).toContain("shapla-toggle-panel--no-divider");
    expect(panels[1].classes()).not.toContain("shapla-toggle-panel--boxed-mode");
    expect(panels[1].find(".shapla-toggle-panel__heading").classes()).not.toContain(
      "has-icon-right"
    );
    expect(panels[1].find(".shapla-toggle-panel__heading").classes()).not.toContain(
      "is-color-primary"
    );
  });

  test("reacts to changes in group options", async () => {
    const wrapper = mountGroup({
      iconPosition: "right",
      boxedMode: true,
      showDivider: true,
      titleColor: "primary",
    });
    const panel = wrapper.find(".shapla-toggle-panel");
    const heading = wrapper.find(".shapla-toggle-panel__heading");

    expect(heading.classes()).toContain("has-icon-right");
    await wrapper.setProps({
      iconPosition: "left",
      boxedMode: false,
      showDivider: false,
      titleColor: "secondary",
    });

    expect(heading.classes()).not.toContain("has-icon-right");
    expect(heading.classes()).toContain("is-color-secondary");
    expect(panel.classes()).toContain("shapla-toggle-panel--no-divider");
    expect(panel.classes()).not.toContain("shapla-toggle-panel--boxed-mode");
  });

  test("uses selected as the initial state and exposes accessible controls", async () => {
    const wrapper = mountGroup({}, [
      h(ShaplaToggle, { name: "Selected", selected: true }),
    ]);
    const button = wrapper.find("button");
    const body = wrapper.find("[role='region']");

    expect(button.attributes("type")).toBe("button");
    expect(button.attributes("aria-expanded")).toBe("true");
    expect(button.attributes("aria-controls")).toBe(body.attributes("id"));
    expect(body.attributes("aria-labelledby")).toBe(button.attributes("id"));

    await button.trigger("click");
    expect(button.attributes("aria-expanded")).toBe("false");
  });

  test("unregisters a child when it is unmounted", async () => {
    const showRemoved = ref(true);
    const Harness = defineComponent(() => () =>
      h(ShaplaToggles, {}, {
        default: () => [
          showRemoved.value ? h(ShaplaToggle, { name: "Removed" }) : null,
          h(ShaplaToggle, { name: "Remaining" }),
        ],
      })
    );
    const wrapper = mount(Harness);

    showRemoved.value = false;
    await nextTick();
    await wrapper.find("button").trigger("click");

    expect(wrapper.find("button").attributes("aria-expanded")).toBe("true");
  });
});