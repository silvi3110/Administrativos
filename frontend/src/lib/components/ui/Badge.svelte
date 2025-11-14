<script lang="ts">
  export let status: 'Activo' | 'Inactivo' = 'Activo';
</script>

{#if status === 'Activo'}
  <span class="rounded-full px-3 py-1 text-sm bg-emerald-50 text-emerald-700 font-medium">
    Activo
  </span>
{:else}
  <span class="rounded-full px-3 py-1 text-sm bg-red-50 text-red-700 font-medium">
    Inactivo
  </span>
{/if}
