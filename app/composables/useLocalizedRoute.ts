export const useLocalizedRoute = () => {
    const route = useRoute();
    const getBaseRouteName = (name: string) => {
        return name.split("___")[0];
    };

    return computed(() => ({
        ...route,
        baseName: getBaseRouteName(String(route.name)),
    }));
};
