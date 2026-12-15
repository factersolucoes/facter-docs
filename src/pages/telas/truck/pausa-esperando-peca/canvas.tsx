import Layout from '@theme/Layout';
import MockupFlowCanvas from '@site/src/components/MockupFlowCanvas';

export default function Page() {
  return (
    <Layout title="Pausa esperando peça · canvas" noFooter>
      <MockupFlowCanvas flow="/mockups/truck/pausa-esperando-peca/flow.json" status="Em revisão · 15/12/2026" />
    </Layout>
  );
}
