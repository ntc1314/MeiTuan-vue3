import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { loadStorage, saveStorage } from '../utils/storage'

const defaultAddresses = [
  { id: 1, name: '张同学', phone: '13800008888', detail: '武汉学院南苑 6 栋宿舍楼下', tag: '学校', isDefault: true },
  { id: 2, name: '李同学', phone: '13900006666', detail: '武汉市江夏区文化大道地铁站 B 口', tag: '地铁', isDefault: false }
]

const defaultProfile = {
  name: '武汉学院同学',
  level: '美团点评黄金会员',
  saved: 86.5,
  avatar: '武',
  signature: '爱探索武汉校园周边好店',
  preferences: ['takeaway', 'food', 'movie']
}

export const useUserStore = defineStore('user', () => {
  const storedProfile = loadStorage('profile', defaultProfile)
  const profile = ref({
    ...defaultProfile,
    ...storedProfile,
    preferences: storedProfile.preferences || defaultProfile.preferences
  })
  const addresses = ref(loadStorage('addresses', defaultAddresses))
  const favorites = ref(loadStorage('favorites', [101, 103, 105]))
  const reviews = ref(loadStorage('reviews', [
    { productId: 101, user: '软件2306同学', rating: 5, content: '分量足，离学校近，套餐核销很方便。' },
    { productId: 103, user: '爱喝拿铁', rating: 5, content: '下午上课前点，配送速度稳定。' }
  ]))

  const defaultAddress = computed(() => addresses.value.find((item) => item.isDefault) || addresses.value[0])

  function toggleFavorite(id) {
    favorites.value = favorites.value.includes(id)
      ? favorites.value.filter((item) => item !== id)
      : [...favorites.value, id]
  }

  function isFavorite(id) {
    return favorites.value.includes(id)
  }

  function updateProfile(payload) {
    profile.value = {
      ...profile.value,
      ...payload,
      preferences: payload.preferences || profile.value.preferences
    }
  }

  function togglePreference(id) {
    profile.value.preferences = profile.value.preferences.includes(id)
      ? profile.value.preferences.filter((item) => item !== id)
      : [...profile.value.preferences, id]
  }

  function setDefaultAddress(id) {
    addresses.value.forEach((item) => {
      item.isDefault = item.id === id
    })
  }

  function addAddress(payload) {
    const shouldDefault = payload.isDefault || addresses.value.length === 0
    if (shouldDefault) {
      addresses.value.forEach((item) => {
        item.isDefault = false
      })
    }

    addresses.value.push({
      id: Date.now(),
      name: payload.name,
      phone: payload.phone,
      detail: payload.detail,
      tag: payload.tag,
      isDefault: shouldDefault
    })
  }

  function updateAddress(id, payload) {
    const address = addresses.value.find((item) => item.id === id)
    if (!address) return

    if (payload.isDefault) {
      addresses.value.forEach((item) => {
        item.isDefault = false
      })
    }

    Object.assign(address, payload)

    if (!addresses.value.some((item) => item.isDefault)) {
      address.isDefault = true
    }
  }

  function removeAddress(id) {
    if (addresses.value.length <= 1) return false

    const removingDefault = addresses.value.find((item) => item.id === id)?.isDefault
    addresses.value = addresses.value.filter((item) => item.id !== id)

    if (removingDefault && addresses.value[0]) {
      addresses.value[0].isDefault = true
    }

    return true
  }

  function addReview(productId, rating, content) {
    reviews.value.unshift({ productId, user: profile.value.name, rating, content })
  }

  function reviewsByProduct(productId) {
    return reviews.value.filter((item) => item.productId === productId)
  }

  watch(profile, (value) => saveStorage('profile', value), { deep: true })
  watch(addresses, (value) => saveStorage('addresses', value), { deep: true })
  watch(favorites, (value) => saveStorage('favorites', value), { deep: true })
  watch(reviews, (value) => saveStorage('reviews', value), { deep: true })

  return {
    profile,
    addresses,
    favorites,
    reviews,
    defaultAddress,
    toggleFavorite,
    isFavorite,
    updateProfile,
    togglePreference,
    setDefaultAddress,
    addAddress,
    updateAddress,
    removeAddress,
    addReview,
    reviewsByProduct
  }
})