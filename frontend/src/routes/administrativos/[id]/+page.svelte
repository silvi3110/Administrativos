<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { administrativosApi } from '$lib/services/api';
  import AdminProfile from '$lib/components/administrativos/AdminProfile.svelte';
  import type { Administrativo } from '$lib/types';
  
  let administrativo: Administrativo | null = null;
  let loading = true;
  
  onMount(async () => {
    const id = $page.params.id;
    administrativo = await administrativosApi.getById(id);
    loading = false;
  });
</script>

{#if loading}
  <div class="flex items-center justify-center py-12">
    <div class="text-slate-400">Cargando...</div>
  </div>
{:else if administrativo}
  <AdminProfile {administrativo} />
{:else}
  <div class="text-center py-12 text-slate-400">
    <p>Administrativo no encontrado</p>
  </div>
{/if}
