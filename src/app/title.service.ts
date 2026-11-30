import { DOCUMENT } from "@angular/common";
import { Injectable, inject } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";

export interface PageSeo {
	title: string;
	description: string;
	path: string;
	image?: string;
	noindex?: boolean;
}

@Injectable({
	providedIn: "root",
})
export class TitleService {
	private titleService = inject(Title);
	private meta = inject(Meta);
	private document = inject(DOCUMENT);

	readonly siteName = "Daniel Rasmussen";
	readonly siteUrl = "https://danielgrasmussen.com";
	readonly defaultImage = "/assets/images/og-image.jpg";

	setTitle(pageTitle: string): void {
		this.titleService.setTitle(`${pageTitle} | ${this.siteName}`);
	}

	/** Sets the title, description, canonical URL, robots and social tags for the current route. */
	setPage(seo: PageSeo): void {
		const url: string = this.siteUrl + seo.path;
		const image: string = this.absolute(seo.image ?? this.defaultImage);

		this.titleService.setTitle(seo.title);
		this.meta.updateTag({ name: "description", content: seo.description });
		this.meta.updateTag({
			name: "robots",
			content: seo.noindex ? "noindex, follow" : "index, follow",
		});

		this.meta.updateTag({ property: "og:title", content: seo.title });
		this.meta.updateTag({ property: "og:description", content: seo.description });
		this.meta.updateTag({ property: "og:image", content: image });
		this.meta.updateTag({ name: "twitter:title", content: seo.title });
		this.meta.updateTag({ name: "twitter:description", content: seo.description });
		this.meta.updateTag({ name: "twitter:image", content: image });

		if (seo.noindex) {
			this.meta.removeTag("property='og:url'");
			this.setCanonical(null);
		} else {
			this.meta.updateTag({ property: "og:url", content: url });
			this.setCanonical(url);
		}
	}

	private absolute(path: string): string {
		return path.startsWith("http")
			? path
			: this.siteUrl + encodeURI(path.startsWith("/") ? path : "/" + path);
	}

	private setCanonical(url: string | null): void {
		let link: HTMLLinkElement | null = this.document.querySelector("link[rel='canonical']");
		if (!url) {
			link?.remove();
			return;
		}
		if (!link) {
			link = this.document.createElement("link");
			link.setAttribute("rel", "canonical");
			this.document.head.appendChild(link);
		}
		link.setAttribute("href", url);
	}
}
