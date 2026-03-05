import { Ilogin } from "@/interface/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axiosClient from "./axiosClient";

const loginServices = async ({ email, password }: Ilogin) => {
  // Add your service functions here
  console.log("login service", { email, password });
  const res = await axiosClient.post("/auth/login", {
    email,
    password,
  });
  return res;
};

export { loginServices };
