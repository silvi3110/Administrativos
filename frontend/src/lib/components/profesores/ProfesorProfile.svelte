<script lang="ts">
  import type { Profesor } from '$lib/types';
  import { goto } from '$app/navigation';
  import Chip from '../ui/Chip.svelte';
  import Badge from '../ui/Badge.svelte';
  import Button from '../ui/Button.svelte';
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
</script>

<div class="space-y-6">
  <!-- Header -->
  <Card>
    <div class="flex items-start gap-6">
      <!-- Avatar -->
      <div class="w-24 h-24 bg-ecis-celeste rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
        {getInitials(profesor.nombreCompleto)}
      </div>
      
      <!-- Información -->
      <div class="flex-1">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h1 class="text-2xl font-bold text-slate-800 mb-2">{profesor.nombreCompleto}</h1>
            {#if profesor.materiaPrincipal}
              <Chip variant="materia" class="inline-block">{profesor.materiaPrincipal}</Chip>
            {/if}
          </div>
          <Badge status={profesor.estado} />
        </div>
        
        <!-- Botones -->
        <div class="flex items-center gap-4">
          <Button variant="secondary" on:click={() => goto('/profesores')}>
            <i class="bi bi-arrow-left"></i>
            Volver a la Lista
          </Button>
          <Button variant="turquesa">
            <i class="bi bi-pencil"></i>
            Editar Perfil
          </Button>
        </div>
      </div>
    </div>
  </Card>
  
  <!-- Información -->
  <Card>
    <h2 class="text-lg font-semibold text-slate-800 mb-4">Información</h2>
    <div class="space-y-3">
      <div>
        <span class="text-sm text-slate-600">Experiencia:</span>
        <p class="text-slate-800 font-medium">{profesor.anosExperiencia} años</p>
      </div>
      <div class="flex items-center gap-2">
        <i class="bi bi-envelope text-ecis-celeste"></i>
        <span class="text-slate-800">{profesor.correo}</span>
      </div>
      {#if profesor.telefono}
        <div class="flex items-center gap-2">
          <i class="bi bi-telephone text-ecis-celeste"></i>
          <span class="text-slate-800">{profesor.telefono}</span>
        </div>
      {/if}
    </div>
  </Card>
  
  <!-- Carga Horaria Total -->
  <Card>
    <div class="flex items-center justify-between">
      <h2 class="text-lg font-semibold text-slate-800">Carga Horaria Semanal</h2>
      <div class="flex items-center gap-2 text-ecis-celeste">
        <i class="bi bi-clock text-xl"></i>
        <span class="text-2xl font-bold">{getTotalHoras().toFixed(0)} hrs/semana</span>
      </div>
    </div>
  </Card>
  
  <!-- Cursos Asignados -->
  <Card>
    <h2 class="text-lg font-semibold text-slate-800 mb-4">Cursos Asignados</h2>
    <div class="flex flex-wrap gap-2">
      {#each getCursosUnicos() as curso}
        <Chip variant="secondary">{curso}</Chip>
      {/each}
      {#if getCursosUnicos().length === 0}
        <p class="text-slate-400">No hay cursos asignados</p>
      {/if}
    </div>
  </Card>
</div>
