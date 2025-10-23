<script lang="ts">
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import type { Button } from '$lib/types/index';
	let {
		text = '',
		color = '',
		dynamic_class = '',
		icon,
		width = 'w-auto',
		rounded = 'rounded-lg',
		bg = '',
		action = () => {}
	}: Button & { action?: () => void } = $props();
</script>

<button
	class={`text-(${color}) ${text !== undefined && 'p-2'}  ${width} cursor-pointer  ${rounded} ${
		bg === 'grey'
			? `bg-(--color-light-grey)`
			: bg === 'dark-blue'
				? 'bg-(--color-dark-blue) text-white'
				: bg === 'light-blue'
					? 'bg-(--color-light-blue)'
					: ''
	} ${dynamic_class !== undefined && dynamic_class} text-sm`}
	onclick={() => action}
>
	<FontAwesomeIcon {icon} size="sm" />
	{#if text}
		{text}
	{/if}
</button>
