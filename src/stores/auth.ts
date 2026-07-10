import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

const TOKEN_STORAGE_KEY = 'admin_token'
const USERNAME_STORAGE_KEY = 'admin_username'

// mock 登录账号，后端就绪后改为调登录接口
const MOCK_ACCOUNT = {
  username: 'admin',
  password: '123456',
}

/** 登录用户信息 */
export interface AuthUserInfo {
  username: string
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_STORAGE_KEY) ?? '')
  const userInfo = ref<AuthUserInfo | null>(
    localStorage.getItem(USERNAME_STORAGE_KEY)
      ? { username: localStorage.getItem(USERNAME_STORAGE_KEY)! }
      : null,
  )

  const isLoggedIn = computed(() => Boolean(token.value))

  /** mock 登录：admin / 123456 */
  async function login(username: string, password: string) {
    await new Promise(resolve => setTimeout(resolve, 300))

    if (username !== MOCK_ACCOUNT.username || password !== MOCK_ACCOUNT.password) {
      throw new Error('账号或密码错误')
    }

    const mockToken = `mock_token_${Date.now()}`
    token.value = mockToken
    userInfo.value = { username }
    localStorage.setItem(TOKEN_STORAGE_KEY, mockToken)
    localStorage.setItem(USERNAME_STORAGE_KEY, username)
  }

  /** 退出登录，清除本地凭证 */
  function logout() {
    token.value = ''
    userInfo.value = null
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    localStorage.removeItem(USERNAME_STORAGE_KEY)
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    login,
    logout,
  }
})
