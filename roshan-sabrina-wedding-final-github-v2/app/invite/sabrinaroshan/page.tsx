import type { Metadata } from "next";
import { invitationMetadata } from "@/app/invitation-metadata";
import { ChristianInvitation } from "@/app/ChristianInvitation";
import { invitations } from "@/app/invitation-data";

export const metadata: Metadata = invitationMetadata("sabrinaroshan");

export default async function SabrinaRoshanInvitationPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const { view } = await searchParams;
  return <ChristianInvitation data={invitations.sabrinaroshan} initiallyOpened={view === "invitation"} />;
}
