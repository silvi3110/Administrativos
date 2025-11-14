<script lang="ts">
  import type { Administrativo } from '$lib/types';
  import { goto } from '$app/navigation';
  import Chip from '../ui/Chip.svelte';
  import Badge from '../ui/Badge.svelte';
  import Card from '../ui/Card.svelte';
  
  export let administrativo: Administrativo;
  
  function getInitials(nombre: string): string {
    return nombre
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
  
  function handleClick() {
    goto(`/administrativos/${administrativo.id}`);
  }
</script>

<Card>
  <button
    on:click={handleClick}
    class="text-left w-full hover:opacity-90 transition-opacity cursor-pointer"
  >
    <div class="flex items-start gap-3">
      <!-- Avatar -->
      <div class="w-14 h-14 bg-ecis-turquesa rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0">
        {getInitials(administrativo.nombreCompleto)}
      </div>
      
      <!-- Contenido -->
      <div class="flex-1 min-w-0">
        <h3 class="font-semibold text-slate-800 text-base mb-2 leading-tight">
          {administrativo.nombreCompleto}
        </h3>
        
        <!-- Cargo -->
        <div class="mb-2">
          <Chip variant="turquesa">{administrativo.cargoPrincipal}</Chip>
        </div>
        
        <!-- Departamentos -->
        <div class="flex flex-wrap gap-1.5 mb-3">
          {#each administrativo.departamentos.slice(0, 2) as depto}
            <Chip variant="secondary">{depto}</Chip>
          {/each}
          {#if administrativo.departamentos.length > 2}
            <Chip variant="secondary">+{administrativo.departamentos.length - 2}</Chip>
          {/if}
        </div>
        
        <!-- Footer con horas y estado -->
        <div class="flex items-center justify-between pt-2 border-t border-slate-100">
          <div class="flex items-center gap-1.5 text-slate-600">
            <i class="bi bi-clock text-sm"></i>
            <span class="text-xs font-medium">{administrativo.horasSemana} hrs/sem</span>
          </div>
          <Badge status={administrativo.estado} />
        </div>
      </div>
    </div>
  </button>
</Card>
