import CryptoJS from 'crypto-js'

const SECRET_KEY = 'ukiot-secret-key-2024'

/**
 * 加密数据
 */
function encrypt(data: string): string {
  return CryptoJS.AES.encrypt(data, SECRET_KEY).toString()
}

/**
 * 解密数据
 */
function decrypt(ciphertext: string): string {
  const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY)
  return bytes.toString(CryptoJS.enc.Utf8)
}

/**
 * 存储类
 */
class Storage {
  private storage: globalThis.Storage

  constructor(type: 'local' | 'session' = 'local') {
    this.storage = type === 'local' ? localStorage : sessionStorage
  }

  /**
   * 设置存储
   */
  set(key: string, value: any, shouldEncrypt: boolean = false): void {
    const stringValue = JSON.stringify(value)
    const finalValue = shouldEncrypt ? encrypt(stringValue) : stringValue
    this.storage.setItem(key, finalValue)
  }

  /**
   * 获取存储
   */
  get<T = any>(key: string, encrypted: boolean = false): T | null {
    const value = this.storage.getItem(key)
    if (!value) return null

    try {
      const stringValue = encrypted ? decrypt(value) : value
      return JSON.parse(stringValue) as T
    } catch {
      return value as T
    }
  }

  /**
   * 移除存储
   */
  remove(key: string): void {
    this.storage.removeItem(key)
  }

  /**
   * 清空存储
   */
  clear(): void {
    this.storage.clear()
  }

  /**
   * 获取所有键
   */
  keys(): string[] {
    return Object.keys(this.storage)
  }
}

export const localCache = new Storage('local')
export const sessionCache = new Storage('session')

export default Storage

