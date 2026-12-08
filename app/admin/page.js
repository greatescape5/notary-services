import AdminLeads from '@/components/AdminLeads';

export const metadata = {
  title: 'Lead dashboard',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="sec sec-sand" style={{ minHeight: '70vh' }}>
      <div className="frame" style={{ maxWidth: 860 }}>
        <AdminLeads />
      </div>
    </section>
  );
}
