import { inject } from "@angular/core";
import { CanActivateFn, Router, Routes } from "@angular/router";
import { ContentService } from "./content.service";
import { HomeComponent } from "./modules/home/home.component";
import { NotFoundComponent } from "./modules/not-found/not-found.component";
import { ProjectsComponent } from "./modules/projects/projects.component";
import { ProjectViewComponent } from "./modules/projects/project-view/project-view.component";

// Send unknown project ids to the not-found page instead of throwing.
const projectExists: CanActivateFn = route => {
	const id: string | null = route.paramMap.get("id");
	const exists: boolean = inject(ContentService)
		.getContent()
		.projects.items.some(project => project.id === id);
	return exists || inject(Router).createUrlTree(["/not-found"]);
};

export const routes: Routes = [
	{ path: "home", component: HomeComponent },
	{ path: "projects", component: ProjectsComponent },
	{ path: "projects/:id", component: ProjectViewComponent, canActivate: [projectExists] },
	{ path: "", redirectTo: "/home", pathMatch: "full" },
	{ path: "**", component: NotFoundComponent },
];
