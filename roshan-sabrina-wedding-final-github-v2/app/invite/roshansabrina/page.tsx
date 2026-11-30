import type { Metadata } from "next";
import { invitationMetadata } from "@/app/invitation-metadata";
import { HinduInvitation } from "@/app/HinduInvitation";
import { invitations } from "@/app/invitation-data";

export const metadata: Metadata = invitationMetadata("roshansabrina");

export default async function RoshanSabrinaInvitationPage({ searchParams }: {
  searchParams: Promise<{ view?: string }>;
}) {
  const { view } = await searchParams;
  return <HinduInvitation data={invitations.roshansabrina} initiallyOpened={view === "invitation"} />;
}
