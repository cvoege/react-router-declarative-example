# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

# Notes

* It's easy to romanticize a simplified world of just using useEffects to do your loading for simplicity, but there are a bunch of annoying parts. For example this boilerplate can be somewhat minimized but can't fully avoided. I especially hate doing things like making stuff in the state nullable, like `post` here, and having to deal with the null check. This can be dealt with to some extent but it's annoying.

```tsx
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
```

* Doing the tanstack stuff first really spoiled me w/r/t type safety. You really feel it missing here. And reviewing the connectRPC changes really put it into focus just how nice that level of type safety would be to make large refactors much easier to review and validate. Things like useParams are just simple `Record<string, string | undefined>`, so you get no type safety there and are just force casting. You do avoid the loader type weirdness we currently have with data mode by fully bypassing loaders for simple useEffects. So overall the type safety of this solution isn't bad but it's far from safe.
* Breadcrumbs are done with a bit of a hack that forces those to be centralized and has some issues.
