/**
 * 登录鉴权 Store
 *
 * 职责：
 * - mock 登录校验（admin / 123456）
 * - token 与过期时间写入 localStorage
 * - 「记住我」控制过期时长（7 天 / 8 小时）
 * - 启动与路由跳转时自动校验 session 是否过期
 */
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

/** localStorage：登录 token */
const TOKEN_STORAGE_KEY = 'admin_token'
/** localStorage：token 过期时间戳（毫秒） */
const TOKEN_EXPIRES_AT_STORAGE_KEY = 'admin_token_expires_at'
/** localStorage：已保存的登录账号（仅勾选记住我时写入） */
const USERNAME_STORAGE_KEY = 'admin_username'
/** localStorage：是否勾选「记住我」，用于登录页回显 */
const REMEMBER_ME_STORAGE_KEY = 'admin_remember_me'

/** 未勾选记住我：8 小时有效 */
const SESSION_TOKEN_DURATION_MS = 8 * 60 * 60 * 1000
/** 勾选记住我：7 天有效 */
const REMEMBER_TOKEN_DURATION_MS = 7 * 24 * 60 * 60 * 1000

// mock 登录账号，后端就绪后改为调登录接口
const MOCK_ACCOUNT = {
  username: 'admin',
  password: '123456',
}

/** 登录用户信息 */
export interface AuthUserInfo {
  username: string
}

/**
 * 读取 localStorage 中的 token 过期时间戳
 * @returns 毫秒时间戳；无值或非法值返回 null
 */
function readTokenExpiresAt(): number | null {
  const storedValue = localStorage.getItem(TOKEN_EXPIRES_AT_STORAGE_KEY)
  if (!storedValue)
    return null

  const expiresAt = Number(storedValue)
  return Number.isFinite(expiresAt) ? expiresAt : null
}

/**
 * 判断 token 是否已过期
 * @param expiresAt 过期时间戳，null 视为已过期
 */
function isTokenExpired(expiresAt: number | null): boolean {
  if (expiresAt === null)
    return true

  return Date.now() >= expiresAt
}

/**
 * 清除登录凭证
 * 注意：不清除 REMEMBER_ME 与 USERNAME，便于登录页回显
 */
function clearAuthCredentials() {
  localStorage.removeItem(TOKEN_STORAGE_KEY)
  localStorage.removeItem(TOKEN_EXPIRES_AT_STORAGE_KEY)
}

/**
 * 从 localStorage 恢复登录态（Store 初始化时调用）
 *
 * 流程：
 * 1. 读取 token 与过期时间
 * 2. 无 token 或已过期 → 清理凭证，返回空态
 * 3. 有效 → 恢复 token 与用户信息
 */
function loadPersistedAuth() {
  const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY) ?? ''
  const storedExpiresAt = readTokenExpiresAt()

  /* ---- 过期或无 token：清理后返回空态 ---- */
  if (!storedToken || isTokenExpired(storedExpiresAt)) {
    clearAuthCredentials()
    return { token: '', userInfo: null as AuthUserInfo | null }
  }

  /* ---- 有效 session：恢复用户信息 ---- */
  const storedUsername = localStorage.getItem(USERNAME_STORAGE_KEY)
  return {
    token: storedToken,
    userInfo: storedUsername ? { username: storedUsername } : null,
  }
}

/** 读取「记住我」勾选状态，供登录页初始化回显 */
export function readRememberMePreference(): boolean {
  return localStorage.getItem(REMEMBER_ME_STORAGE_KEY) === 'true'
}

/** 读取已保存的登录账号（仅记住我时写入） */
export function readSavedUsername(): string {
  return localStorage.getItem(USERNAME_STORAGE_KEY) ?? ''
}

export const useAuthStore = defineStore('auth', () => {
  /* ---- 初始化：从 localStorage 恢复，过期则自动清理 ---- */
  const persistedAuth = loadPersistedAuth()
  const token = ref(persistedAuth.token)
  const userInfo = ref<AuthUserInfo | null>(persistedAuth.userInfo)

  /** 是否已登录：token 存在且未过期 */
  const isLoggedIn = computed(() => {
    if (!token.value)
      return false

    return !isTokenExpired(readTokenExpiresAt())
  })

  /**
   * 登录
   * @param username 账号
   * @param password 密码
   * @param rememberMe 是否勾选「记住我」，决定 token 过期时长
   */
  async function login(username: string, password: string, rememberMe: boolean) {
    await new Promise(resolve => setTimeout(resolve, 300))

    /* ---- 账号密码校验 ---- */
    if (username !== MOCK_ACCOUNT.username || password !== MOCK_ACCOUNT.password) {
      throw new Error('账号或密码错误')
    }

    /* ---- 计算过期时间：记住我 7 天，否则 8 小时 ---- */
    const tokenDurationMs = rememberMe ? REMEMBER_TOKEN_DURATION_MS : SESSION_TOKEN_DURATION_MS
    const expiresAt = Date.now() + tokenDurationMs
    const mockToken = `mock_token_${Date.now()}`

    /* ---- 写入内存态 ---- */
    token.value = mockToken
    userInfo.value = { username }

    /* ---- 持久化到 localStorage ---- */
    localStorage.setItem(TOKEN_STORAGE_KEY, mockToken)
    localStorage.setItem(TOKEN_EXPIRES_AT_STORAGE_KEY, String(expiresAt))
    localStorage.setItem(REMEMBER_ME_STORAGE_KEY, String(rememberMe))

    // 记住我才保存账号，便于下次登录自动回填
    if (rememberMe) {
      localStorage.setItem(USERNAME_STORAGE_KEY, username)
    }
    else {
      localStorage.removeItem(USERNAME_STORAGE_KEY)
    }
  }

  /**
   * 退出登录
   * 清除 token 与过期时间；未勾选记住我时一并清除已保存账号
   */
  function logout() {
    token.value = ''
    userInfo.value = null
    clearAuthCredentials()

    if (!readRememberMePreference()) {
      localStorage.removeItem(USERNAME_STORAGE_KEY)
    }
  }

  /**
   * 校验 session 有效性（路由守卫每次跳转前调用）
   * token 已过期则强制登出，触发守卫跳转登录页
   */
  function ensureValidSession() {
    if (!token.value)
      return

    if (isTokenExpired(readTokenExpiresAt())) {
      logout()
    }
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    login,
    logout,
    ensureValidSession,
  }
})
