<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  
  export let placeholder: string = 'Buscar...';
  export let filtroLabel: string = 'Filtro';
  export let opciones: string[] = [];
  export let valorFiltro: string = '';
  
  const dispatch = createEventDispatcher();
  
  let busqueda: string = '';
  
  $: if (busqueda !== undefined) dispatch('buscar', busqueda);
  $: if (valorFiltro !== undefined) dispatch('filtrar', valorFiltro);
</script>

<div class="flex flex-col sm:flex-row gap-4">
  <div class="flex-1">
    <div class="relative">
      <i class="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
      <input
        type="text"
        placeholder={placeholder}
        bind:value={busqueda}
        class="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] text-sm md:text-base"
      />
    </div>
  </div>
  
  {#if opciones.length > 0}
    <div class="w-full sm:w-64">
      <select
        bind:value={valorFiltro}
        class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] text-sm md:text-base"
      >
        <option value="">{filtroLabel}</option>
        {#each opciones as opcion}
          <option value={opcion}>{opcion}</option>
        {/each}
      </select>
    </div>
  {/if}
</div>
