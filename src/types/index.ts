export interface NavLinkChild {
  readonly label: string;
  readonly href: string;
}

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
  readonly children?: readonly NavLinkChild[];
}

export interface ServiceItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly iconName: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly image: string;
  readonly href: string;
  readonly metric?: string;
}

export interface TestimonialItem {
  readonly id: string;
  readonly quote: string;
  readonly name: string;
  readonly role: string;
  readonly avatar?: string;
  readonly initials: string;
}

export interface BlogPostItem {
  readonly id: string;
  readonly title: string;
  readonly date: string;
  readonly image: string;
  readonly href: string;
  readonly readTime?: string;
}
