<template>
  <Teleport to="body">
    <!-- Overlay -->
    <Transition name="fade">
      <div
        v-if="isOpen"
        class="fixed inset-0 bg-black/50 z-40"
        @click="$emit('close')"
      />
    </Transition>

    <!-- Slide-in panel -->
    <Transition name="slide">
      <div
        v-if="isOpen"
        class="fixed inset-y-0 left-0 w-[85%] max-w-[360px] bg-white z-50 flex flex-col overflow-y-auto"
      >
        <!-- Header -->
        <div class="flex items-center justify-between p-4 border-b">
          <VHeaderUser />
          <Button
            variant="ghost"
            class="p-2"
            aria-label="Close"
            @click="$emit('close')"
          >
            <IconX class="!size-5" />
          </Button>
        </div>

        <!-- Nav links -->
        <nav class="p-4 border-b">
          <ul class="flex flex-col gap-3">
            <li>
              <NuxtLink
                :to="localePath('/category/female')"
                class="text-[var(--link-color)] font-medium text-md"
                @click="$emit('close')"
              >
                {{ $t("FEMALE") }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/category/gender-neutral')"
                class="text-[var(--link-color)] font-medium text-md"
                @click="$emit('close')"
              >
                {{ $t("GENDER_NEUTRAL") }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/category/male')"
                class="text-[var(--link-color)] font-medium text-md"
                @click="$emit('close')"
              >
                {{ $t("MALE") }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/category/children')"
                class="text-[var(--link-color)] font-medium text-md"
                @click="$emit('close')"
              >
                {{ $t("CHILDREN") }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Subcategories -->
        <div class="p-4 border-b">
          <ul class="flex flex-col gap-2">
            <li v-for="subCategory in subCategories" :key="subCategory.name">
              <NuxtLink
                :to="subCategory.link"
                class="text-[var(--link-color)] text-md"
                @click="$emit('close')"
              >
                {{ $t(subCategory.name) }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Actions -->
        <div class="p-4 border-b">
          <ul class="flex flex-col gap-3">
            <li>
              <button
                class="flex items-center gap-3 text-[var(--link-color)] font-medium"
              >
                <IconSearch class="!size-5" />
                {{ $t("SEARCH") || "Пошук" }}
              </button>
            </li>
            <li>
              <button
                class="flex items-center gap-3 text-[var(--link-color)] font-medium"
              >
                <IconHeart class="!size-5" />
                {{ $t("WISHLIST") || "Вішліст" }}
              </button>
            </li>
          </ul>
        </div>

        <!-- Language switcher -->
        <div class="p-4">
          <div class="flex gap-2">
            <NuxtLink
              v-for="loc in locales"
              :key="typeof loc === 'string' ? loc : loc.code"
              :to="switchLocalePath(typeof loc === 'string' ? loc : loc.code)"
              class="px-3 py-1.5 rounded text-sm border"
              :class="
                (typeof loc === 'string' ? loc : loc.code) === locale
                  ? 'bg-[var(--primary-color)] text-white border-[var(--primary-color)]'
                  : 'text-[var(--link-color)] border-gray-300'
              "
              @click="$emit('close')"
            >
              {{ typeof loc === "string" ? loc : loc.name }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  isOpen: boolean;
}>();

defineEmits<{
  close: [];
}>();

const localePath = useLocalePath();
const { locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();

const subCategories = computed(() => [
  { name: "BRANDS", link: localePath("/category/female/brands") },
  { name: "CLOTHES", link: localePath("/category/female/clothes") },
  { name: "SHOES", link: localePath("/category/female/shoes") },
  { name: "ACCESSORIES", link: localePath("/category/female/accessories") },
  { name: "DECORATIONS", link: localePath("/category/female/decorations") },
  { name: "COSMETICS", link: localePath("/category/female/cosmetics") },
  { name: "BESPOKE", link: localePath("/category/female/bespoke") },
  { name: "MSMGZN", link: localePath("/category/female/msmgzn") },
]);

watch(
  () => props.isOpen,
  (open) => {
    document.body.style.overflow = open ? "hidden" : "";
  },
);
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
