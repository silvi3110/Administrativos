<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { createEventDispatcher } from 'svelte';
  
  const dispatch = createEventDispatcher();
  
  let searchQuery = '';
  
  $: showNewButton = $page.url.pathname.startsWith('/profesores') || $page.url.pathname.startsWith('/administrativos');
  $: isProfesores = $page.url.pathname.startsWith('/profesores');
  $: isAdministrativos = $page.url.pathname.startsWith('/administrativos');
  
  function handleNewClick() {
    if (isProfesores) {
      goto('/profesores/nuevo');
    } else if (isAdministrativos) {
      goto('/administrativos/nuevo');
    }
  }
  
  function toggleSidebar() {
    dispatch('toggleSidebar');
  }
</script>

<header class="bg-white shadow-sm border-b border-slate-200 px-4 md:px-6 py-4 sticky top-0 z-30">
  <div class="flex items-center justify-between gap-2 md:gap-4">
    <!-- Botón hamburguesa para móvil -->
    <button
      on:click={toggleSidebar}
      class="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
      aria-label="Abrir menú"
    >
      <i class="bi bi-list text-xl"></i>
    </button>
    
    <!-- Campo de búsqueda -->
    <div class="flex-1 max-w-md">
      <div class="relative">
        <i class="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
        <input
          type="text"
          placeholder="Buscar..."
          bind:value={searchQuery}
          class="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] text-sm md:text-base"
        />
      </div>
    </div>
    
    <!-- Acciones del usuario -->
    <div class="flex items-center gap-2 md:gap-4">
      {#if showNewButton}
        <button
          on:click={handleNewClick}
          class="bg-[#27C5DA] hover:bg-cyan-500 text-white rounded-lg px-3 md:px-4 py-2 font-semibold flex items-center gap-2 transition-colors text-sm md:text-base whitespace-nowrap"
        >
          <i class="bi bi-plus-lg"></i>
          <span class="hidden sm:inline">
            {#if isProfesores}
              Nuevo Profesor
            {:else if isAdministrativos}
              Nuevo Administrativo
            {/if}
          </span>
          <span class="sm:hidden">Nuevo</span>
        </button>
      {/if}
      
      <!-- Notificaciones -->
      <button class="relative p-2 hover:bg-slate-100 rounded-lg transition-colors" aria-label="Notificaciones">
        <i class="bi bi-bell text-lg md:text-xl text-slate-600"></i>
        <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>
      
      <!-- Avatar -->
      <div class="w-8 h-8 md:w-10 md:h-10 bg-ecis-turquesa rounded-full flex items-center justify-center text-white font-semibold text-sm md:text-base flex-shrink-0">
        AML
      </div>
    </div>
  </div>
</header>
