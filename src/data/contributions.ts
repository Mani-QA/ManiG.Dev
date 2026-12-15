export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
  repos: string[];
}

export interface ContributionsResponse {
  username: string;
  totalContributions: number;
  updatedAt: string;
  weeks: ContributionDay[][];
}

export interface LatestBlogPost {
  id: string;
  title: string;
  url: string;
  thumbnailUrl: string;
  blogName: string;
  blogDomain: string;
  publishedAt: string;
}

export interface LatestBlogsResponse {
  posts: LatestBlogPost[];
  updatedAt: string;
}
