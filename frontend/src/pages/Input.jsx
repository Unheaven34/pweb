import MainLayout from '../layout/MainLayout';
import FormInput from '../components/FormInput';

export default function Input() {
  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-200px)] md:min-h-[calc(100vh-240px)] bg-gradient-to-br from-slate-50 to-white py-8 md:py-12 flex items-center justify-center">
        <FormInput />
      </div>
    </MainLayout>
  );
}