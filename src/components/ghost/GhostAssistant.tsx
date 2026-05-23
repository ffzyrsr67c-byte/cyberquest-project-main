import { useGhost } from '@/context/GhostContext';
import { GhostOrb } from './GhostOrb';
import { GhostChatWindow } from './GhostChatWindow';

/** Global Ghost mentor — orb trigger + chat window */
export function GhostAssistant() {
  const { isOpen, toggle, sessionContext } = useGhost();

  return (
    <>
      <GhostOrb
        onClick={toggle}
        isOpen={isOpen}
        hasNotification={Boolean(sessionContext.mistake)}
      />
      <GhostChatWindow />
    </>
  );
}
