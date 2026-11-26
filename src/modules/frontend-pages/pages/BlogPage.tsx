/**
 * BlogPage — frontend menu entry for the article listing.
 * ----------------------------------------------------------------------------
 * Reference: 155, 156 (the supplied captures are the Blog_1 detail state).
 * [measured] Reuses the same 936px marketing article column until a listing capture
 *            is supplied; route ownership stays explicit for the sidebar menu.
 * Customise: replace this composition with the listing grid when a blog index capture is added.
 */
import BlogDetailPage from './BlogDetailPage';

const BlogPage = () => <BlogDetailPage />;

export default BlogPage;
