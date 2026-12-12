<template>
  <div class="shapla-toggle-panel" :class="panelClass">
    <button
      :id="headingId"
      class="shapla-toggle-panel__heading"
      :class="headingClasses"
      type="button"
      :aria-expanded="state.isSelected"
      :aria-controls="panelBodyId"
      @click.prevent="toggleActive"
    >
      <span class="shapla-toggle-panel__title">
        <span class="shapla-toggle-panel__title-text">
          <slot name="title">
            {{ name }}
          </slot>
        </span>
        <span
          v-if="subtext"
          class="shapla-toggle-panel__title-subtext"
          v-html="subtext"
        ></span>
      </span>
      <span
        class="shapla-toggle-panel__icon"
        :class="`is-icon-${toggleIconPosition}`"
      >
        <template v-if="state.isSelected">
          <slot name="icon-close">
            <ToggleIcon icon="minus" />
          </slot>
        </template>
        <template v-if="!state.isSelected">
          <slot name="icon-open">
            <ToggleIcon icon="plus" />
          </slot>
        </template>
      </span>
    </button>
    <div
      :id="panelBodyId"
      class="shapla-toggle-panel__body"
      :class="panelBodyClass"
      role="region"
      :aria-labelledby="headingId"
    >
      <div class="shapla-toggle-panel__content">
        <slot :active="state.isSelected" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import ToggleIcon from "./toggleIcon.vue";
import type { ToggleGroupContext } from "./Helper";
import createUUID from "./Helper";
import {
  computed,
  defineProps,
  inject,
  onBeforeUnmount,
  PropType,
  reactive,
} from "vue";

const props = defineProps({
  name: { type: String, required: true },
  subtext: { type: String, default: null, required: false },
  selected: { type: Boolean, default: false },
  iconPosition: {
    type: String as PropType<"left" | "right">,
    default: undefined,
    validator: (value: string) => -1 !== ["left", "right"].indexOf(value),
  },
  boxedMode: { type: Boolean, default: undefined },
  showDivider: { type: Boolean, default: undefined },
  titleColor: {
    type: String as PropType<"default" | "primary" | "secondary">,
    default: undefined,
    validator: (value: string) =>
      -1 !== ["default", "primary", "secondary"].indexOf(value),
  },
});

const state = reactive({
  isSelected: props.selected,
  isOverflowVisible: props.selected,
});

const toggleId = createUUID();
const headingId = `${toggleId}-heading`;
const panelBodyId = `${toggleId}-body`;
const toggles = inject<ToggleGroupContext | undefined>(
  "ShaplaTogglesProvider",
  undefined,
);

const toggleIconPosition = computed(
  () => props.iconPosition ?? toggles?.options.iconPosition ?? "left",
);
const toggleShowDivider = computed(
  () => props.showDivider ?? toggles?.options.showDivider ?? true,
);
const toggleBoxedMode = computed(
  () => props.boxedMode ?? toggles?.options.boxedMode ?? true,
);
const toggleTitleColor = computed(
  () => props.titleColor ?? toggles?.options.titleColor ?? "default",
);

const panelClass = computed(() => {
  const classes = ["shapla-toggle-panel--default"];
  if (!toggleShowDivider.value && !toggleBoxedMode.value)
    classes.push("shapla-toggle-panel--no-divider");
  if (toggleBoxedMode.value) classes.push("shapla-toggle-panel--boxed-mode");
  if (state.isSelected) classes.push("is-selected");

  return classes;
});

const headingClasses = computed(() => {
  const classes = [];
  if (toggleIconPosition.value !== "left")
    classes.push(`has-icon-${toggleIconPosition.value}`);
  if (toggleTitleColor.value !== "default")
    classes.push(`is-color-${toggleTitleColor.value}`);
  return classes;
});
const panelBodyClass = computed(() => {
  return {
    "is-active": state.isSelected,
    "is-overflow-visible": state.isOverflowVisible,
  };
});

const toggleActive = () => {
  if (!state.isSelected) toggles?.toggle(toggleId);
  state.isSelected = !state.isSelected;
  state.isOverflowVisible = state.isSelected;
};

const unregister = toggles?.register(toggleId, () => {
  state.isSelected = false;
  state.isOverflowVisible = false;
});

onBeforeUnmount(() => unregister?.());
</script>

<style lang="scss">
@use "shapla-css/src/index.scss" as shapla;

@include shapla.toggles;

.shapla-toggle-panel__heading {
  appearance: none;
  background: none;
  border: 0;
  cursor: pointer;
  font-family: inherit;
  text-align: left;
  width: 100%;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -2px;
  }
}
</style>
