import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { Outlet } from "react-router";
import { loadPost } from "../../api";
import { useParams } from "react-router";
import { useMatch } from "react-router";
import { matchPath } from "react-router";
import { useLocation } from "react-router";
import { generatePath } from "react-router";

type Crumb = { crumb: ReactNode };
type FullCrumb = Crumb & { pathPattern: string };

type CrumbConfig = {
  getCrumb: (
    params: Record<string, string | undefined>,
  ) => Promise<Crumb> | Crumb;
  parentPathPattern?: string;
};
type FullCrumbConfig = CrumbConfig & {
  pathPattern: string;
};
type BreadcrumbConfig = Record<string, CrumbConfig>;

const breadcrumbConfig: BreadcrumbConfig = {
  "/posts": { getCrumb: () => ({ crumb: "Posts" }) },
  "/posts/:postId": {
    getCrumb: async (params: Record<string, string | undefined>) => {
      const post = await loadPost(params.postId!);
      return { crumb: post.crumb };
    },
    parentPathPattern: "/posts",
  },
  "/posts/:postId/edit": {
    getCrumb: async (params: Record<string, string | undefined>) => {
      const post = await loadPost(params.postId!);
      return { crumb: `Edit ${post.crumb}` };
    },
    parentPathPattern: "/posts/:postId",
  },
};

function getAncestors(pathPattern: string): FullCrumbConfig[] {
  const handler = breadcrumbConfig[pathPattern];
  if (handler.parentPathPattern) {
    return [
      ...getAncestors(handler.parentPathPattern),
      { ...handler, pathPattern },
    ];
  }
  return [{ ...handler, pathPattern }];
}

function getMatches(pathname: string) {
  for (const [path] of Object.entries(breadcrumbConfig)) {
    if (matchPath(path, pathname)) {
      return getAncestors(path);
    }
  }
  return [];
}

export function AuthLayout() {
  const location = useLocation();
  const [crumbs, setCrumbs] = useState<FullCrumb[]>([]);
  const params = useParams();

  useEffect(() => {
    async function doIt() {
      // Extremely ineffient, re-calls all loaders on every route change, no caching,
      // Has no race condition handling
      // Just an example
      const crumbConfigs = getMatches(location.pathname);
      const promises = crumbConfigs.map(async (crumbConfig) => {
        const result = await crumbConfig.getCrumb(params);
        return { pathPattern: crumbConfig.pathPattern, ...result };
      });
      const newCrumbs = await Promise.all(promises);
      setCrumbs(newCrumbs);
    }
    doIt();
  }, [location.pathname, params]);
  return (
    <div>
      <h1>Authed Route</h1>

      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <div>Breadcrumbs:</div>
        {crumbs.map((crumb, i) => {
          const content = crumb.crumb;
          let path;
          try {
            path = generatePath(crumb.pathPattern, params);
          } catch (e) {
            return null;
          }
          return (
            <Fragment key={crumb.pathPattern}>
              <Link to={path}>{content}</Link>
              {i !== crumbs.length - 1 && <div>/</div>}
            </Fragment>
          );
        })}
      </div>
      <Link to="/">Logout</Link>
      <hr />
      <Outlet />
    </div>
  );
}
