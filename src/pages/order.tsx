import { CONFIG } from 'src/config-global';

import { OrderListView } from 'src/sections/order/view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <title>{`Orders - ${CONFIG.appName}`}</title>
      <meta name="description" content="Manage and review customer orders" />

      <OrderListView />
    </>
  );
}
