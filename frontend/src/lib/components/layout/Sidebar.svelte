<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { createEventDispatcher } from 'svelte';
  
  export let open: boolean = false;
  
  const dispatch = createEventDispatcher();
  
  const menuItems = [
    { icon: 'bi-speedometer2', label: 'Dashboard', path: '/dashboard' },
    { icon: 'bi-people', label: 'Usuarios y Roles', path: '/usuarios', disabled: true },
    { icon: 'bi-person-badge', label: 'Estudiantes', path: '/estudiantes', disabled: true },
    { icon: 'bi-person-video3', label: 'Profesores', path: '/profesores' },
    { icon: 'bi-book', label: 'Cursos', path: '/cursos', disabled: true },
    { icon: 'bi-briefcase', label: 'Administrativos', path: '/administrativos' },
    { icon: 'bi-box-arrow-right', label: 'Retiros Tempranos', path: '/retiros', disabled: true },
    { icon: 'bi-exclamation-triangle', label: 'Incidentes', path: '/incidentes', disabled: true },
    { icon: 'bi-envelope', label: 'Esquelas', path: '/esquelas', disabled: true },
    { icon: 'bi-file-earmark-text', label: 'Reportes', path: '/reportes', disabled: true },
    { icon: 'bi-gear', label: 'Administración', path: '/admin', disabled: true }
  ];
  
  function isActive(path: string): boolean {
    return $page.url.pathname.startsWith(path);
  }
  
  function handleClick(path: string, disabled: boolean) {
    if (!disabled) {
      goto(path);
      // Cerrar sidebar en móvil después de navegar
      if (open) {
        open = false;
        dispatch('close');
      }
    }
  }
  
  function handleLogout() {
    // Lógica de logout
    console.log('Cerrar sesión');
  }
</script>

<aside
  class="fixed lg:static inset-y-0 left-0 z-50 w-64 bg-ecis-dark min-h-screen text-white flex flex-col transform transition-transform duration-300 ease-in-out lg:translate-x-0 {open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}"
>
  <!-- Header del Sidebar -->
  <div class="p-4 md:p-6 border-b border-ecis-dark/30 flex items-center justify-between">
    <div>
      <h1 class="text-xl font-bold">BRISA</h1>
      <p class="text-sm text-slate-300 mt-1">Sistema Escolar</p>
    </div>
    <!-- Botón cerrar para móvil -->
    <button
      on:click={() => { open = false; dispatch('close'); }}
      class="lg:hidden text-slate-300 hover:text-white p-2"
      aria-label="Cerrar menú"
    >
      <i class="bi bi-x-lg text-xl"></i>
    </button>
  </div>
  
  <!-- Navegación -->
  <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
    {#each menuItems as item}
      <button
        on:click={() => handleClick(item.path, item.disabled || false)}
        disabled={item.disabled || false}
        class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
          {isActive(item.path) 
            ? 'bg-ecis-turquesa text-white' 
            : 'text-slate-300 hover:bg-ecis-dark/50 hover:text-ecis-turquesa'}
          {item.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}"
      >
        <i class="bi {item.icon} text-lg flex-shrink-0"></i>
        <span class="font-medium">{item.label}</span>
      </button>
    {/each}
  </nav>
  
  <!-- Footer del Sidebar -->
  <div class="p-4 border-t border-ecis-dark/30">
    <button
      on:click={handleLogout}
      class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-ecis-dark/50 hover:text-ecis-turquesa transition-colors"
    >
      <i class="bi bi-box-arrow-right text-lg"></i>
      <span class="font-medium">Cerrar Sesión</span>
    </button>
  </div>
</aside>
