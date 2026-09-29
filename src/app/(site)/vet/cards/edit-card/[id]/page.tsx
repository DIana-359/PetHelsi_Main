import EditCardForm from "@/components/VetCards/EditCardForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditCardPage({ params }: PageProps) {
  const { id } = await params;

  return <EditCardForm id={id} />;
}
