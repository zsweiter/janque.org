<template>
    <div
        class="flex min-h-screen flex-col bg-white font-sans text-gray-900 antialiased selection:bg-primary-100 selection:text-primary-900"
    >
        <LayoutHeader />
        <main class="flex-1">
            <slot />
        </main>
        <LayoutFooter />
    </div>
</template>
