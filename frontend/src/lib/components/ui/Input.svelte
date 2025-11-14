<script lang="ts">
  export let label: string = '';
  export let type: string = 'text';
  export let value: string | number = '';
  export let placeholder: string = '';
  export let required: boolean = false;
  export let error: string = '';
  
  let internalValue: string = '';
  
  $: {
    internalValue = String(value ?? '');
  }
  
  function handleInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (type === 'number') {
      value = target.value ? Number(target.value) : 0;
    } else {
      value = target.value;
    }
    internalValue = target.value;
  }
</script>

<div class="flex flex-col gap-1">
  {#if label}
    <label class="text-sm font-medium text-slate-700">
      {label}
      {#if required}
        <span class="text-red-500">*</span>
      {/if}
    </label>
  {/if}
  <input
    {type}
    value={internalValue}
    {placeholder}
    {required}
    class="border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-200 focus:border-[#27C5DA] px-3 py-2 w-full transition-colors text-sm md:text-base"
    on:input={handleInput}
    on:change={handleInput}
  />
  {#if error}
    <span class="text-xs text-red-500">{error}</span>
  {/if}
</div>
