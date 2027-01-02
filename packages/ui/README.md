# @tubatek/ui

Vue 3.5 controls, design tokens and optional micro-frontend adapters. This package is ESM only.

1.1.0 defaults to Ocean & Gold. Keep Indigo with `palette: 'indigo'`.

~~~ts
import '@tubatek/ui/style.css'
import {createTheme, palettes} from '@tubatek/ui/theme'
const scope = createTheme(document.documentElement)
scope.apply({mode:'light', density:'comfortable', palette:'forest-gold'})
// Use Object.keys(palettes) for the picker. Call scope.reset() to inherit.
~~~

~~~sh
npm install @tubatek/ui@1.1.0 vue@^3.5
~~~

~~~vue
<script setup>
import { ref } from 'vue'
import { TtButton } from '@tubatek/ui'
import '@tubatek/ui/style.css'
const count = ref(0)
</script>

<template>
  <TtButton @click="count++">Count {{ count }}</TtButton>
</template>
~~~

Set data-tt-theme="dark" on a container for dark mode. The optional integration entry points are @tubatek/ui/mfe, @tubatek/ui/vue-adapter, @tubatek/ui/react and @tubatek/ui/elements. The React adapter binds the design host to a React application. The controls in the root export use Vue.

See the [CDN example and release checks](https://github.com/tubatek/design-system/blob/main/docs/distribution.md). See LICENSE, NOTICE and THIRD_PARTY.md for licensing and peer dependencies.
