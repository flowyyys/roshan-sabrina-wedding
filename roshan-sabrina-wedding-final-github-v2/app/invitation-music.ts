/** Call directly in the opening tap, even if the player's effect has not mounted yet. */
export function openInvitationMusic() {
  const audio = document.querySelector<HTMLAudioElement>("audio[data-invitation-music]");
  if (audio) {
    audio.muted = false;
    audio.volume = 1;
    void audio.play().catch(() => {});
  }
  window.dispatchEvent(new Event("invitation:open"));
}
