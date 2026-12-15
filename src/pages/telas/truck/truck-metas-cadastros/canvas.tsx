import Layout from '@theme/Layout';
import MockupFlowCanvas from '@site/src/components/MockupFlowCanvas';

export default function Page() {
  return (
    <Layout title="Metas nos cadastros do Truck · canvas" noFooter>
      <MockupFlowCanvas flow="/mockups/truck/truck-metas-cadastros/flow.json" status="Em revisão · 15/12/2026" />
    </Layout>
  );
}
