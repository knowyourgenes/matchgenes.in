import type { Metadata } from "next";
import { notFound } from "next/navigation";

import BlogPostView from "../../../components/BlogPostView";
import SideRails from "../../../components/SideRails";
import SiteFooter from "../../../components/SiteFooter";
import SiteNav from "../../../components/SiteNav";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "../../../sanity/fetch";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ id: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostBySlug(id);
  if (!post) return { title: "Nugget not found · matchgenes.life" };
  return {
    title: `${post.title} · MatchGenes`,
    description: post.excerpt,
  };
}

export default async function NuggetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPostBySlug(id);
  if (!post) notFound();
  const related = await getRelatedPosts(post.category, post.slug);

  return (
    <>
      <SideRails />
      <SiteNav />
      <BlogPostView post={post} related={related} />
      <SiteFooter />
    </>
  );
}
