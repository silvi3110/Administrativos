<script lang="ts">
  import type { Administrativo } from '$lib/types';
  import AdminCard from './AdminCard.svelte';
  
  export let administrativos: Administrativo[] = [];
</script>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {#each administrativos as administrativo}
    <AdminCard {administrativo} />
  {/each}
</div>

{#if administrativos.length === 0}
  <div class="text-center py-12 text-slate-400">
    <i class="bi bi-inbox text-4xl mb-2"></i>
    <p class="text-sm">No hay administrativos registrados</p>
  </div>
{/if}
