<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { profesoresStore } from '$lib/stores/profesores.store';
  import ProfesorGrid from '$lib/components/profesores/ProfesorGrid.svelte';
  import FiltroBusqueda from '$lib/components/filtros/FiltroBusqueda.svelte';
  import { MATERIAS } from '$lib/services/api';
  
  let profesores: any[] = [];
  let busqueda: string = '';
  let filtroMateria: string = '';
  
  let unsubscribe: (() => void) | null = null;
  
  onMount(async () => {
    await profesoresStore.load();
    unsubscribe = profesoresStore.subscribe(value => {
      profesores = value;
    });
  });
  
  onDestroy(() => {
    if (unsubscribe) unsubscribe();
  });
  
  $: profesoresFiltrados = profesores.filter(p => {
    const matchBusqueda = !busqueda || 
      p.nombreCompleto.toLowerCase().includes(busqueda.toLowerCase());
    const matchMateria = !filtroMateria || 
      p.materiaPrincipal === filtroMateria ||
      p.cargaHoraria.some((ch: any) => ch.materia === filtroMateria);
    return matchBusqueda && matchMateria;
  });
  
  function handleBuscar(event: CustomEvent<string>) {
    busqueda = event.detail;
  }
  
  function handleFiltrar(event: CustomEvent<string>) {
    filtroMateria = event.detail;
  }
</script>

<div class="space-y-6">
  <div class="mb-6">
    <h1 class="text-2xl font-bold text-slate-800 mb-2">Profesores</h1>
    <p class="text-sm text-slate-600">Gestiona los profesores y su carga horaria</p>
  </div>
  
  <FiltroBusqueda
    placeholder="Buscar profesores..."
    filtroLabel="Todas las materias"
    opciones={['', ...MATERIAS]}
    valorFiltro={filtroMateria}
    on:buscar={handleBuscar}
    on:filtrar={handleFiltrar}
  />
  
  <ProfesorGrid profesores={profesoresFiltrados} />
</div>
