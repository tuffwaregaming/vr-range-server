import { Room, Client } from "colyseus";

type Pose = {
  x?: number; y?: number; z?: number; yaw?: number;
  head?: { x?: number; y?: number; z?: number };
  leftHand?: { x?: number; y?: number; z?: number };
  rightHand?: { x?: number; y?: number; z?: number };
};
type Player = { sessionId: string; pose: Pose };

export class VRRangeRoom extends Room {
  maxClients = 8;
  private players = new Map<string, Player>();

  onCreate() {
    this.onMessage("pose", (client: Client, pose: Pose) => {
      const safePose = pose && typeof pose === "object" ? pose : {};
      this.players.set(client.sessionId, { sessionId: client.sessionId, pose: safePose });
    });
    this.setSimulationInterval(() => {
      this.broadcast("players", Array.from(this.players.values()));
    }, 50);
  }

  onJoin(client: Client) {
    this.players.set(client.sessionId, { sessionId: client.sessionId, pose: {} });
  }

  onLeave(client: Client) {
    this.players.delete(client.sessionId);
  }
}
