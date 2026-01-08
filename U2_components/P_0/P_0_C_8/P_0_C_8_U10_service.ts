// 模拟 AuthService 服务

export const AuthService = {

  login: async () => {

    return new Promise((resolve) => {

      setTimeout(() => {

        resolve({ token: 'mock-token' });

      }, 1000);

    });

  }

};



export const P_0_C_8_U10_service = {

  AuthService

};