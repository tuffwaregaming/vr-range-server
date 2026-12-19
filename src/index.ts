import { defineServer, defineRoom } from "colyseus";
import { VRRangeRoom } from "./rooms/VRRangeRoom.js";

const server = defineServer({
  rooms: {
    vr_range: defineRoom(VRRangeRoom),
  },
});

const port = Number(process.env.PORT ?? 2567);
server.listen(port);
console.log(`VR Range Colyseus server listening on ${port}`);
