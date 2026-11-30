import { Component, inject, OnInit } from "@angular/core";
import { ProjectItem, ProjectsContent } from "../../../models/content.interfaces";
import { ContentService } from "../../../content.service";
import { ActivatedRoute } from "@angular/router";

import { ProjectInfoComponent } from "../project-info/project-info.component";
import { AccordionComponent } from "./acordian/accordion.component";
import { TitleService } from "../../../title.service";
import { ImageViewerComponent } from "./image-viewer/image-viewer.component";

@Component({
	selector: "app-project-view",
	imports: [ProjectInfoComponent, AccordionComponent, ImageViewerComponent],
	templateUrl: "./project-view.component.html",
	styleUrl: "./project-view.component.scss",
})
export class ProjectViewComponent implements OnInit {
	private ContentService = inject(ContentService);
	private TitleService = inject(TitleService);

	project!: ProjectItem;
	route: ActivatedRoute = inject(ActivatedRoute);
	id: string;
	images: string[] = [];

	constructor() {
		const id: string | null = this.route.snapshot.paramMap.get("id");
		if (!id) {
			// Handle error
			throw new Error("No project ID provided");
		}
		this.id = id;

		const projects: ProjectsContent = this.ContentService.getContent().projects;
		const project: ProjectItem | undefined = projects.items.find(project => project.id === id);

		if (!project) {
			// Handle error
			throw new Error("Project not found");
		}

		this.project = project;
		this.images = project.images;
	}

	ngOnInit(): void {
		this.TitleService.setPage({
			title: `${this.project.title} | Projects | Daniel Rasmussen`,
			description: this.summary(this.project.descriptions[0]?.content[0] ?? ""),
			path: `/projects/${this.project.id}`,
			image: this.project.images[0],
		});
	}

	private summary(text: string, max: number = 155): string {
		if (text.length <= max) return text;
		return text.slice(0, text.lastIndexOf(" ", max)).replace(/[,;:.\s]+$/, "") + "\u2026";
	}
}
