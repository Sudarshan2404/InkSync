import { api } from "./api";

export const getmessage = async (roomId: string) => {
  try {
    const messages = await api.get(`/chat/getchats/${roomId}`);

    return messages;
  } catch (error) {
    console.log(error);
  }
};
