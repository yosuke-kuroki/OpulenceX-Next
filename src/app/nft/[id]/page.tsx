import NFTDetail from "@/pages/NFTDetail";

export default async function NFTDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  return <NFTDetail />;
}
