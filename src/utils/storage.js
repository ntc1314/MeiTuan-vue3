const prefix = 'mt_dp_'

export function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(prefix + key)
    return raw ? JSON.parse(raw) : fallback
  } catch (error) {
    console.warn(`读取 ${key} 失败`, error)
    return fallback
  }
}

export function saveStorage(key, value) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value))
  } catch (error) {
    console.warn(`保存 ${key} 失败`, error)
  }
}
