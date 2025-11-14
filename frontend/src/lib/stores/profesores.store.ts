import { writable } from 'svelte/store';
import type { Profesor } from '$lib/types';
import { profesoresApi } from '$lib/services/api';

function createProfesoresStore() {
  const { subscribe, set, update } = writable<Profesor[]>([]);
  const loading = writable<boolean>(false);
  const error = writable<string | null>(null);

  return {
    subscribe,
    loading: { subscribe: loading.subscribe },
    error: { subscribe: error.subscribe },

    async load() {
      loading.set(true);
      error.set(null);
      try {
        const data = await profesoresApi.getAll();
        set(data);
      } catch (e) {
        error.set(e instanceof Error ? e.message : 'Error al cargar profesores');
      } finally {
        loading.set(false);
      }
    },

    async add(profesor: Omit<Profesor, 'id'>) {
      loading.set(true);
      error.set(null);
      try {
        const nuevo = await profesoresApi.create(profesor);
        update(list => [...list, nuevo]);
        return nuevo;
      } catch (e) {
        error.set(e instanceof Error ? e.message : 'Error al crear profesor');
        throw e;
      } finally {
        loading.set(false);
      }
    },

    async update(id: string, cambios: Partial<Profesor>) {
      loading.set(true);
      error.set(null);
      try {
        const actualizado = await profesoresApi.update(id, cambios);
        if (actualizado) {
          update(list => list.map(p => p.id === id ? actualizado : p));
        }
        return actualizado;
      } catch (e) {
        error.set(e instanceof Error ? e.message : 'Error al actualizar profesor');
        throw e;
      } finally {
        loading.set(false);
      }
    },

    async remove(id: string) {
      loading.set(true);
      error.set(null);
      try {
        const success = await profesoresApi.delete(id);
        if (success) {
          update(list => list.filter(p => p.id !== id));
        }
        return success;
      } catch (e) {
        error.set(e instanceof Error ? e.message : 'Error al eliminar profesor');
        throw e;
      } finally {
        loading.set(false);
      }
    }
  };
}

export const profesoresStore = createProfesoresStore();
