<template>
  <div class="min-h-screen bg-background flex flex-col">
    <VHeader />
    <main class="flex-grow">
      <slot />
    </main>
    <VFooter />
  </div>
</template>
