import { CONFIG } from 'src/config-global';

import { OverviewEcommerceView } from 'src/sections/overview/view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <title>{`Dashboard | Ecommerce - ${CONFIG.appName}`}</title>
      <meta name="description" content="Ecommerce dashboard overview" />

      <OverviewEcommerceView />
    </>
  );
}
