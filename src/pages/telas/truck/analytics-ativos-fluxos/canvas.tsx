import Layout from '@theme/Layout';
import MockupFlowCanvas from '@site/src/components/MockupFlowCanvas';

export default function Page() {
  return (
    <Layout title="Ativos · fluxos de aprofundamento · canvas" noFooter>
      <MockupFlowCanvas flow="/mockups/truck/analytics-ativos-fluxos/flow.json" status="Em revisão · 15/12/2026" />
    </Layout>
  );
}
