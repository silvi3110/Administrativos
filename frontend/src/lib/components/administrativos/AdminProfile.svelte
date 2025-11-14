<script lang="ts">
  import type { Administrativo } from '$lib/types';
  import { goto } from '$app/navigation';
  import Chip from '../ui/Chip.svelte';
  import Badge from '../ui/Badge.svelte';
  import Button from '../ui/Button.svelte';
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
</script>

<div class="space-y-6">
  <!-- Header -->
  <Card>
    <div class="flex items-start gap-6">
      <div class="w-24 h-24 bg-ecis-turquesa rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
        {getInitials(administrativo.nombreCompleto)}
      </div>
      
      <div class="flex-1">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h1 class="text-2xl font-bold text-slate-800 mb-2">{administrativo.nombreCompleto}</h1>
            <Chip variant="turquesa" class="inline-block">{administrativo.cargoPrincipal}</Chip>
          </div>
          <Badge status={administrativo.estado} />
        </div>
        
        <div class="flex items-center gap-4">
          <Button variant="secondary" on:click={() => goto('/administrativos')}>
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
        <p class="text-slate-800 font-medium">{administrativo.anosExperiencia} años</p>
      </div>
      <div class="flex items-center gap-2">
        <i class="bi bi-envelope text-ecis-turquesa"></i>
        <span class="text-slate-800">{administrativo.correo}</span>
      </div>
      {#if administrativo.telefono}
        <div class="flex items-center gap-2">
          <i class="bi bi-telephone text-ecis-turquesa"></i>
          <span class="text-slate-800">{administrativo.telefono}</span>
        </div>
      {/if}
    </div>
  </Card>
  
  <!-- Horas Semanales -->
  <Card>
    <div class="flex items-center justify-between">
      <h2 class="text-lg font-semibold text-slate-800">Horas Semanales</h2>
      <div class="flex items-center gap-2 text-ecis-turquesa">
        <i class="bi bi-clock text-xl"></i>
        <span class="text-2xl font-bold">{administrativo.horasSemana} hrs/semana</span>
      </div>
    </div>
  </Card>
  
  <!-- Departamentos Asignados -->
  <Card>
    <h2 class="text-lg font-semibold text-slate-800 mb-4">Departamentos Asignados</h2>
    <div class="flex flex-wrap gap-2">
      {#each administrativo.departamentos as depto}
        <Chip variant="secondary">{depto}</Chip>
      {/each}
      {#if administrativo.departamentos.length === 0}
        <p class="text-slate-400">No hay departamentos asignados</p>
      {/if}
    </div>
  </Card>
</div>
