import { Component, OnInit, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { TitleService } from "../../title.service";

@Component({
	selector: "app-not-found",
	imports: [RouterLink],
	templateUrl: "./not-found.component.html",
	styleUrl: "./not-found.component.scss",
})
export class NotFoundComponent implements OnInit {
	private TitleService = inject(TitleService);

	ngOnInit(): void {
		this.TitleService.setPage({
			title: "Page not found | Daniel Rasmussen",
			description: "This page doesn't exist.",
			path: "/not-found",
			noindex: true,
		});
	}
}
