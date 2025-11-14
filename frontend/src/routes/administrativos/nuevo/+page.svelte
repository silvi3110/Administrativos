<script lang="ts">
  import { goto } from '$app/navigation';
  import { administrativosStore } from '$lib/stores/administrativos.store';
  import { DEPARTAMENTOS } from '$lib/services/api';
  import Input from '$lib/components/ui/Input.svelte';
  import Button from '$lib/components/ui/Button.svelte';
  import Card from '$lib/components/ui/Card.svelte';
  import Chip from '$lib/components/ui/Chip.svelte';
  import type { Estado } from '$lib/types';
  
  let nombreCompleto = '';
  let correo = '';
  let telefono = '';
  let anosExperiencia = 0;
  let estado: Estado = 'Activo';
  let cargoPrincipal = '';
  let horasSemana = 40;
  let departamentosSeleccionados: string[] = [];
  let submitting = false;
  
  function toggleDepartamento(depto: string) {
    if (departamentosSeleccionados.includes(depto)) {
      departamentosSeleccionados = departamentosSeleccionados.filter(d => d !== depto);
    } else {
      departamentosSeleccionados = [...departamentosSeleccionados, depto];
    }
  }
  
  async function handleSubmit() {
    if (!nombreCompleto || !correo || !cargoPrincipal) {
      alert('Por favor completa los campos requeridos');
      return;
    }
    
    submitting = true;
    try {
      await administrativosStore.add({
        nombreCompleto,
        correo,
        telefono,
        anosExperiencia,
        estado,
        cargoPrincipal,
        horasSemana,
        departamentos: departamentosSeleccionados
      });
      goto('/administrativos');
    } catch (error) {
      alert('Error al crear administrativo');
      console.error(error);
    } finally {
      submitting = false;
    }
  }
</script>

<div class="space-y-4 md:space-y-6 max-w-4xl mx-auto">
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 md:gap-4">
    <h1 class="text-xl md:text-2xl font-bold text-slate-800">Nuevo Administrativo</h1>
    <Button variant="secondary" on:click={() => goto('/administrativos')} class="w-full sm:w-auto justify-center">
      <i class="bi bi-arrow-left"></i>
      Cancelar
    </Button>
  </div>
  
  <Card>
    <h2 class="text-base md:text-lg font-semibold text-slate-800 mb-4">Información Básica</h2>
    <div class="space-y-4">
      <Input
        label="Nombre Completo"
        bind:value={nombreCompleto}
        required
        placeholder="Ej: María Elena Rojas"
      />
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Correo Electrónico"
          type="email"
          bind:value={correo}
          required
          placeholder="correo@ecis.edu"
        />
        <Input
          label="Teléfono"
          type="tel"
          bind:value={telefono}
          placeholder="+593 99 123 4567"
        />
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Input
          label="Años de Experiencia"
          type="number"
          bind:value={anosExperiencia}
          placeholder="0"
        />
        <Input
          label="Horas Semanales"
          type="number"
          bind:value={horasSemana}
          placeholder="40"
        />
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">Estado</label>
          <select
            bind:value={estado}
            class="w-full border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] px-3 py-2 text-sm md:text-base"
          >
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
          </select>
        </div>
      </div>
      <Input
        label="Cargo Principal"
        bind:value={cargoPrincipal}
        required
        placeholder="Ej: Directora Académica"
      />
    </div>
  </Card>
  
  <Card>
    <h2 class="text-base md:text-lg font-semibold text-slate-800 mb-4">Asignar Departamentos</h2>
    <div class="flex flex-wrap gap-2">
      {#each DEPARTAMENTOS as depto}
        <button
          on:click={() => toggleDepartamento(depto)}
          type="button"
          class="px-3 py-1.5 rounded-full text-sm md:text-base font-medium transition-colors
            {departamentosSeleccionados.includes(depto)
              ? 'bg-ecis-turquesa text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}"
        >
          {depto}
          {#if departamentosSeleccionados.includes(depto)}
            <i class="bi bi-check-lg ml-1"></i>
          {/if}
        </button>
      {/each}
    </div>
    {#if departamentosSeleccionados.length > 0}
      <div class="mt-4 pt-4 border-t border-slate-200">
        <p class="text-xs md:text-sm text-slate-600 mb-2">Departamentos seleccionados:</p>
        <div class="flex flex-wrap gap-2">
          {#each departamentosSeleccionados as depto}
            <Chip variant="turquesa" class="text-xs">{depto}</Chip>
          {/each}
        </div>
      </div>
    {/if}
  </Card>
  
  <div class="flex flex-col sm:flex-row justify-end gap-3">
    <Button variant="secondary" on:click={() => goto('/administrativos')} class="w-full sm:w-auto justify-center">
      Cancelar
    </Button>
    <Button variant="primary" on:click={handleSubmit} disabled={submitting} class="w-full sm:w-auto justify-center">
      {submitting ? 'Guardando...' : 'Guardar Administrativo'}
    </Button>
  </div>
</div>
