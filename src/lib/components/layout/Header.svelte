<script lang="ts">
	import Button from '../ui/Button.svelte';
	import logo from '$lib/assets/logo.svg';
	import { faArrowLeft, faSearch, faBars, faSliders } from '@fortawesome/free-solid-svg-icons';
	let { handleSideBar } = $props();
</script>

<div
	class="flex flex-col flex-row-reverse items-center justify-between space-y-4 bg-white p-8 lg:flex-row lg:items-start lg:space-y-0 lg:space-x-4"
>
	<div class="w-full text-right lg:w-1/3 lg:text-left">
		<Button
			text="Back"
			width="w-24"
			icon={faArrowLeft}
			rounded="rounded-4xl"
			bg="grey"
			dynamic_class="hidden lg:block"
		/>
		<span
			onclick={handleSideBar}
			role="button"
			tabindex="0"
			aria-label={`Close Sidebar`}
			onkeydown={(e) => e.key === 'Enter' && handleSideBar()}
		>
			<Button
				width="size-[30px]"
				icon={faBars}
				rounded="rounded-full"
				dynamic_class="block lg:hidden float-right"
			/>
		</span>
	</div>
	<div class="hidden w-full justify-items-center lg:block lg:w-1/3">
		<img src={logo} alt="" loading="lazy" />
	</div>
	<div class="flex w-full justify-items-end text-center lg:w-1/3">
		<div class="flex size-full space-x-4 lg:justify-end">
			<Button icon={faSearch} rounded="rounded-full" bg="grey" />
			<Button icon={faSliders} rounded="rounded-full" bg="grey" />
		</div>
	</div>
</div>
