<template>
  <div>
    <p class="text-2xl font-bold text-white mb-2">
      {{ $t("FOOTER_FORM_TITLE") }}
    </p>
    <span class="text-white text-sm mb-3 block">{{
      $t("FOOTER_FORM_DESCRIPTION")
    }}</span>

    <form @submit="onSubmit">
      <FormField v-slot="{ componentField }" name="email">
        <FormItem class="mb-2">
          <FormControl>
            <Input
              type="email"
              :placeholder="$t('FOOTER_FORM_EMAIL_PLACEHOLDER')"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage class="text-xs" />
        </FormItem>
      </FormField>

      <Button
        type="submit"
        :disabled="isLoading"
        class="mb-2 w-full bg-white text-primary hover:bg-white/80"
        >{{ $t("FOOTER_FORM_SUBMIT") }}</Button
      >

      <FormField v-slot="{ value, handleChange }" name="agreed">
        <FormItem>
          <div class="flex items-center gap-2">
            <FormControl>
              <Checkbox
                :model-value="value"
                @update:model-value="handleChange"
                class="border-amber-900 data-[state=checked]:border-amber-800 data-[state=checked]:bg-amber-800"
              />
            </FormControl>
            <FormLabel class="!mt-0 text-white !text-xs font-normal">{{
              $t("FOOTER_FORM_AGREE")
            }}</FormLabel>
          </div>

          <FormMessage class="text-xs" />
        </FormItem>
      </FormField>
    </form>
  </div>
</template>

<script setup lang="ts">
import { Input } from "@/components/shadcn/input";
import { Button } from "@/components/shadcn/button";
import { Checkbox } from "@/components/shadcn/checkbox";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/shadcn/form";

const { isLoading, onSubmit } = useSubscribeForm();
</script>
