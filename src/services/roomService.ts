/**
 * Future multiplayer / CTF room service stub.
 * Wire to Firestore `rooms` collection when implementing real-time competitions.
 */
import type { GameRoom } from '@/types';

export async function createRoom(_mode: GameRoom['mode']): Promise<GameRoom> {
  throw new Error('Multiplayer not yet implemented — coming in a future release.');
}

export async function joinRoom(_roomId: string): Promise<GameRoom> {
  throw new Error('Multiplayer not yet implemented — coming in a future release.');
}
