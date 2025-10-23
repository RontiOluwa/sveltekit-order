<script>
	import Button from '../ui/Button.svelte';
	import { faBookmark } from '@fortawesome/free-regular-svg-icons';
	import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
	let { parent } = $props();
</script>

<div class="grid grid-cols-2 gap-1 p-4 {parent === 'index' ? `lg:hidden` : null}">
	<Button
		width="w-full"
		text="Save"
		icon={faBookmark}
		rounded="rounded-4xl"
		bg={parent === 'index' ? 'light-blue' : ''}
		color="--color-dark-blue"
	/>
	<Button
		width="w-full"
		text="Pay"
		icon={faArrowRight}
		rounded="rounded-4xl"
		bg="dark-blue"
		color="--color-white"
	/>
</div>
