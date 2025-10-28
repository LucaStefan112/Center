const routes = {
  home: "/",

  // Auth
  register: "/auth/register",
  login: "/auth/login",
  changePassword: "/auth/change-password",

  // App
  dashboard: "/",

  projects: "/projects",
  project: (id: string) => `/projects/${id}`,
  projectStep: (projectId: string, stepId: string) =>
    `/projects/${projectId}/steps/${stepId}`,

  users: "/users",
  user: (id: string) => `/users/${id}`,
  newUser: "/users/new",

  teams: "/teams",
  team: (id: string) => `/teams/${id}`,
  newTeam: "/teams/new",

  roles: "/roles",
  role: (id: string) => `/roles/${id}`,
  newRole: "/roles/new",

  reports: "/reports",

  labels: "/labels",

  // Settings
  profile: "/settings/profile",
  plans: "/settings/plans",
  notifications: "/settings/notifications",
  organizations: "/settings/organizations",
  organization: (organizationId: string) =>
    `/settings/organizations/${organizationId}`,

  // Processly:
  processly: {
    home: process.env.NEXT_PUBLIC_PROCESSLY_CLIENT,
    redirect: (token: string) =>
      `${process.env.NEXT_PUBLIC_PROCESSLY_CLIENT}/redirect/${token}`,
  },
};

export default routes;
