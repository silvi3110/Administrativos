<script lang="ts">
  export let variant: 'primary' | 'secondary' | 'turquesa' | 'danger' = 'primary';
  export let type: 'button' | 'submit' | 'reset' = 'button';
  export let disabled: boolean = false;
  
  const variants = {
    primary: 'bg-[#27C5DA] hover:bg-cyan-500 text-white',
    secondary: 'bg-[#7A95D9] hover:bg-indigo-500 text-white',
    turquesa: 'bg-[#3AC0B8] hover:bg-teal-500 text-white',
    danger: 'bg-[#EF5C52] hover:bg-red-500 text-white'
  };
</script>

<button
  type={type}
  {disabled}
  class="rounded-lg px-4 py-2 font-semibold flex items-center gap-2 transition-colors {variants[variant]} {disabled ? 'opacity-50 cursor-not-allowed' : ''} {$$props.class || ''}"
  on:click
>
  <slot />
</button>
