export interface Driver {
  id: number;
  driver_id: string;
  driver_type: string;
  full_name: string;
  phone_number: string;
  email: string;
  status: string;
  pay_percentage: number;
  subcompany: Subcomany;
  created_at: string;
  updated_at: string;
}

export interface Subcomany {
  company_id: number;
  name: string;
}

export interface DriverAnalytics {
  total: number;
  by_type: {
    [key: string]: {
      count: number;
    };
  }[];
  by_status: {
    [key: string]: {
      count: number;
    };
  }[];
}

export interface DriverAnalyticsItem {
  title: string;
  value: string;
  icon: string;
}

export interface DriverFilter {
  search: string;
  driver_type: string;
  status: string;
  subcompany: number | undefined;
}
