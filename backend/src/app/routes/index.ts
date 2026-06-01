import { Router } from "express";
import { authRouter } from "../modules/auth/auth.routes";
// import { categoryRouter } from "../modules/category/category.routes";
import { uploadRouter } from "../modules/upload/upload.routes";
import { generalSettingsRouter } from "../modules/general-settings/general-settings.routes";
import { projectRouter } from "../modules/project/project.routes";
import { taskRouter } from "../modules/task/task.routes";
import { eventRouter } from "../modules/event/event.routes";
import { noteRouter } from "../modules/note/note.routes";
import { teamMemberRouter } from "../modules/team-member/team-member.routes";
import { projectCredentialRouter } from "../modules/project-credential/project-credential.routes";
import { roleRouter } from "../modules/role/role.routes";
import { collectionRouter } from "../modules/collection/collection.routes";
import { invoiceRouter } from "../modules/invoice/invoice.routes";
import { dashboardRouter } from "../modules/dashboard/dashboard.routes";

const router = Router();
const moduleRoutes = [
  {
    path: "/auth",
    route: authRouter,
  },
  // {
  //   path: "/categories",
  //   route: categoryRouter,
  // },
  {
    path: "/projects",
    route: projectRouter,
  },
  {
    path: "/tasks",
    route: taskRouter,
  },
  {
    path: "/events",
    route: eventRouter,
  },
  {
    path: "/notes",
    route: noteRouter,
  },
  {
    path: "/team-members",
    route: teamMemberRouter,
  },
  {
    path: "/project-credentials",
    route: projectCredentialRouter,
  },
  {
    path: "/roles",
    route: roleRouter,
  },
  {
    path: "/collections",
    route: collectionRouter,
  },
  {
    path: "/invoices",
    route: invoiceRouter,
  },
  {
    path: "/dashboard",
    route: dashboardRouter,
  },
  {
    path: "/general-settings",
    route: generalSettingsRouter,
  },
  {
    path: "/upload",
    route: uploadRouter,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
