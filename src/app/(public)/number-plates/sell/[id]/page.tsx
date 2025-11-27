import Sell from "@/components/pages/sell/Sell";

export default async function EditSellPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  return <Sell mode="edit" id={id} />;
}
