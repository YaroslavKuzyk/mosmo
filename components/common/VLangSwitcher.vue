<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button
        variant="ghost"
        class="p-3 gap-1 text-[var(--link-color)] hover:text-text-[var(--link-color)]"
      >
        {{ currentLocale?.code?.toUpperCase() }}
        <IconChevronDown class="!size-5" />
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-1" align="end">
      <NuxtLink
        v-for="loc in locales"
        :key="typeof loc === 'string' ? loc : loc.code"
        :to="switchLocalePath(typeof loc === 'string' ? loc : loc.code)"
        class="block px-3 py-1.5 rounded text-sm hover:bg-accent"
      >
        {{ typeof loc === "string" ? loc : loc.name }}
      </NuxtLink>
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
const { locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();

const currentLocale = computed(() =>
  locales.value.find((l) => typeof l !== "string" && l.code === locale.value),
);
</script>
