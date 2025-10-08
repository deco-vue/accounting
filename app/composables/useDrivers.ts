import { apiFetch } from "./useApi";
import type {
  Driver,
  DriverAnalytics,
  DriverFilter,
  Subcomany,
} from "~/types/drivers";
import type { ApiResponse } from "~/types";

export const useDrivers = () => {
  const drivers = ref<Driver[]>([]);

  const analytics = ref<DriverAnalytics>({
    total: 0,
    by_type: [],
    by_status: [],
  });
  const isLoading = ref<boolean>(false);
  const companies = ref<Subcomany[]>([]);

  const getDrivers = async (filter: DriverFilter) => {
    try {
      isLoading.value = true;
      const { data } = await apiFetch<ApiResponse<Driver>>(`/api/v1/drivers/`, {
        method: "GET",
        params: filter,
      });
      drivers.value = [...drivers.value, ...data];
    } catch (error) {
      console.error(error);
    } finally {
      isLoading.value = false;
    }
  };

  const getAnalytics = async () => {
    analytics.value = await apiFetch<DriverAnalytics>(
      "/api/v1/driver-analytics/"
    );
  };

  const getCompanies = async () => {
    const { data } =
      await apiFetch<ApiResponse<Subcomany>>(`/api/v1/subcompany/`);
    companies.value = data;
  };

  return {
    drivers,
    getDrivers,
    isLoading,
    analytics,
    getAnalytics,
    companies,
    getCompanies,
  };
};
