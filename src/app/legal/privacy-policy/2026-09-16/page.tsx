import type { Metadata } from 'next';
import Layout from '@/components/Layout/Layout';
import Privacy from './privacy.mdx';

export const metadata: Metadata = {
  title: 'Privacy Policy — September 16, 2026 | Lit Protocol',
  robots: { index: false, follow: true },
  alternates: { canonical: '/legal/privacy-policy/2026-09-16' },
};

export default function ArchivedPolicyPage() {
  return (
    <Layout>
      <article className="legal prose">
        <p><strong>Archived version.</strong> <a href="/legal/privacy-policy">Read the current Privacy Policy.</a></p>
        <Privacy />
      </article>
    </Layout>
  );
}
