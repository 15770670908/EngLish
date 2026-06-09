<template>
    <!-- 蒙版层 -->
    <div
        v-if="isShow"
        class="fixed inset-0 w-full h-full z-40 bg-black opacity-30 blur-sm"
        @click="closeSearch"
    ></div>

    <!-- 搜索框主体 -->
    <div v-if="isShow" class="fixed inset-0 z-50 p-30 pt-20 pointer-events-none">
        <div class="pointer-events-auto flex items-center gap-2 shadow-lg w-1/2 mx-auto p-3 bg-white rounded-lg">
            <el-icon size="20">
                <Search />
            </el-icon>
            <input
                v-focus
                class="w-full h-full text-sm border-none rounded-lg p-2 focus:outline-none"
                type="text"
                v-model="search"
                placeholder="输入单词搜索..."
                @input="onSearchInput"
            />
        </div>

        <!-- 搜索结果列表 -->
        <div
            v-if="WordList.length > 0"
            class="pointer-events-auto w-1/2 mx-auto max-h-[500px] border-t border-gray-200 overflow-y-auto rounded-b-lg"
        >
            <div
                v-for="item in WordList"
                :key="item.id"
                class="bg-white hover:bg-blue-50 text-gray-800 p-4 cursor-pointer shadow-sm hover:shadow-md transition-colors duration-150"
                @click="copyWord(item.word)"
            >
                <div class="text-sm font-semibold text-blue-600 mb-1">{{ item.word }}</div>
                <div class="text-sm text-gray-500 mb-1">{{ item.phonetic }}</div>
                <div class="text-sm text-gray-700 overflow-hidden line-clamp-2">{{ item.definition }}</div>
            </div>
        </div>

        <!-- 无结果提示 -->
        <div
            v-else-if="search && searched"
            class="pointer-events-auto w-1/2 mx-auto bg-white rounded-b-lg p-4 text-center text-gray-400 text-sm shadow-sm"
        >
            未找到匹配的单词
        </div>
    </div>
</template>

<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'
import { ref, onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import type { Word } from '@en/common/word'
import { getWordBookList } from '@/api/word-book'

const search = ref('')
const WordList = ref<Word[]>([])
const isShow = ref(false)
const searched = ref(false)

let timer: ReturnType<typeof setTimeout> | null = null

// Ctrl+F 打开搜索
const handleKeydown = (e: KeyboardEvent) => {
    // Ctrl+F 打开
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault()
        openSearch()
        return
    }
    // Esc 关闭
    if (e.key === 'Escape') {
        e.preventDefault()
        closeSearch()
    }
}

const openSearch = () => {
    isShow.value = true
}

const closeSearch = () => {
    isShow.value = false
    search.value = ''
    WordList.value = []
    searched.value = false
    if (timer) {
        clearTimeout(timer)
        timer = null
    }
}

// 点击搜索结果复制单词
const copyWord = async (word: string) => {
    try {
        await navigator.clipboard.writeText(word)
        ElMessage.success(`已复制: ${word}`)
    } catch {
        // 降级方案
        const textarea = document.createElement('textarea')
        textarea.value = word
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        ElMessage.success(`已复制: ${word}`)
    }
}

// 防抖搜索
const onSearchInput = () => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
        if (search.value.trim()) {
            getList()
        } else {
            WordList.value = []
            searched.value = false
        }
    }, 300)
}

const getList = async () => {
    const res = await getWordBookList({
        page: 1,
        pageSize: 20,
        word: search.value.trim(),
        gk: false,
        zk: false,
        gre: false,
        toefl: false,
        ielts: false,
        cet6: false,
        cet4: false,
        ky: false,
    })
    if (res.success) {
        WordList.value = res.data.list
        searched.value = true
    }
}

onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
    if (timer) clearTimeout(timer)
})
</script>

<style scoped></style>
