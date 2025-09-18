import Profile from "@/pages/Profile";

export default async function ProfileWithIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <Profile />;
}
