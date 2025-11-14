<script lang="ts">
  import Modal from '../ui/Modal.svelte';
  import Button from '../ui/Button.svelte';
  import Input from '../ui/Input.svelte';
  import { MATERIAS, DIAS, CURSOS, PARALELOS } from '$lib/services/api';
  import type { CargaHoraria } from '$lib/types';
  
  export let open: boolean = false;
  export let onConfirm: (carga: Omit<CargaHoraria, 'id' | 'horasSemana'>) => void;
  export let onCancel: () => void;
  
  let materia: string = '';
  let dia: string = DIAS[0];
  let curso: string = CURSOS[0];
  let paralelo: string = PARALELOS[0];
  let horaInicio: string = '08:00';
  let horaFin: string = '09:30';
  
  function handleConfirm() {
    if (!materia) {
      alert('Por favor selecciona una materia');
      return;
    }
    
    onConfirm({
      materia,
      dia: dia as CargaHoraria['dia'],
      curso,
      paralelo,
      horaInicio,
      horaFin
    });
    
    // Reset form
    materia = '';
    dia = DIAS[0];
    curso = CURSOS[0];
    paralelo = PARALELOS[0];
    horaInicio = '08:00';
    horaFin = '09:30';
  }
  
  function handleCancel() {
    onCancel();
  }
</script>

<Modal {open} title="Asignar Carga Horaria" size="lg">
  <div class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-slate-700 mb-2">
        Materia <span class="text-red-500">*</span>
      </label>
      <select
        bind:value={materia}
        class="w-full border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] px-3 py-2 text-sm md:text-base"
      >
        <option value="">Selecciona una materia</option>
        {#each MATERIAS as m}
          <option value={m}>{m}</option>
        {/each}
      </select>
    </div>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">
          Día <span class="text-red-500">*</span>
        </label>
        <select
          bind:value={dia}
          class="w-full border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] px-3 py-2 text-sm md:text-base"
        >
          {#each DIAS as d}
            <option value={d}>{d}</option>
          {/each}
        </select>
      </div>
      
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">
          Curso <span class="text-red-500">*</span>
        </label>
        <select
          bind:value={curso}
          class="w-full border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] px-3 py-2 text-sm md:text-base"
        >
          {#each CURSOS as c}
            <option value={c}>{c}</option>
          {/each}
        </select>
      </div>
    </div>
    
    <div>
      <label class="block text-sm font-medium text-slate-700 mb-2">
        Paralelo <span class="text-red-500">*</span>
      </label>
      <select
        bind:value={paralelo}
        class="w-full border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] px-3 py-2 text-sm md:text-base"
      >
        {#each PARALELOS as p}
          <option value={p}>{p}</option>
        {/each}
      </select>
    </div>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">
          Hora Inicio <span class="text-red-500">*</span>
        </label>
        <input
          type="time"
          bind:value={horaInicio}
          class="w-full border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] px-3 py-2 text-sm md:text-base"
        />
      </div>
      
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">
          Hora Fin <span class="text-red-500">*</span>
        </label>
        <input
          type="time"
          bind:value={horaFin}
          class="w-full border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] px-3 py-2 text-sm md:text-base"
        />
      </div>
    </div>
    
    <div class="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-slate-200">
      <Button variant="secondary" on:click={handleCancel} class="w-full sm:w-auto justify-center">
        Cancelar
      </Button>
      <Button variant="primary" on:click={handleConfirm} class="w-full sm:w-auto justify-center">
        Confirmar
      </Button>
    </div>
  </div>
</Modal>
