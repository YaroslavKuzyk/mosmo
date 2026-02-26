<template>
  <div class="bg-[var(--primary-color)] hidden md:block">
    <div class="container overflow-x-auto">
      <ul class="flex items-center min-w-max lg:min-w-0">
        <li
          v-for="subCategory in getSubCategories"
          :key="subCategory.name"
          class="flex-grow text-center"
        >
          <NuxtLink
            class="block p-2 text-white uppercase font-medium text-sm lg:text-base whitespace-nowrap"
            :to="subCategory.link"
            >{{ $t(subCategory.name) }}</NuxtLink
          >
        </li>
      </ul>
    </div>
  </div>
</template>
<script setup lang="ts">
const localePath = useLocalePath();

const getSubCategories = computed(() => {
  return [
    {
      name: "BRANDS",
      link: localePath("/category/female/brands"),
    },
    {
      name: "CLOTHES",
      link: localePath("/category/female/clothes"),
    },
    {
      name: "SHOES",
      link: localePath("/category/female/shoes"),
    },
    {
      name: "ACCESSORIES",
      link: localePath("/category/female/accessories"),
    },
    {
      name: "DECORATIONS",
      link: localePath("/category/female/decorations"),
    },
    {
      name: "COSMETICS",
      link: localePath("/category/female/cosmetics"),
    },
    {
      name: "BESPOKE",
      link: localePath("/category/female/bespoke"),
    },
    {
      name: "MSMGZN",
      link: localePath("/category/female/msmgzn"),
    },
  ];
});
</script>
