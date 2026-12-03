import { Suspense } from "react";
import Homepage from "../components/Homepage";
import HomepageFromUrl from "../components/HomepageFromUrl";
import SideRails from "../components/SideRails";
import SiteFooter from "../components/SiteFooter";
import SiteNav from "../components/SiteNav";
import { getFeaturedPost, getPosts } from "../sanity/fetch";

export const revalidate = 3600;

// No searchParams here: reading them would render this page on every request.
// ?category= is read in the browser by HomepageFromUrl instead.
export default async function Page() {
  const [posts, featuredPost] = await Promise.all([getPosts(), getFeaturedPost()]);

  return (
    <>
      <SideRails />
      <SiteNav />
      <Suspense fallback={<Homepage posts={posts} featuredPost={featuredPost} />}>
        <HomepageFromUrl posts={posts} featuredPost={featuredPost} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
