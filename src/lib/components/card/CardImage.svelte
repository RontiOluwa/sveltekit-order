<script lang="ts">
	let { icon, name, color, id } = $props<{
		icon: string;
		name: string;
		color?: string;
		id: number;
	}>();
</script>

<div class="absolute top-4 block -translate-x-1/2 md:hidden">
	<img src={icon} alt={name} loading="lazy" class="h-auto w-auto" />
</div>
