<template>
  <section class="page settings-page">
    <header class="settings-header">
      <button class="back-button" @click="router.back()">‹</button>
      <div>
        <p class="eyebrow">Account</p>
        <h1>个人资料与个性化</h1>
      </div>
      <button class="round-button" @click="saveProfile">✓</button>
    </header>

    <section class="settings-card avatar-uploader">
      <label class="avatar-upload">
        <input type="file" accept="image/*" @change="handleAvatarUpload" />
        <span class="avatar large">
          <img v-if="form.avatarImage" :src="form.avatarImage" alt="头像预览" />
          <b v-else>{{ form.avatar || '美' }}</b>
        </span>
        <em>上传头像</em>
      </label>
      <div>
        <h2>{{ form.name || '武汉学院同学' }}</h2>
        <p>{{ form.signature || '爱探索武汉校园周边好店' }}</p>
        <button v-if="form.avatarImage" @click="clearAvatar">恢复文字头像</button>
      </div>
    </section>

    <section class="settings-card form-card">
      <label>
        <span>昵称</span>
        <input v-model.trim="form.name" maxlength="12" placeholder="请输入昵称" />
      </label>
      <label>
        <span>文字头像</span>
        <input v-model.trim="form.avatar" maxlength="2" placeholder="未上传图片时显示" />
      </label>
      <label class="wide">
        <span>个性签名</span>
        <input v-model.trim="form.signature" maxlength="24" placeholder="写一句你的生活偏好" />
      </label>
    </section>

    <section class="settings-card preference-card">
      <div class="settings-title">
        <div>
          <p class="eyebrow">Preference</p>
          <h2>首页推荐偏好</h2>
        </div>
        <span>已选 {{ form.preferences.length }}</span>
      </div>
      <div class="preference-grid">
        <button
          v-for="item in categories"
          :key="item.id"
          :class="{ active: form.preferences.includes(item.id) }"
          @click="togglePreference(item.id)"
        >
          <span :style="{ background: item.color }">{{ item.icon }}</span>
          <b>{{ item.name }}</b>
          <small>{{ item.slogan }}</small>
        </button>
      </div>
    </section>

    <section class="settings-card account-overview">
      <RouterLink to="/addresses">
        <span>默认地址</span>
        <b>{{ user.defaultAddress?.detail || '去添加地址' }}</b>
      </RouterLink>
      <RouterLink to="/orders">
        <span>订单服务</span>
        <b>待使用、评价、售后统一管理</b>
      </RouterLink>
      <div>
        <span>本月已省</span>
        <b>¥{{ user.profile.saved }}</b>
      </div>
    </section>

    <button class="submit-order profile-save" @click="saveProfile">保存个人中心设置</button>
  </section>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { categories } from '../data'
import { useUiStore } from '../stores/ui'
import { useUserStore } from '../stores/user'

const router = useRouter()
const user = useUserStore()
const ui = useUiStore()

const form = reactive({
  name: user.profile.name,
  avatar: user.profile.avatar,
  avatarImage: user.profile.avatarImage || '',
  signature: user.profile.signature,
  preferences: [...user.profile.preferences]
})

function handleAvatarUpload(event) {
  const file = event.target.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    ui.showToast('请选择图片文件')
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    form.avatarImage = reader.result
  }
  reader.readAsDataURL(file)
}

function clearAvatar() {
  form.avatarImage = ''
}

function togglePreference(id) {
  form.preferences = form.preferences.includes(id)
    ? form.preferences.filter((item) => item !== id)
    : [...form.preferences, id]
}

function saveProfile() {
  user.updateProfile({
    name: form.name || '武汉学院同学',
    avatar: (form.avatar || '美').slice(0, 2),
    avatarImage: form.avatarImage,
    signature: form.signature || '爱探索武汉校园周边好店',
    preferences: form.preferences.length ? form.preferences : ['takeaway', 'food']
  })
  ui.showToast('个人中心设置已保存')
  router.push('/profile')
}
</script>

