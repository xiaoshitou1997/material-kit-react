import { CONFIG } from 'src/config-global';

import { InvoiceListView } from 'src/sections/invoice/view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <title>{`Invoices - ${CONFIG.appName}`}</title>
      <meta name="description" content="Manage and review billing invoices" />

      <InvoiceListView />
    </>
  );
}
