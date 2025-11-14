<script lang="ts">
  import type { Profesor } from '$lib/types';
  import { goto } from '$app/navigation';
  import Chip from '../ui/Chip.svelte';
  import Badge from '../ui/Badge.svelte';
  import Card from '../ui/Card.svelte';
  
  export let profesor: Profesor;
  
  function getInitials(nombre: string): string {
    return nombre
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
  
  function getTotalHoras(): number {
    return profesor.cargaHoraria.reduce((total, carga) => {
      return total + (carga.horasSemana || 0);
    }, 0);
  }
  
  function getCursosUnicos(): string[] {
    const cursos = new Set<string>();
    profesor.cargaHoraria.forEach(carga => {
      cursos.add(`${carga.curso} ${carga.paralelo}`);
    });
    return Array.from(cursos);
  }
  
  function handleClick() {
    goto(`/profesores/${profesor.id}`);
  }
</script>

<Card>
  <button
    on:click={handleClick}
    class="text-left w-full hover:opacity-90 transition-opacity cursor-pointer"
  >
    <div class="flex items-start gap-3">
      <!-- Avatar -->
      <div class="w-14 h-14 bg-ecis-celeste rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0">
        {getInitials(profesor.nombreCompleto)}
      </div>
      
      <!-- Contenido -->
      <div class="flex-1 min-w-0">
        <h3 class="font-semibold text-slate-800 text-base mb-2 leading-tight">
          {profesor.nombreCompleto}
        </h3>
        
        {#if profesor.materiaPrincipal}
          <div class="mb-2">
            <Chip variant="materia">{profesor.materiaPrincipal}</Chip>
          </div>
        {/if}
        
        <!-- Cursos -->
        <div class="flex flex-wrap gap-1.5 mb-3">
          {#each getCursosUnicos().slice(0, 2) as curso}
            <Chip variant="secondary">{curso}</Chip>
          {/each}
          {#if getCursosUnicos().length > 2}
            <Chip variant="secondary">+{getCursosUnicos().length - 2}</Chip>
          {/if}
        </div>
        
        <!-- Footer con horas y estado -->
        <div class="flex items-center justify-between pt-2 border-t border-slate-100">
          <div class="flex items-center gap-1.5 text-slate-600">
            <i class="bi bi-clock text-sm"></i>
            <span class="text-xs font-medium">{getTotalHoras().toFixed(0)} hrs/sem</span>
          </div>
          <Badge status={profesor.estado} />
        </div>
      </div>
    </div>
  </button>
</Card>
