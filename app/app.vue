<script setup lang="ts">
onMounted(() => {
    // const splash = document.getElementById("pg-splash");
    // if (splash) {
    //     splash.classList.add("pg-splash--close");
    //     setTimeout(() => {
    //         splash.style.display = "none";
    //     }, 1300); // Hide splash after 1.3 seconds
    // }
    // requestAnimationFrame(() => {
    //     // @ts-ignore
    //     window.closeSplash?.();
    // });
    window.addEventListener("app:ready", () => {
        console.log("app:ready event received");
        requestAnimationFrame(() => {
            // @ts-ignore
            window.closeSplash?.();
        });
    });
});
</script>
<template>
    <NuxtLayout>
        <NuxtPage />
    </NuxtLayout>
</template>
