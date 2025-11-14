<script lang="ts">
  import type { Profesor } from '$lib/types';
  import ProfesorCard from './ProfesorCard.svelte';
  
  export let profesores: Profesor[] = [];
</script>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {#each profesores as profesor}
    <ProfesorCard {profesor} />
  {/each}
</div>

{#if profesores.length === 0}
  <div class="text-center py-12 text-slate-400">
    <i class="bi bi-inbox text-4xl mb-2"></i>
    <p class="text-sm">No hay profesores registrados</p>
  </div>
{/if}
