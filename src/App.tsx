import { Routes } from "react-router";
import { Route } from "react-router";
import Home from "./routes/Home";
import { AuthLayout } from "./routes/auth/layout";
import { PostsList } from "./routes/auth/posts/PostsList";
import { Post } from "./routes/auth/posts/Post";
import { EditPost } from "./routes/auth/posts/EditPost";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<AuthLayout />}>
          <Route path="posts" element={<PostsList />}>
            <Route path=":postId" element={<Post />} />
          </Route>
          <Route path="posts/:postId/edit" element={<EditPost />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
