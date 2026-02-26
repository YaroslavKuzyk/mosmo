<template>
  <div>
    <VHeaderBanner />
    <header class="py-4 lg:py-8">
      <div class="container flex items-center justify-between">
        <!-- Desktop: nav links -->
        <nav class="w-[40%] hidden lg:block">
          <ul class="flex items-center gap-6">
            <li>
              <NuxtLink
                :to="localePath('/category/female')"
                class="pb-1 text-[var(--link-color)] font-medium transition-all duration-300 ease-in-out border-b-2 border-transparent hover:border-[var(--border-color-hover)]"
                >{{ $t("FEMALE") }}</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                :to="localePath('/category/gender-neutral')"
                class="pb-1 text-[var(--link-color)] font-medium transition-all duration-300 ease-in-out border-b-2 border-transparent hover:border-[var(--border-color-hover)]"
                >{{ $t("GENDER_NEUTRAL") }}</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                :to="localePath('/category/male')"
                class="pb-1 text-[var(--link-color)] font-medium transition-all duration-300 ease-in-out border-b-2 border-transparent hover:border-[var(--border-color-hover)]"
                >{{ $t("MALE") }}</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                :to="localePath('/category/children')"
                class="pb-1 text-[var(--link-color)] font-medium transition-all duration-300 ease-in-out border-b-2 border-transparent hover:border-[var(--border-color-hover)]"
                >{{ $t("CHILDREN") }}</NuxtLink
              >
            </li>
          </ul>
        </nav>

        <!-- Mobile: left (burger + search) -->
        <div class="flex items-center gap-1 lg:hidden">
          <Button
            variant="ghost"
            class="p-3"
            aria-label="Menu"
            @click="isMobileMenuOpen = true"
          >
            <IconMenu class="text-[var(--link-color)] !size-5" />
          </Button>
          <Button variant="ghost" class="p-3" aria-label="Search">
            <IconSearch class="text-[var(--link-color)] !size-5" />
          </Button>
        </div>

        <!-- Logo -->
        <div class="lg:w-[20%] flex justify-center items-center">
          <NuxtLink :to="localePath('/')" aria-label="MOSMO — Home">
            <IconLogo />
          </NuxtLink>
        </div>

        <!-- Desktop: action icons -->
        <div class="w-[40%] hidden lg:flex items-center justify-end gap-2">
          <div class="flex items-center gap-2">
            <Button variant="ghost" class="p-3" aria-label="Search">
              <IconSearch class="text-[var(--link-color)] !size-5" />
            </Button>
            <Button variant="ghost" class="p-3" aria-label="Wishlist">
              <IconHeart class="text-[var(--link-color)] !size-5" />
            </Button>
            <Button variant="ghost" class="p-3" aria-label="Cart">
              <IconShoppingCart class="text-[var(--link-color)] !size-5" />
            </Button>
          </div>

          <div>
            <VLangSwitcher />
          </div>

          <div>
            <VHeaderUser />
          </div>
        </div>

        <!-- Mobile: right (lang + cart) -->
        <div class="flex items-center gap-1 lg:hidden">
          <VLangSwitcher />
          <Button variant="ghost" class="p-3" aria-label="Cart">
            <IconShoppingCart class="text-[var(--link-color)] !size-5" />
          </Button>
        </div>
      </div>
    </header>
    <VHeaderSubCategories />

    <!-- Mobile menu -->
    <ClientOnly>
      <VHeaderMobileMenu
        :is-open="isMobileMenuOpen"
        @close="isMobileMenuOpen = false"
      />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath();
const isMobileMenuOpen = ref(false);
</script>
