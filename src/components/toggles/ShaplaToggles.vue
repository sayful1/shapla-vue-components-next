<template>
  <div class="shapla-toggles" :data-id="toggleId">
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { defineProps, PropType, provide } from "vue";
import createUUID, { type ToggleGroupContext } from "./Helper";

const props = defineProps({
  accordion: { type: Boolean, default: true },
  iconPosition: {
    type: String as PropType<"left" | "right">,
    default: "left",
    validator: (value: string) => -1 !== ["left", "right"].indexOf(value),
  },
  boxedMode: { type: Boolean, default: true },
  showDivider: { type: Boolean, default: true },
  titleColor: {
    type: String as PropType<"default" | "primary" | "secondary">,
    default: "default",
    validator: (value: string) =>
      -1 !== ["default", "primary", "secondary"].indexOf(value),
  },
});

const toggleId = createUUID();
const registeredToggles = new Map<string, () => void>();

const group: ToggleGroupContext = {
  uuid: toggleId,
  options: props,
  register(id, close) {
    registeredToggles.set(id, close);
    return () => registeredToggles.delete(id);
  },
  toggle(id) {
    if (!props.accordion) return;

    registeredToggles.forEach((close, registeredId) => {
      if (registeredId !== id) close();
    });
  },
};

provide("ShaplaTogglesProvider", group);
</script>
