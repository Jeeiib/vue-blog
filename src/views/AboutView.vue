<script setup>
</script>

<template>
  <div class="max-w-3xl mx-auto">
    <div class="mb-12 animate-fade-up">
      <p class="text-red text-[10px] font-bold uppercase tracking-[0.3em] mb-3">Qui sommes-nous</p>
      <h1 class="font-serif text-4xl sm:text-5xl font-black text-paper leading-tight">
        À propos de<br>
        <span class="italic">la rédaction</span>
      </h1>
    </div>

    <div class="space-y-12">
      <!-- Mission -->
      <div class="animate-fade-up" style="animation-delay: 0.1s">
        <div class="border-l-2 border-red pl-6">
          <p class="font-serif text-2xl text-paper/90 leading-relaxed italic mb-4">
            &laquo; Nous vous informons sur l'état du monde avec le sérieux qu'il mérite — c'est-à-dire aucun. &raquo;
          </p>
          <p class="text-paper/60 leading-relaxed">
            Bienvenue sur Le Monde Parodique, votre source d'actualités géopolitiques
            traitées avec le recul nécessaire pour ne pas sombrer dans le désespoir.
            Notre mission : rire de ce qui ne prête pas à rire, pour mieux le comprendre.
          </p>
        </div>
      </div>

      <div class="rule animate-fade-in" style="animation-delay: 0.15s"></div>

      <!-- Team -->
      <div class="animate-fade-up" style="animation-delay: 0.2s">
        <h2 class="text-red text-[10px] font-bold uppercase tracking-[0.3em] mb-6">La rédaction</h2>
        <div class="grid sm:grid-cols-3 gap-8">
          <div v-for="member in [
            { initial: 'M', name: 'Michel Satirov', role: 'Rédacteur en chef', bio: 'Spécialiste des guerres commerciales et des sommets où personne ne s\'écoute.' },
            { initial: 'C', name: 'Claire Duparodie', role: 'Grand reporter', bio: 'Couvre les négociations de paix qui ne mènent nulle part depuis 2019.' },
            { initial: 'J', name: 'Jean-Pierre Moqueur', role: 'Correspondant Asie', bio: 'Expert des plans quinquennaux et des promesses d\'autosuffisance.' }
          ]" :key="member.name">
            <div>
              <div class="w-14 h-14 border border-white/10 flex items-center justify-center font-serif text-xl font-bold text-red mb-4">
                {{ member.initial }}
              </div>
              <h3 class="font-serif text-lg font-bold text-paper mb-0.5">{{ member.name }}</h3>
              <p class="text-red text-[10px] uppercase tracking-[0.2em] mb-3">{{ member.role }}</p>
              <p class="text-paper/50 text-sm leading-relaxed">{{ member.bio }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="rule animate-fade-in" style="animation-delay: 0.25s"></div>

      <!-- Tech -->
      <div class="animate-fade-up" style="animation-delay: 0.3s">
        <h2 class="text-red text-[10px] font-bold uppercase tracking-[0.3em] mb-6">Sous le capot</h2>
        <div class="flex flex-wrap gap-3">
          <span
            v-for="tech in ['Vue.js 3', 'Composition API', 'Vue Router 4', 'Tailwind CSS v4', 'Vite', 'localStorage']"
            :key="tech"
            class="border border-white/10 text-paper/60 text-xs px-4 py-2 tracking-wider uppercase hover:border-red hover:text-red transition-colors cursor-default"
          >
            {{ tech }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
