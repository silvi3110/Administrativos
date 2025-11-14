
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/administrativos" | "/administrativos/nuevo" | "/administrativos/[id]" | "/dashboard" | "/profesores" | "/profesores/nuevo" | "/profesores/[id]";
		RouteParams(): {
			"/administrativos/[id]": { id: string };
			"/profesores/[id]": { id: string }
		};
		LayoutParams(): {
			"/": { id?: string };
			"/administrativos": { id?: string };
			"/administrativos/nuevo": Record<string, never>;
			"/administrativos/[id]": { id: string };
			"/dashboard": Record<string, never>;
			"/profesores": { id?: string };
			"/profesores/nuevo": Record<string, never>;
			"/profesores/[id]": { id: string }
		};
		Pathname(): "/" | "/administrativos" | "/administrativos/" | "/administrativos/nuevo" | "/administrativos/nuevo/" | `/administrativos/${string}` & {} | `/administrativos/${string}/` & {} | "/dashboard" | "/dashboard/" | "/profesores" | "/profesores/" | "/profesores/nuevo" | "/profesores/nuevo/" | `/profesores/${string}` & {} | `/profesores/${string}/` & {};
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): string & {};
	}
}