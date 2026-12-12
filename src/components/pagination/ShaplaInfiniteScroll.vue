<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

const emit = defineEmits<{
  paginate: [];
}>();
const props = withDefaults(
  defineProps<{
    loading?: boolean;
    hasMoreItems?: boolean;
    textNoItems?: string;
    textLoadMore?: string;
  }>(),
  {
    loading: false,
    hasMoreItems: false,
    textNoItems: "No more items available.",
    textLoadMore: "Load More Items",
  },
);
const sentinelElement = ref<HTMLDivElement>(null);
let observer = null;

const onPaginate = () => {
  emit("paginate");
};

const initIntersectionObserver = () => {
  const options = {
    root: null, // viewport
    rootMargin: "100px", // load when 100px from viewport
    threshold: 0.1,
  };

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !props.loading && props.hasMoreItems) {
        onPaginate();
      }
    });
  }, options);

  if (sentinelElement.value) {
    observer.observe(sentinelElement.value);
  }
};

onMounted(() => {
  initIntersectionObserver();
});

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
});
</script>

<template>
  <div class="shapla-infinite-scroll-container">
    <a
      class="shapla-infinite-scroll"
      :class="{
        'is-loading': loading,
        'is-disabled': !hasMoreItems,
      }"
      @click="onPaginate"
    >
      <template v-if="!hasMoreItems">{{ textNoItems }}</template>
      <template v-if="hasMoreItems">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          class="w-6 h-6 fill-current"
          :class="{ 'animate-spin': loading }"
        >
          <path
            d="M4,20V18H6.75l-0.4-0.35q-1.3-1.15-1.83-2.62T4,12.05Q4,9.27 5.66,7.11T10,4.25v2.1Q8.2,7 7.1,8.56T6,12.05q0,1.13 0.43,2.19T7.75,16.2L8,16.45V14h2v6H4Zm10-0.25v-2.1q1.8-0.65 2.9-2.21T18,11.95q0-1.13-0.43-2.19T16.25,7.8L16,7.55V10H14V4h6V6H17.25l0.4,0.35q1.22,1.23 1.79,2.66T20,11.95q0,2.78-1.66,4.94T14,19.75Z"
          />
        </svg>
        <span>{{ textLoadMore }}</span>
      </template>
    </a>
  </div>
  <!-- Sentinel element for intersection observer -->
  <div ref="sentinelElement" class="shapla-infinite-scroll-sentinel"></div>
</template>

<style lang="scss">
.shapla-infinite-scroll-container,
.shapla-infinite-scroll {
  display: flex;
}
.shapla-infinite-scroll-container {
  padding-top: 1rem;
  padding-bottom: 1rem;
  justify-content: center;
}
.shapla-infinite-scroll {
  column-gap: 0.5rem;
  position: relative;
  letter-spacing: 0.1em;
  color: var(--shapla-primary);
  svg {
    width: 1.5em;
    height: 1.5em;
    fill: currentColor;
    display: inline-flex;
  }

  &.is-loading svg {
    animation: shaplaButtonSpinAround 0.5s infinite linear;
  }

  &.is-disabled {
    padding-left: 0;
    cursor: default;
    color: var(--shapla-text-tertiary);
  }
}
</style>
