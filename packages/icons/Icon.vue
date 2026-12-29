<script lang="ts">
import {Home,Search,Menu,Plus,Check,X,Trash2,Pencil,Download,Upload,Settings,User,Users,Calendar,FileText,Filter,Bell,ArrowRight,Sun,Moon} from '@lucide/vue'
export const icons={Home,Search,Menu,Plus,Check,X,Trash2,Pencil,Download,Upload,Settings,User,Users,Calendar,FileText,Filter,Bell,ArrowRight,Sun,Moon}
</script>
<script setup lang="ts">
defineProps<{name:keyof typeof icons,label?:string}>()
</script>
<template>
  <component :is="icons[name]" :role="label?.trim()?'img':undefined"
    :aria-label="label?.trim()||undefined" :aria-hidden="label?.trim()?undefined:true" focusable="false"/>
</template>
