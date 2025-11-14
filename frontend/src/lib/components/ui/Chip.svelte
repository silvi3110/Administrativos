<script lang="ts">
  export let variant: 'primary' | 'secondary' | 'turquesa' | 'materia' = 'primary';
  
  const variants = {
    primary: 'bg-[#27C5DA] text-white',
    secondary: 'bg-[#7A95D9] text-white',
    turquesa: 'bg-[#3AC0B8] text-white',
    materia: 'bg-cyan-50 text-cyan-700'
  };
</script>

<span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-medium {variants[variant]} {$$props.class || ''}">
  <slot />
</span>
