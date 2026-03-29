export type SchoolStatus = "active" | "inactive" | "trial";
export type Plan = "Enterprise" | "Growth" | "Starter";

export type School = {
  id: number;
  name: string;
  city: string;
  students: number;
  teachers: number;
  status: SchoolStatus;
  plan: Plan;
  revenue: number;
};

export type Activity = {
  id: number;
  title: string;
  when: string;
  kind: "billing" | "onboarding" | "support" | "security";
};

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const monthRevenue = [320000, 380000, 350000, 420000, 460000, 510000, 565000, 540000, 620000, 680000, 640000, 710000];
export const monthEnrollments = [400, 460, 510, 590, 640, 700, 760, 740, 820, 880, 840, 960];

export const schools: School[] = [
  { id: 1, name: "Northfield Academy", city: "Kathmandu", students: 860, teachers: 62, status: "active", plan: "Enterprise", revenue: 230000 },
  { id: 2, name: "Sunrise Public", city: "Pokhara", students: 540, teachers: 38, status: "active", plan: "Growth", revenue: 145000 },
  { id: 3, name: "Valley Scholars", city: "Lalitpur", students: 430, teachers: 31, status: "trial", plan: "Starter", revenue: 72000 },
  { id: 4, name: "Riverstone School", city: "Butwal", students: 390, teachers: 26, status: "inactive", plan: "Starter", revenue: 0 },
  { id: 5, name: "Peakview Institute", city: "Chitwan", students: 680, teachers: 48, status: "active", plan: "Growth", revenue: 182000 },
  { id: 6, name: "Future Minds", city: "Biratnagar", students: 760, teachers: 53, status: "active", plan: "Enterprise", revenue: 205000 },
];

export const activities: Activity[] = [
  { id: 1, title: "New enterprise contract signed", when: "8 min ago", kind: "billing" },
  { id: 2, title: "Northfield Academy completed onboarding", when: "22 min ago", kind: "onboarding" },
  { id: 3, title: "Payment retry succeeded for Sunrise Public", when: "1 hour ago", kind: "billing" },
  { id: 4, title: "2FA enabled by 34 admins", when: "2 hours ago", kind: "security" },
  { id: 5, title: "Support backlog down to 5 tickets", when: "Today", kind: "support" },
];

export const planMix: Record<Plan, number> = {
  Enterprise: 20,
  Growth: 17,
  Starter: 11,
};

export const formatInt = (value: number): string => value.toLocaleString("en-NP");
export const formatMoney = (value: number): string => `NPR ${value.toLocaleString("en-NP")}`;
