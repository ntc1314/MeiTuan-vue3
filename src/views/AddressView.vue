<template>
  <section class="page address-page">
    <PageHeader title="地址管理" eyebrow="Address" back />

    <section class="address-toolbar">
      <div>
        <b>{{ user.addresses.length }}</b>
        <span>个地址</span>
      </div>
      <button class="primary-button" @click="startCreate">新增地址</button>
    </section>

    <article v-for="address in user.addresses" :key="address.id" class="address-card address-manage-card">
      <button class="address-main" @click="user.setDefaultAddress(address.id)">
        <p class="eyebrow">{{ address.tag }} {{ address.isDefault ? '· 默认' : '' }}</p>
        <h2>{{ address.name }} {{ address.phone }}</h2>
        <span>{{ address.detail }}</span>
      </button>

      <div class="address-actions">
        <button :class="{ active: address.isDefault }" @click="user.setDefaultAddress(address.id)">
          {{ address.isDefault ? '默认地址' : '设为默认' }}
        </button>
        <button @click="startEdit(address)">编辑</button>
        <button class="danger" @click="removeAddress(address.id)">删除</button>
      </div>
    </article>

    <section class="form-panel address-form">
      <div class="section-head compact">
        <div>
          <p class="eyebrow">{{ editingId ? 'Edit' : 'Create' }}</p>
          <h2>{{ editingId ? '编辑地址' : '新增地址' }}</h2>
        </div>
        <button v-if="editingId" class="link-button" @click="resetForm">取消</button>
      </div>

      <label>
        收货人
        <input v-model.trim="form.name" maxlength="12" placeholder="请输入姓名" />
      </label>
      <label>
        手机号
        <input v-model.trim="form.phone" maxlength="11" placeholder="请输入 11 位手机号" />
      </label>
      <label>
        地址标签
        <select v-model="form.tag">
          <option>学校</option>
          <option>宿舍</option>
          <option>家</option>
          <option>公司</option>
          <option>地铁</option>
        </select>
      </label>
      <label>
        详细地址
        <input v-model.trim="form.detail" maxlength="40" placeholder="例如：武汉学院南苑 6 栋楼下" />
      </label>

      <label class="default-toggle">
        <input v-model="form.isDefault" type="checkbox" />
        <span>设为默认地址</span>
      </label>

      <button class="submit-order address-submit" @click="submitAddress">
        {{ editingId ? '保存修改' : '保存地址' }}
      </button>
    </section>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import { useUiStore } from '../stores/ui'
import { useUserStore } from '../stores/user'

const user = useUserStore()
const ui = useUiStore()
const editingId = ref(null)

const form = reactive({
  name: '',
  phone: '',
  tag: '学校',
  detail: '',
  isDefault: false
})

function resetForm() {
  editingId.value = null
  form.name = ''
  form.phone = ''
  form.tag = '学校'
  form.detail = ''
  form.isDefault = false
}

function startCreate() {
  resetForm()
  scrollToForm()
}

function startEdit(address) {
  editingId.value = address.id
  form.name = address.name
  form.phone = address.phone
  form.tag = address.tag
  form.detail = address.detail
  form.isDefault = address.isDefault
  scrollToForm()
}

function scrollToForm() {
  requestAnimationFrame(() => {
    document.querySelector('.address-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}

function validateForm() {
  if (!form.name) {
    ui.showToast('请输入收货人')
    return false
  }

  if (!/^1[3-9]\d{9}$/.test(form.phone)) {
    ui.showToast('请输入正确手机号')
    return false
  }

  if (form.detail.length < 6) {
    ui.showToast('请填写更完整的地址')
    return false
  }

  return true
}

function submitAddress() {
  if (!validateForm()) return

  const payload = {
    name: form.name,
    phone: form.phone,
    tag: form.tag,
    detail: form.detail,
    isDefault: form.isDefault
  }

  if (editingId.value) {
    user.updateAddress(editingId.value, payload)
    ui.showToast('地址已更新')
  } else {
    user.addAddress(payload)
    ui.showToast('地址已新增')
  }

  resetForm()
}

function removeAddress(id) {
  if (!user.removeAddress(id)) {
    ui.showToast('至少保留一个地址')
    return
  }

  if (editingId.value === id) {
    resetForm()
  }

  ui.showToast('地址已删除')
}
</script>