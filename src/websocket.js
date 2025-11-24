import { io } from "socket.io-client";

const socket = io("https://your-backend-api.com");

export const subscribeUnlock = (callback) => {
  socket.on("unlock", (data) => callback(data));
};

export default socket;
