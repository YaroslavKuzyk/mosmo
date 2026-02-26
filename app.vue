<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const { locale } = useI18n()

useHead({
  htmlAttrs: {
    lang: () => locale.value,
  },
})

useSeoMeta({
  title: "MOSMO",
  description: "MOSMO — інтернет-магазин одягу, взуття та аксесуарів",
})
</script>
