import { apiFetch } from "./useApi";

export const useDrivers = () => {
  const drivers = ref<any[]>([]);

  const analytics = ref<any>({});
  const isLoading = ref<boolean>(false);

  const getDrivers = async (filter: any = {}) => {
    try {
      isLoading.value = true;
      const response = await apiFetch<any>(`/api/v1/drivers/`, {
        method: "GET",
        params: filter,
      });
      drivers.value = [...drivers.value, ...response.data];
    } catch (error) {
      console.error(error);
    } finally {
      isLoading.value = false;
    }
  };

  const getAnalytics = async () => {
    analytics.value = await apiFetch<any>("/api/v1/driver-analytics/");
  };

  return {
    drivers,
    getDrivers,
    isLoading,
    analytics,
    getAnalytics,
  };
};
