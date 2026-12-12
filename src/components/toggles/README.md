# Shapla Toggles

A simple accordion/toggle component for Vue 3

## Table of contents

- [Installation](#installation)
- [Usage](#usage)

# Installation

```
npm install --save @shapla/vue-components
```

# Usage

### Styles (with SCSS)

```scss
@use "@shapla/vue-components/src/index.scss" as shapla;

@include shapla.toggles;
```

### Javascript Instantiation

```js
import { ShaplaToggles, ShaplaToggle } from "@shapla/vue-components";

export default {
  name: "Hello",
  components: { ShaplaToggles, ShaplaToggle },
};
```

```html
<shapla-toggles>
  <shapla-toggle name="Toggle One" :selected="true">
    <!-- content -->
  </shapla-toggle>
  <shapla-toggle name="Toggle Two">
    <!-- content -->
  </shapla-toggle>
</shapla-toggles>
```

Toggle options set on `ShaplaToggle` override the corresponding options on
`ShaplaToggles`, including explicit `false` values. Without a group, toggle
options use the defaults shown below. The `selected` prop sets the initial open
state; subsequent open/closed state is managed by the toggle.

### Props for `ShaplaToggles`

| Property       | Type    | Required | Default | Description                                                                                        |
| -------------- | ------- | -------- | ------- | -------------------------------------------------------------------------------------------------- |
| `accordion`    | Boolean | **no**   | `true`  | If you set `false`. All toggle components can be opened. Otherwise opening one will close another. |
| `iconPosition` | String  | **no**   | `left`  | Value can be `left` or `right`.                                                                    |
| `boxedMode`    | Boolean | **no**   | `true`  | Set `false` if you don't want border on all side.                                                  |
| `showDivider`  | Boolean | **no**   | `true`  | Only works when `boxedMode` is `false`. Remove all borders.                                        |

### Props for `ShaplaToggle`

| Property   | Type    | Required | Default | Description                              |
| ---------- | ------- | -------- | ------- | ---------------------------------------- |
| `name`          | String  | **yes** | —       | Toggle title.                             |
| `subtext`       | String  | no      | `null`  | Toggle subtitle.                          |
| `selected`      | Boolean | no      | `false` | Set the initial open state.               |
| `iconPosition`  | String  | no      | inherited (`left`) | Override the group's icon position. |
| `boxedMode`     | Boolean | no      | inherited (`true`) | Override the group's boxed mode.     |
| `showDivider`   | Boolean | no      | inherited (`true`) | Override the group's divider setting. |
| `titleColor`    | String  | no      | inherited (`default`) | Override the group's title color. |
