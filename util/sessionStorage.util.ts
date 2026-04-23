import { User } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SESSION_KEY = "@auth_session";

export const saveSession = async (user: User) => {
  try {
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch (error) {
    console.log(error);
  }
};

export const removeSession = async () => {
  try {
    await AsyncStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.log(error);
  }
};

export const getSession = async (): Promise<User | null> => {
  try {
    const session = await AsyncStorage.getItem(SESSION_KEY);

    if (!session) {
      return null;
    }

    return JSON.parse(session) as User;
  } catch (error) {
    console.log(error);
    return null;
  }
};
