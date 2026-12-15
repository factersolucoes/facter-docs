import Layout from '@theme/Layout';
import MockupFlowCanvas from '@site/src/components/MockupFlowCanvas';

export default function Page() {
  return (
    <Layout title="Insight, exceção e acompanhamento · canvas" noFooter>
      <MockupFlowCanvas flow="/mockups/truck/analytics-hub-insights/flow.json" status="Em revisão · 15/12/2026" />
    </Layout>
  );
}
