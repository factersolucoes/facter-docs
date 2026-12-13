import Layout from '@theme/Layout';
import MockupFlowCanvas from '@site/src/components/MockupFlowCanvas';

export default function Page() {
  return (
    <Layout title="Socorro mecânico · canvas" noFooter>
      <MockupFlowCanvas flow="/mockups/truck/socorro/flow.json" status="Em revisão · 13/12/2026" />
    </Layout>
  );
}
