
import { Server } from "colyseus";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { VRRangeRoom } from "./rooms/VRRangeRoom.js";

const gameServer = new Server({
  transport: new WebSocketTransport({}),
});

gameServer.define("vr_range", VRRangeRoom);

const port = Number(process.env.PORT ?? 2567);
gameServer.listen(port);
console.log(`VR Range Colyseus server listening on port ${port}`);
