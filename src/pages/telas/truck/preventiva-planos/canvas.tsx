import Layout from '@theme/Layout';
import MockupFlowCanvas from '@site/src/components/MockupFlowCanvas';

export default function Page() {
  return (
    <Layout title="Planos de preventiva · canvas" noFooter>
      <MockupFlowCanvas flow="/mockups/truck/preventiva-planos/flow.json" status="Em revisão · 29/11/2026" />
    </Layout>
  );
}
