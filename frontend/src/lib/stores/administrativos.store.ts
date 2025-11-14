import { writable } from 'svelte/store';
import type { Administrativo } from '$lib/types';
import { administrativosApi } from '$lib/services/api';

function createAdministrativosStore() {
  const { subscribe, set, update } = writable<Administrativo[]>([]);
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
        const data = await administrativosApi.getAll();
        set(data);
      } catch (e) {
        error.set(e instanceof Error ? e.message : 'Error al cargar administrativos');
      } finally {
        loading.set(false);
      }
    },

    async add(administrativo: Omit<Administrativo, 'id'>) {
      loading.set(true);
      error.set(null);
      try {
        const nuevo = await administrativosApi.create(administrativo);
        update(list => [...list, nuevo]);
        return nuevo;
      } catch (e) {
        error.set(e instanceof Error ? e.message : 'Error al crear administrativo');
        throw e;
      } finally {
        loading.set(false);
      }
    },

    async update(id: string, cambios: Partial<Administrativo>) {
      loading.set(true);
      error.set(null);
      try {
        const actualizado = await administrativosApi.update(id, cambios);
        if (actualizado) {
          update(list => list.map(a => a.id === id ? actualizado : a));
        }
        return actualizado;
      } catch (e) {
        error.set(e instanceof Error ? e.message : 'Error al actualizar administrativo');
        throw e;
      } finally {
        loading.set(false);
      }
    },

    async remove(id: string) {
      loading.set(true);
      error.set(null);
      try {
        const success = await administrativosApi.delete(id);
        if (success) {
          update(list => list.filter(a => a.id !== id));
        }
        return success;
      } catch (e) {
        error.set(e instanceof Error ? e.message : 'Error al eliminar administrativo');
        throw e;
      } finally {
        loading.set(false);
      }
    }
  };
}

export const administrativosStore = createAdministrativosStore();
