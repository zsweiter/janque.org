<script setup lang="ts">
import { useHead, useSeoMeta } from "nuxt/app";

useSeoMeta({
    title: "Sobre Nosotros | Janque",
    description: "Conoce el proyecto Janque, una iniciativa comunitaria.",
});
</script>

<template>
    <div>
        <AppSection
            gray
            title="Sobre Janque"
            subtitle="Un proyecto digital independiente de documentación cultural y comunitaria."
        >
            <div class="prose prose-lg prose-gray text-gray-500">
                <p>
                    Este sitio web nace de la necesidad de tener un espacio propio donde nuestra comunidad
                    pueda verse reflejada. No somos un medio comercial ni gubernamental; somos vecinos
                    contando nuestra propia historia.
                </p>
            </div>
        </AppSection>

        <AppSection>
            <div class="grid grid-cols-1 gap-12 lg:grid-cols-2">
                <div>
                    <h3 class="text-2xl font-bold tracking-tight text-gray-900">Nuestra Misión</h3>
                    <p class="mt-4 text-lg text-gray-600">
                        Preservar la identidad cultural de Janque, facilitar el acceso a la información local
                        y fomentar la participación ciudadana a través de un medio digital moderno y
                        accesible.
                    </p>
                </div>
                <div>
                    <h3 class="text-2xl font-bold tracking-tight text-gray-900">Valores</h3>
                    <ul role="list" class="mt-4 space-y-4 text-gray-600">
                        <li class="flex gap-x-3">
                            <span class="font-semibold text-primary">Independencia:</span>
                            Autonomía editorial y de gestión.
                        </li>
                        <li class="flex gap-x-3">
                            <span class="font-semibold text-primary">Respeto:</span>
                            Cuidado de la privacidad y la dignidad de las personas.
                        </li>
                        <li class="flex gap-x-3">
                            <span class="font-semibold text-primary">Comunidad:</span>
                            Prioridad al interés colectivo sobre el individual.
                        </li>
                    </ul>
                </div>
            </div>
        </AppSection>

        <AppSection gray>
            <div
                class="rounded-2xl bg-gray-900 px-6 py-12 sm:px-12 lg:px-16 lg:py-16 mx-auto max-w-4xl text-center"
            >
                <h2 class="text-3xl font-bold tracking-tight text-white mb-6">¿Quieres colaborar?</h2>
                <p class="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                    Este proyecto se construye entre todos. Si tienes fotos antiguas, historias para contar o
                    quieres informar sobre un evento, contáctanos.
                </p>
                <a
                    href="mailto:contacto@janque.org"
                    class="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    Escribir a la redacción
                </a>
            </div>
        </AppSection>
    </div>
</template>
