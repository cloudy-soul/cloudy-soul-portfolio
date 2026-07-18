// Mock data modeled 1:1 on the real entity schema in Rime's hrm-backend repo
// (Employee, Department, Team, Project, Task, LeaveRequest, Admin, JWT/RBAC in the real app,
// simulated here since there's no live server to hit)

window.HRM_DATA = {
  departments: [
    { id: 1, name: "Engineering", description: "Product & platform engineering" },
    { id: 2, name: "People Ops", description: "Hiring, culture, admin" }
  ],
  teams: [
    { id: 1, name: "Platform Team", departmentId: 1 },
    { id: 2, name: "Design Team", departmentId: 1 }
  ],
  employees: [
    { id: 1, name: "Rime Tazout", position: "Software Engineer Intern", department: "Engineering", team: "Platform Team", hireDate: "2025-07-01", role: "EMPLOYEE" },
    { id: 2, name: "Yasmine El Amrani", position: "Senior Engineer", department: "Engineering", team: "Platform Team", hireDate: "2022-03-14", role: "EMPLOYEE" },
    { id: 3, name: "Omar Belkacem", position: "HR Manager", department: "People Ops", team: "none", hireDate: "2021-01-10", role: "ADMIN" }
  ],
  projects: [
    { id: 1, name: "Client Portal Revamp", status: "IN_PROGRESS", team: "Platform Team", startDate: "2025-06-01", endDate: "2025-12-01" },
    { id: 2, name: "Internal Analytics Dashboard", status: "PLANNED", team: "Design Team", startDate: "2026-01-15", endDate: "2026-04-01" }
  ],
  tasks: [
    { id: 1, title: "Build role-based dashboard", status: "DONE", project: "Client Portal Revamp", assignedTo: "Rime Tazout", dueDate: "2025-08-15" },
    { id: 2, title: "3D chart component for admin view", status: "IN_PROGRESS", project: "Client Portal Revamp", assignedTo: "Rime Tazout", dueDate: "2025-09-01" },
    { id: 3, title: "Wireframe analytics dashboard", status: "TODO", project: "Internal Analytics Dashboard", assignedTo: "Yasmine El Amrani", dueDate: "2026-02-01" }
  ],
  leaveRequests: [
    { id: 1, employee: "Rime Tazout", leaveType: "ANNUAL", startDate: "2025-12-20", endDate: "2025-12-27", status: "PENDING", reason: "Winter break" },
    { id: 2, employee: "Yasmine El Amrani", leaveType: "SICK", startDate: "2025-11-03", endDate: "2025-11-04", status: "APPROVED", reason: "Flu" }
  ]
};
