import { redirect } from "next/navigation";

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string }>;
}) {
  const params = await searchParams;
  redirect(params.session ? `/design?session=${params.session}` : "/design");
}
