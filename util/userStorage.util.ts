import { User } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const USERS_KEY = "@auth_users";

export const saveUsers = async (
  users: Record<string, { user: User; password: string }>
) => {
  try {
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.log(error);
  }
};

export const getUsers = async (): Promise<
  Record<string, { user: User; password: string }>
> => {
  try {
    const userData = await AsyncStorage.getItem(USERS_KEY);

    if (!userData) {
      return {};
    }

    return JSON.parse(userData) as Record<
      string,
      { user: User; password: string }
    >;
  } catch (error) {
    console.log(error);
    return {};
  }
};
