import ExperienceForm from '../components/form';

export default async function ExperiencePage({ params }) {
  const { id } = await params;
  return <ExperienceForm id={id} />;
}
