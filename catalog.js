const TEMPLATES = [
  {
    "id": "revenue-pulse",
    "name": "Revenue Pulse",
    "type": "Dashboards",
    "label": "Dashboard",
    "tag": "Finance",
    "color": "lime",
    "desc": "Track monthly revenue, operating margin, and performance against target.",
    "tab": "Atlas Revenue",
    "fields": [
      "Month",
      "Revenue",
      "Target",
      "Costs"
    ]
  },
  {
    "id": "project-board",
    "name": "Project Board",
    "type": "Workspaces",
    "label": "Workspace",
    "tag": "Projects",
    "color": "violet",
    "desc": "Follow work across three stages and filter the board by project owner.",
    "tab": "Atlas Projects",
    "fields": [
      "Task",
      "Stage",
      "Owner",
      "Team"
    ]
  },
  {
    "id": "inventory-monitor",
    "name": "Inventory Monitor",
    "type": "Dashboards",
    "label": "Dashboard",
    "tag": "Operations",
    "color": "mint",
    "desc": "See units on hand, stock value, and the items that need reordering.",
    "tab": "Atlas Inventory",
    "fields": [
      "SKU",
      "Item",
      "Units",
      "Reorder level",
      "Unit cost"
    ]
  },
  {
    "id": "request-desk",
    "name": "Request Desk",
    "type": "Forms",
    "label": "Form",
    "tag": "Intake",
    "color": "peach",
    "desc": "Collect team requests with a validated form that writes to a Google Sheet.",
    "tab": "Atlas Requests",
    "fields": [
      "Request ID",
      "Submitted",
      "Requester",
      "Category",
      "Summary"
    ]
  },
  {
    "id": "budget-runway",
    "name": "Budget Runway",
    "type": "Dashboards",
    "label": "Dashboard",
    "tag": "Planning",
    "color": "sand",
    "desc": "Compare spend with budget and explore each department’s remaining funds.",
    "tab": "Atlas Budgets",
    "fields": [
      "Department",
      "Budget",
      "Spend"
    ]
  },
  {
    "id": "team-directory",
    "name": "Team Directory",
    "type": "Workspaces",
    "label": "Workspace",
    "tag": "People",
    "color": "sky",
    "desc": "Browse people by name, role, or team in a searchable staff directory.",
    "tab": "Atlas People",
    "fields": [
      "Name",
      "Role",
      "Team",
      "Location"
    ]
  }
];
