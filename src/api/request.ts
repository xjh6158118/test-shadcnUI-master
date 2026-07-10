// 统一请求封装，当前走 mock；后端就绪后在此切换为真实 fetch

/** 请求配置 */
export interface RequestOptions extends RequestInit {
  params?: Record<string, string>
}

/**
 * 基础请求方法
 * 后端就绪后：改 BASE_URL，在此统一处理 token、错误码
 */
export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { params, ...fetchOptions } = options

  let requestUrl = url
  if (params) {
    const searchParams = new URLSearchParams(params)
    requestUrl = `${url}?${searchParams.toString()}`
  }

  const response = await fetch(requestUrl, {
    headers: {
      'Content-Type': 'application/json',
      ...fetchOptions.headers,
    },
    ...fetchOptions,
  })

  if (!response.ok) {
    throw new Error(`请求失败: ${response.status}`)
  }

  return response.json() as Promise<T>
}
