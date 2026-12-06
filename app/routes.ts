import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('docs/getting-started', 'routes/getting-started.tsx'),
] satisfies RouteConfig;
