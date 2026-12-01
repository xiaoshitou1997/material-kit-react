import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export type NavItem = {
  subheader?: string;
  items: {
    title: string;
    path: string;
    icon: React.ReactNode;
    info?: React.ReactNode;
    caption?: string;
  }[];
};

export const navData: NavItem[] = [
  {
    subheader: 'Overview',
    items: [
      {
        title: 'App',
        path: '/',
        icon: <Iconify icon="solar:widget-5-bold-duotone" width={24} />,
      },
      {
        title: 'Ecommerce',
        path: '/dashboard/ecommerce',
        icon: <Iconify icon="solar:cart-large-4-bold-duotone" width={24} />,
      },
      {
        title: 'Analytics',
        path: '/dashboard/analytics',
        icon: <Iconify icon="solar:chart-2-bold-duotone" width={24} />,
      },
    ],
  },
  {
    subheader: 'Management',
    items: [
      {
        title: 'User',
        path: '/user',
        icon: <Iconify icon="solar:users-group-rounded-bold-duotone" width={24} />,
      },
      {
        title: 'Product',
        path: '/products',
        icon: <Iconify icon="solar:bag-smile-bold-duotone" width={24} />,
        info: (
          <Label color="error" variant="inverted">
            +3
          </Label>
        ),
      },
      {
        title: 'Order',
        path: '/dashboard/order',
        icon: <Iconify icon="solar:bill-list-bold-duotone" width={24} />,
      },
      {
        title: 'Invoice',
        path: '/dashboard/invoice',
        icon: <Iconify icon="solar:file-text-bold-duotone" width={24} />,
      },
      {
        title: 'Blog',
        path: '/blog',
        icon: <Iconify icon="solar:document-text-bold-duotone" width={24} />,
      },
    ],
  },
  {
    subheader: 'Misc',
    items: [
      {
        title: 'Sign in',
        path: '/sign-in',
        icon: <Iconify icon="solar:lock-keyhole-minimalistic-bold-duotone" width={24} />,
      },
      {
        title: 'Not found',
        path: '/404',
        icon: <Iconify icon="solar:danger-triangle-bold-duotone" width={24} />,
      },
    ],
  },
];
