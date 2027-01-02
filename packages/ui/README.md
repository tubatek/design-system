# @tubatek/ui

Vue 3.5 controls, design tokens and optional micro-frontend adapters. This package is ESM only.

Version 1.0.2 restores focus to the workspace content when resizing hides the Menu button before dismissal. No API changes are required.

~~~sh
npm install @tubatek/ui@1.0.2 vue@^3.5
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
