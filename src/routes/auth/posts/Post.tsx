import { loadPost } from "../../../api";
import { Link } from "react-router";
import { useParams } from "react-router";
import { useEffect, useState } from "react";

const loaderFn = ({ postId }: { postId: string }) => loadPost(postId);

export function Post() {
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
      <h3>{post.name}</h3>
      <p>{post.description}</p>
      <div>
        <Link to={`/posts/${post.id}/edit`}>Edit</Link>
      </div>
    </div>
  );
}
