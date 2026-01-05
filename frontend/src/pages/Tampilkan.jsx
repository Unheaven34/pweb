import MainLayout from '../layout/MainLayout';
import Table from '../components/Table';

export default function Tampilkan() {
  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-200px)] md:min-h-[calc(100vh-240px)] bg-gradient-to-br from-slate-50 to-white py-8 md:py-12">
        <Table />
      </div>
    </MainLayout>
  );
}