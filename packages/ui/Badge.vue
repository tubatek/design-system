<script setup lang="ts">
defineProps<{tone:'info'|'success'|'warning'|'danger',label:string}>()
</script>
<template><span class="tt-badge" :data-tone="tone">{{label.trim()||tone}}</span></template>
