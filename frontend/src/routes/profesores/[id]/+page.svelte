<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { profesoresApi } from '$lib/services/api';
  import ProfesorProfile from '$lib/components/profesores/ProfesorProfile.svelte';
  import type { Profesor } from '$lib/types';
  
  let profesor: Profesor | null = null;
  let loading = true;
  
  onMount(async () => {
    const id = $page.params.id;
    profesor = await profesoresApi.getById(id);
    loading = false;
  });
</script>

{#if loading}
  <div class="flex items-center justify-center py-12">
    <div class="text-slate-400">Cargando...</div>
  </div>
{:else if profesor}
  <ProfesorProfile {profesor} />
{:else}
  <div class="text-center py-12 text-slate-400">
    <p>Profesor no encontrado</p>
  </div>
{/if}
