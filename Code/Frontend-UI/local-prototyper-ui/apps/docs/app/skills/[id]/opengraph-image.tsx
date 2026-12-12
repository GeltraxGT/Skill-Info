export const runtime = "nodejs";

import { createOgImage, ogImageExports } from "@/lib/og-image";
import { skills, getSkillById } from "../data";

export function generateStaticParams() {
  return skills.map((skill) => ({ id: skill.id }));
}

export const { alt, size, contentType } = ogImageExports("Skill");

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill = getSkillById(id);

  return createOgImage({
    title: skill?.name ?? "Skill",
    subtitle: skill?.tagline,
    section: "Skills",
  });
}
