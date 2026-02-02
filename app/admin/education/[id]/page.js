import EducationForm from '../components/form';

export default async function EducationPage({ params }) {
  const { id } = await params;
  return <EducationForm id={id} />;
}
