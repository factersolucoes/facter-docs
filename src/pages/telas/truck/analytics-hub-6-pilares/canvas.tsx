import Layout from '@theme/Layout';
import MockupFlowCanvas from '@site/src/components/MockupFlowCanvas';

export default function Page() {
  return (
    <Layout title="Analytics Hub · canvas" noFooter>
      <MockupFlowCanvas flow="/mockups/truck/analytics-hub-6-pilares/flow.json" status="Versão anterior · 15/12/2026" />
    </Layout>
  );
}
