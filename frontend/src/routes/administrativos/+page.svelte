<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { administrativosStore } from '$lib/stores/administrativos.store';
  import AdminGrid from '$lib/components/administrativos/AdminGrid.svelte';
  import FiltroBusqueda from '$lib/components/filtros/FiltroBusqueda.svelte';
  
  let administrativos: any[] = [];
  let busqueda: string = '';
  
  let unsubscribe: (() => void) | null = null;
  
  onMount(async () => {
    await administrativosStore.load();
    unsubscribe = administrativosStore.subscribe(value => {
      administrativos = value;
    });
  });
  
  onDestroy(() => {
    if (unsubscribe) unsubscribe();
  });
  
  $: administrativosFiltrados = administrativos.filter(a => {
    const matchBusqueda = !busqueda || 
      a.nombreCompleto.toLowerCase().includes(busqueda.toLowerCase()) ||
      a.cargoPrincipal.toLowerCase().includes(busqueda.toLowerCase());
    return matchBusqueda;
  });
  
  function handleBuscar(event: CustomEvent<string>) {
    busqueda = event.detail;
  }
  
  function handleFiltrar(event: CustomEvent<string>) {
    // No filter for administrativos for now
  }
</script>

<div class="space-y-6">
  <div class="mb-6">
    <h1 class="text-2xl font-bold text-slate-800 mb-2">Administrativos</h1>
    <p class="text-sm text-slate-600">Gestiona los administrativos y sus cargos</p>
  </div>
  
  <FiltroBusqueda
    placeholder="Buscar administrativos..."
    filtroLabel=""
    opciones={[]}
    on:buscar={handleBuscar}
    on:filtrar={handleFiltrar}
  />
  
  <AdminGrid administrativos={administrativosFiltrados} />
</div>
