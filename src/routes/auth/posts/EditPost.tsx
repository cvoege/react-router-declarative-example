import { Link, useParams } from "react-router";
import { useState, useEffect } from "react";
import { loadPost } from "../../../api";

const loaderFn = ({ postId }: { postId: string }) => loadPost(postId);

export function EditPost() {
  const params = useParams();
  const [state, setState] = useState<{
    post: Awaited<ReturnType<typeof loadPost>>["post"] | null;
    loaded: boolean;
  }>({
    post: null,
    loaded: false,
  });

  useEffect(() => {
    async function doIt() {
      const data = await loaderFn({ postId: params.postId! });
      setState({ post: data.post, loaded: true });
    }
    doIt();
  }, [params.postId]);

  const { post, loaded } = state;

  if (!loaded || !post) {
    return "Loading...";
  }

  return (
    <div>
      <h3>This is the edit page for {post.id}</h3>
      <div>
        <Link to={`/posts/${post.id}`}>Back to post</Link>
      </div>
    </div>
  );
}
