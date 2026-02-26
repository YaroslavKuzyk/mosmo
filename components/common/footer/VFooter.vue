<template>
  <footer class="bg-[var(--primary-color)] pt-8 pb-6 md:pt-12 md:pb-8 lg:pt-16 lg:pb-10">
    <div class="container">
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
        <div>
          <p class="text-lg font-bold text-white mb-2">
            {{ $t("FOOTER_BUYERS") }}
          </p>
          <ul class="flex flex-col gap-1">
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_DELIVERY")
              }}</NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_PAYMENT")
              }}</NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_WARRANTY")
              }}</NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_RETURNS")
              }}</NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_PRIVACY")
              }}</NuxtLink>
            </li>
          </ul>
        </div>
        <div>
          <p class="text-lg font-bold text-white mb-2">
            {{ $t("FOOTER_COMPANY") }}
          </p>
          <ul class="flex flex-col gap-1">
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_ABOUT")
              }}</NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_CONTACTS")
              }}</NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_PARTNERSHIP")
              }}</NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_CAREERS")
              }}</NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/')" class="text-white text-sm">{{
                $t("FOOTER_BLOG")
              }}</NuxtLink>
            </li>
          </ul>
        </div>
        <div>
          <p class="text-lg font-bold text-white mb-2">
            {{ $t("FOOTER_WE_ARE_HERE") }}
          </p>
          <ul class="flex flex-col gap-1">
            <li>
              <a
                href="tel:+380971234567"
                class="text-white text-sm block h-[24px]"
              >
                <div class="flex items-center gap-2">
                  <IconPhone class="!size-4" />+380 97 123 45 67
                </div></a
              >
            </li>
            <li>
              <a
                href="mailto:mosmo@test.com"
                class="text-white text-sm block h-[24px]"
              >
                <div class="flex items-center gap-2">
                  <IconMail class="!size-4" />mosmo@test.com
                </div></a
              >
            </li>
            <li>
              <a href="" class="text-white text-sm block h-[24px]">
                <div class="flex items-center gap-2">
                  <IconInstagram class="!size-4" />Instagram
                </div></a
              >
            </li>
            <li>
              <a href="" class="text-white text-sm block h-[24px]">
                <div class="flex items-center gap-2">
                  <IconFacebook class="!size-4" />Facebook
                </div></a
              >
            </li>
            <li>
              <a href="" class="text-white text-sm block h-[24px]">
                <div class="flex items-center gap-2">
                  <IconTwitter class="!size-4" />Twitter
                </div></a
              >
            </li>
          </ul>
        </div>
        <VFooterForm />
      </div>
      <VFooterBottom />
    </div>
  </footer>
</template>

<script setup lang="ts">
const localePath = useLocalePath();
</script>
