import instance from "../lib/axios";
export const authService = {
  signUp: async (username: string, email: string, password: string) => {
    const response = await instance.post("/users/register", {
      username,
      email,
      password,
    });
    return response.data;
  },
  login: async (email: string, password: string) => {
    const response = await instance.post("/users/login", {
      email,
      password,
    });
    return response.data;
  },

  profile: async () => {
    const response = await instance.get("/users/me", {
      withCredentials: true,
    });
    return response.data.data;
  },
  logout: async () => {
    const response = await instance.post(
      "/users/logout",
      {},
      {
        withCredentials: true,
      }
    );
    return response.data;
  },                        
};
