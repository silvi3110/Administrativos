<script lang="ts">
  import { goto } from '$app/navigation';
  import { profesoresStore } from '$lib/stores/profesores.store';
  import { profesoresApi } from '$lib/services/api';
  import { MATERIAS, DEPARTAMENTOS } from '$lib/services/api';
  import CargaHorariaModal from '$lib/components/profesores/CargaHorariaModal.svelte';
  import Input from '$lib/components/ui/Input.svelte';
  import Button from '$lib/components/ui/Button.svelte';
  import Card from '$lib/components/ui/Card.svelte';
  import Chip from '$lib/components/ui/Chip.svelte';
  import type { CargaHoraria } from '$lib/types';
  import type { Estado } from '$lib/types';
  
  let nombreCompleto = '';
  let correo = '';
  let telefono = '';
  let anosExperiencia = 0;
  let estado: Estado = 'Activo';
  let materiaPrincipal = '';
  let cargaHoraria: Omit<CargaHoraria, 'id' | 'horasSemana'>[] = [];
  let modalOpen = false;
  let submitting = false;
  
  function calcularHoras(horaInicio: string, horaFin: string): number {
    const [h1, m1] = horaInicio.split(':').map(Number);
    const [h2, m2] = horaFin.split(':').map(Number);
    const minutos1 = h1 * 60 + m1;
    const minutos2 = h2 * 60 + m2;
    return (minutos2 - minutos1) / 60;
  }
  
  function getTotalHoras(): number {
    return cargaHoraria.reduce((total, carga) => {
      return total + calcularHoras(carga.horaInicio, carga.horaFin);
    }, 0);
  }
  
  function handleAddCarga(carga: Omit<CargaHoraria, 'id' | 'horasSemana'>) {
    cargaHoraria = [...cargaHoraria, carga];
    modalOpen = false;
    if (!materiaPrincipal) {
      materiaPrincipal = carga.materia;
    }
  }
  
  function handleRemoveCarga(index: number) {
    cargaHoraria = cargaHoraria.filter((_, i) => i !== index);
  }
  
  async function handleSubmit() {
    if (!nombreCompleto || !correo) {
      alert('Por favor completa los campos requeridos');
      return;
    }
    
    submitting = true;
    try {
      await profesoresStore.add({
        nombreCompleto,
        correo,
        telefono,
        anosExperiencia,
        estado,
        materiaPrincipal: materiaPrincipal || undefined,
        cargaHoraria: cargaHoraria.map((c, i) => ({
          ...c,
          id: `temp-${i}`,
          horasSemana: calcularHoras(c.horaInicio, c.horaFin)
        }))
      });
      goto('/profesores');
    } catch (error) {
      alert('Error al crear profesor');
      console.error(error);
    } finally {
      submitting = false;
    }
  }
</script>

<div class="space-y-4 md:space-y-6 max-w-4xl mx-auto">
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 md:gap-4">
    <h1 class="text-xl md:text-2xl font-bold text-slate-800">Nuevo Profesor</h1>
    <Button variant="secondary" on:click={() => goto('/profesores')} class="w-full sm:w-auto justify-center">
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
        placeholder="Ej: Juan Pérez"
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
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Años de Experiencia"
          type="number"
          bind:value={anosExperiencia}
          placeholder="0"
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
    </div>
  </Card>
  
  <Card>
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 md:gap-4 mb-4">
      <h2 class="text-base md:text-lg font-semibold text-slate-800">Carga Horaria Asignada</h2>
      <Button variant="primary" on:click={() => modalOpen = true} class="w-full sm:w-auto justify-center">
        <i class="bi bi-plus-lg"></i>
        Asignar Carga Horaria
      </Button>
    </div>
    
    {#if cargaHoraria.length > 0}
      <div class="space-y-3 mb-4">
        {#each cargaHoraria as carga, index}
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-slate-50 rounded-lg">
            <div class="flex-1">
              <div class="flex flex-wrap items-center gap-2 md:gap-3">
                <Chip variant="primary" class="text-xs">{carga.materia}</Chip>
                <span class="text-xs md:text-sm text-slate-600">{carga.dia}</span>
                <span class="text-xs md:text-sm font-medium">{carga.curso} {carga.paralelo}</span>
                <span class="text-xs md:text-sm text-slate-600">{carga.horaInicio} - {carga.horaFin}</span>
                <span class="text-xs md:text-sm font-medium text-ecis-celeste">
                  {calcularHoras(carga.horaInicio, carga.horaFin).toFixed(1)}h
                </span>
              </div>
            </div>
            <button
              on:click={() => handleRemoveCarga(index)}
              class="text-red-500 hover:text-red-700 p-1 self-start sm:self-auto"
              aria-label="Eliminar carga"
            >
              <i class="bi bi-trash text-lg"></i>
            </button>
          </div>
        {/each}
      </div>
      
      <div class="pt-4 border-t border-slate-200">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span class="text-sm md:text-base font-medium text-slate-700">Total de horas semanales:</span>
          <span class="text-lg md:text-xl font-bold text-ecis-celeste">{getTotalHoras().toFixed(1)} hrs/semana</span>
        </div>
      </div>
    {:else}
      <p class="text-slate-400 text-center py-4 text-sm md:text-base">No hay cargas horarias asignadas</p>
    {/if}
  </Card>
  
  <div class="flex flex-col sm:flex-row justify-end gap-3">
    <Button variant="secondary" on:click={() => goto('/profesores')} class="w-full sm:w-auto justify-center">
      Cancelar
    </Button>
    <Button variant="primary" on:click={handleSubmit} disabled={submitting} class="w-full sm:w-auto justify-center">
      {submitting ? 'Guardando...' : 'Guardar Profesor'}
    </Button>
  </div>
</div>

<CargaHorariaModal
  open={modalOpen}
  onConfirm={handleAddCarga}
  onCancel={() => modalOpen = false}
/>
