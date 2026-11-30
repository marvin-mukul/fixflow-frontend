import { redirect, type RouteObject } from 'react-router'
import { PATHS } from '@/constants/paths'
import { resolveAppLink } from '@/utils/appLinks'

export const publicRoutes: RouteObject[] = [
  {
    // Email "Open" links use backend paths; send them to the matching app page.
    path: PATHS.EMAIL_REQUEST_LINK,
    loader: ({ request }) => redirect(resolveAppLink(new URL(request.url).pathname) ?? PATHS.CUSTOMER_REQUESTS),
  },
  {
    path: PATHS.HOME,
    lazy: () => import('@/pages/LandingPage').then((m) => ({ Component: m.default })),
  },
  {
    // Invite links (`APP_URL/invitations/:token`) work for guests and signed-in users.
    lazy: () => import('@/layouts/AuthLayout').then((m) => ({ Component: m.default })),
    children: [
      {
        path: PATHS.ACCEPT_INVITATION,
        lazy: () =>
          import('@/pages/AcceptInvitationPage').then((m) => ({ Component: m.default })),
      },
    ],
  },
  {
    path: PATHS.FORBIDDEN,
    lazy: () => import('@/pages/ForbiddenPage').then((m) => ({ Component: m.default })),
  },
  {
    path: PATHS.SERVER_ERROR,
    lazy: () => import('@/pages/ServerErrorPage').then((m) => ({ Component: m.default })),
  },
]
