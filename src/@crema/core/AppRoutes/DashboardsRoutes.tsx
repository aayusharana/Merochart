import React from "react";
import { RoutePermittedRole } from "@crema/constants/AppEnums";

const CRM = React.lazy(() => import("../../../modules/dashboards/CRM"));
const Button = React.lazy(() => import("../../../modules/dashboards/Button"));
const Table = React.lazy(() => import("../../../modules/dashboards/Table"));

export const dashboardConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/crm",
    element: <CRM />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/button",
    element: <Button />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/table",
    element: <Table />,
  },
];
