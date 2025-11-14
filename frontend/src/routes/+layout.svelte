<script lang="ts">
  import '../app.css';
  import Sidebar from '$lib/components/layout/Sidebar.svelte';
  import Topbar from '$lib/components/layout/Topbar.svelte';
  import { fade } from 'svelte/transition';
  
  let sidebarOpen = false;
  
  function toggleSidebar() {
    sidebarOpen = !sidebarOpen;
  }
  
  function closeSidebar() {
    sidebarOpen = false;
  }
</script>

<div class="flex min-h-screen bg-slate-50">
  <!-- Overlay para móvil cuando el sidebar está abierto -->
  {#if sidebarOpen}
    <div
      class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
      on:click={closeSidebar}
      transition:fade={{ duration: 200 }}
    ></div>
  {/if}
  
  <!-- Sidebar -->
  <Sidebar bind:open={sidebarOpen} on:close={closeSidebar} />
  
  <!-- Contenido principal -->
  <div class="flex-1 flex flex-col min-w-0">
    <Topbar on:toggleSidebar={toggleSidebar} />
    <main class="flex-1 p-4 md:p-6 overflow-y-auto">
      <slot />
    </main>
  </div>
</div>

<style>
  :global(.fade) {
    transition: opacity 0.2s;
  }
</style>
