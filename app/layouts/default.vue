<template>
  <div class="bg-canvas text-ink">
    <a href="#contenu" class="skip-link font-sans text-sm font-medium">Aller au contenu</a>
    <Header />
    <main id="contenu" class="min-h-screen pt-24">
      <slot />
    </main>
    <Footer />
  </div>
</template>
