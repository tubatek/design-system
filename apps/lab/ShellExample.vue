<script setup lang="ts">
import {onMounted, onUnmounted, ref} from 'vue'
import {TtAppShell, TtBadge, TtButton, TtLocale, type ShellPage} from '../../packages/ui'

const pages: ShellPage[] = [
  {id: 'overview', label: 'Overview'},
  {id: 'library', label: 'Library', parent: 'overview'},
  {id: 'guide', label: 'Starter guide', parent: 'library', hidden: true}
]
const workspaces = [
  {id: 'studio', label: 'Studio'},
  {id: 'sandbox', label: 'Sandbox'}
]
const workspace = ref(workspaces[0].id)
const dark = ref(false)
const rtl = ref(false)
const href = (id: string) => '#' + id
const readRoute = () => window.location.hash.slice(1) || 'overview'
const route = ref(readRoute())
const updateRoute = () => { route.value = readRoute() }

onMounted(() => window.addEventListener('hashchange', updateRoute))
onUnmounted(() => window.removeEventListener('hashchange', updateRoute))
</script>

<template>
  <TtLocale class="shell-example" lang="en" :dir="rtl ? 'rtl' : 'ltr'"
    :data-tt-theme="dark ? 'dark' : 'light'">
    <TtAppShell label="Resource workspace" :pages="pages" :permissions="[]"
      :route="route" :href="href" v-model:workspace="workspace" :workspaces="workspaces">
      <template #tools>
        <TtButton variant="outline" :aria-pressed="dark" @click="dark = !dark">Dark theme</TtButton>
        <TtButton variant="outline" :aria-pressed="rtl" @click="rtl = !rtl">RTL layout</TtButton>
      </template>
      <template #default="{page, workspace: activeWorkspace}">
        <h1>{{ page.label }}</h1>
        <TtBadge tone="info" :label="activeWorkspace === 'studio' ? 'Studio' : 'Sandbox'"/>
        <p v-if="page.id === 'overview'">Browse the library to find a starter guide for this workspace.</p>
        <template v-else-if="page.id === 'library'">
          <p>Find resources for setting up a workspace.</p>
          <a class="tt-link" :href="href('guide')">Open the starter guide</a>
        </template>
        <p v-else>Choose a workspace, then use the library to find resources for your team.</p>
      </template>
    </TtAppShell>
  </TtLocale>
</template>

<style>
.shell-example {
  box-sizing: border-box;
  min-block-size: 100vh;
  padding: clamp(8px, 2vw, 24px);
  background: var(--tt-canvas);
  color: var(--tt-ink);
  color-scheme: light;
}

.shell-example[data-tt-theme="dark"] {
  color-scheme: dark;
}

.shell-example .tt-shell {
  max-inline-size: 70rem;
  margin-inline: auto;
}

.shell-example :is(.tt-skip, .tt-open, .tt-top select, .tt-shell a):focus-visible {
  outline: 2px solid var(--tt-focus);
  outline-offset: 2px;
}

.shell-example .tt-skip:focus-visible {
  outline-offset: -2px;
}

/* The breadcrumb character is mirrored by Unicode bidi rendering. */
.shell-example .tt-path .tt-directional {
  transform: none;
}
</style>
