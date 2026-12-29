export function formatCurrency(value) {
  return `¥${Number(value || 0).toFixed(2)}`
}

export function createOrderId() {
  const date = new Date()
  const parts = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
    String(date.getHours()).padStart(2, '0'),
    String(date.getMinutes()).padStart(2, '0'),
    String(date.getSeconds()).padStart(2, '0')
  ]
  return `MT${parts.join('')}${Math.floor(Math.random() * 90 + 10)}`
}
