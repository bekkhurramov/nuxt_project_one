svg<script setup lang="ts">
const blogPosts = [
  {
    id: 1,
    category: 'Musobaqa',
    date: '19-aprel, 2023',
    views: 119,
    title: '16-aprel kuni «Najot Ta\'lim»da SMM menejerlari uchun story management',
    description: '«SMM musobaqasi» bo\'lib o\'tdi va g\'oliblar aniqlandi.',
    image: "/images/blog_one.svg"
  },
  {
    id: 2,
    category: 'Master-klass',
    date: '19-aprel, 2023',
    views: 92,
    title: 'Farg\'ona filialida «Engineericly» YouTube' +
        'kanali asoschisi Jahongirmirzo Ibrohimo',
    description: 'Jahongirmirzo Ibrohimov master-klass o\'tib berdi.',
    image: "/images/blog_two.svg"
  },
  {
    id: 3,
    category: 'Musobaqa',
    date: '19-aprel, 2023',
    views: 109,
    title: 'SMM-menejer va Grafik dizaynerlar\n' +
        'o\'rtasidagi «Marketing Team» jamoaviy',
    description: '«Marketing Team» jamoaviy musobaqasi g\'oliblari e\'lon qilindi.',
    image: "/images/blog_three.svg"
  },
  {
    id: 4,
    category: 'Musobaqa',
    date: '19-aprel, 2023',
    views: 101,
    title: '2-aprel kuni bo\'lib o\'tgan dasturlash bo\'yicha «Algoritmlash» musobaqasi',
    description: 'Dasturchilar o\'rtasida «Algoritmlash» musobaqasi bo\'lib o\'tdi.',
    image: "/images/blog_four.svg"
  },
  {
    id: 5,
    category: 'Master-klass',
    date: '19-aprel, 2023',
    views: 187,
    title: '«Iwash» va «Carbon technologies» loyihalari asoschilari shaxsiy',
    description: 'Otabek Jurayev va Behzodbek Shoyunusovlar bilan master-klass.',
    image: "/images/blog_five.svg"
  },
  {
    id: 6,
    category: 'Musobaqa',
    date: '11-aprel, 2023',
    views: 270,
    title: '100 ga yaqin SMM-menejer va grafik dizaynerlar «Marketing Team»',
    description: '«Marketing Team» jamoaviy musobaqasi juda qizg\'in o\'tdi.',
      image:"/images/blog_six.svg"
  }
]
</script>

<template>

  <div class="bg-white min-h-screen py-[40px] font-sans">
    <div class="max-w-[1240px] mx-auto px-[16px]">
      <div class="mb-[48px]">
        <div class="flex items-center gap-[10px] mb-[32px]">
          <router-link to="/" class="text-[16px] text-[#BDBDBD] cursor-pointer hover:text-gray-600 transition-colors">
            Bosh sahifa
          </router-link>
          <div class="text-[12px] text-[#BDBDBD]">
            <img src="/images/kursatkich.svg" alt="kursatkich" />
          </div>
          <router-link to="/blog" class="text-[16px] text-[#B48A5E] font-medium">
            Bloglar
          </router-link>
        </div>
        <div class="flex flex-wrap gap-[12px]">
          <button class="px-[36px] py-[16px] bg-[#F8F8F7] text-[#4A4A4A] rounded-[100px] text-[16px] font-medium   hover:bg-[#B48A5E] hover:text-white">
            Barchasi
          </button>
          <button class="px-[32px] py-[16px] bg-[#F8F8F7] text-[#4A4A4A] rounded-[100px] text-[16px] font-medium  hover:bg-[#B48A5E] hover:text-white">
            Bitiruv marosimi
          </button>
          <div class="px-[32px] py-[16px] bg-[#F8F8F7] text-[#4A4A4A] rounded-[100px] text-[16px] font-medium  hover:bg-[#B48A5E] hover:text-white">
            Master-klass
          </div>
          <button class="px-[32px] py-[16px] bg-[#F8F8F7] text-[#4A4A4A] rounded-[100px] text-[16px] font-medium  hover:bg-[#B48A5E] hover:text-white">
            Musobaqa
          </button>
          <div class="px-[32px] py-[16px] bg-[#F8F8F7] text-[#4A4A4A] rounded-[100px] text-[16px] font-medium  hover:bg-[#B48A5E] hover:text-white">
            Dasturlash
          </div>
          <button class="px-[32px] py-[16px] bg-[#F8F8F7] text-[#4A4A4A] rounded-[100px] text-[16px] font-medium  hover:bg-[#B48A5E] hover:text-white">
            Najot Quiz
          </button>

        </div>
      </div>
      <div class="grid grid-cols-3 gap-x-[24px] gap-y-[48px]">
        <div v-for="item in blogPosts" :key="post.id" class="flex flex-col ">


          <div class="relative mb-[20px] rounded-[16px] overflow-hidden h-[240px]">
            <img :src="item.image" class="w-full h-full object-cover   " alt="">


            <div class="absolute top-[16px] left-[16px] bg-white px-[12px] py-[4px] rounded-[6px]">
              <div class="text-[12px] font-bold text-[#0B1B29]">{{ item.category }}</div>
            </div>
          </div>


          <div class="flex items-center justify-between mb-[16px]">
            <div class="text-[13px] text-[#9CA3AF] font-medium">{{ item.date }}</div>

            <div class="flex items-center gap-[6px]">

              <div class="w-[16px] h-[16px] opacity-40">
                <img src="/images/view.svg" alt="view">
              </div>
              <div class="text-[13px] text-[#9CA3AF] font-medium">{{ item.views }}</div>
            </div>
          </div>

          <div class="text-[18px] font-bold text-[#0B1B29] mb-[12px] leading-[1.4] line-clamp-2   ">
            {{ item.title }}
          </div>
          <div class="text-[14px] text-[#9CA3AF] ">
            {{ item.description }}
          </div>

        </div>

      </div>
      <div class="flex justify-center mt-[64px]">
        <button class="bg-[#B48A5E] text-white px-[48px] py-[14px] rounded-[16px] font-bold  hover:bg-[#a37a4f]  ">
          Ko'proq ko'rish
        </button>
      </div>

    </div>
  </div>
</template>

<style scoped>

</style>