<template>
  <footer class="bg-[#F9F8F7] pt-[110px] pb-[60px] font-sans">
    <div class="container mx-auto max-w-[1220px] px-[20px]">
      <div class="grid grid-cols-4 gap-[40px] mb-[60px] items-start">
        <div class="grid gap-[32px]">
          <img src="/images/hedaer_logo.svg" alt="Logo" class="h-[40px] w-fit"/>
          <p class="text-[14px] text-[#607987] leading-[24px]">
            Onlayn platformaga tegishli barcha materiallar "NAJOT TA'LIM MARKAZI"
            MCHJning mulki hisoblanadi. Ushbu materiallardan onlayn ta'lim olishdan
            tashqari nusxa ko'chirish, tarqatish va boshqa maqsadlarda foydalanish
            qonunan man etiladi.
          </p>
        </div>
        <div class="grid gap-[16px]">
          <h4 class="text-[18px] font-bold text-[#0B1B29] mb-[8px]">Ma'lumotlar</h4>
          <router-link to="/blog" class="text-[14px] text-[#607987] hover:text-[#B48A5E]">FAQ</router-link>
          <router-link to="/blog" class="text-[14px] text-[#607987] hover:text-[#B48A5E]">Blog</router-link>
          <router-link to="/blog" class="text-[14px] text-[#607987] hover:text-[#B48A5E]">Ommaviy oferta</router-link>
        </div>
        <div class="grid gap-[16px]">
          <h4 class="text-[18px] font-bold text-[#0B1B29] mb-[8px]">Ommabop Kurslar</h4>
          <router-link to="/blog" class="text-[14px] text-[#607987] hover:text-[#B48A5E]">Dasturlash foundation
          </router-link>
          <router-link to="/blog" class="text-[14px] text-[#607987] hover:text-[#B48A5E]">.NET mutaxassislik kursi
          </router-link>
        </div>
        <div class="grid gap-[16px]">
          <h4 class="text-[18px] font-bold text-[#0B1B29] mb-[8px]">Bizning Loyihalar</h4>
          <router-link to="/blog" class="text-[14px] text-[#607987] hover:text-[#B48A5E]">Osmondagi bolalar
          </router-link>
          <router-link to="/blog" class="text-[14px] text-[#607987] hover:text-[#B48A5E]">0 dan 1 gacha</router-link>
          <router-link to="/blog" class="text-[14px] text-[#607987] hover:text-[#B48A5E]">Abutech</router-link>
          <router-link to="/blog" class="text-[14px] text-[#607987] hover:text-[#B48A5E]">Alohida mavzu</router-link>
        </div>
      </div>
      <div class="border border-stone-300 w-[1000px] ml-[300px]"></div>
      <div class=" border-[#E5E7EB] pt-[40px]">
        <div class="grid grid-cols-4 gap-[40px] items-start">
          <div class="text-[14px] text-[#607987] font-medium leading-[22px]">
            <p>© Najot Ta'lim, 2023</p>
            <p>Barcha huquqlar himoyalangan.</p>
          </div>
          <div class="grid gap-[12px]">
            <h5 class="text-[16px] font-bold text-[#0B1B29] ">
              Toshkent shahri, Chilonzor-9, <br/>
              Qatortol ko'chasi
            </h5>
            <p class="text-[14px] text-[#607987] leading-[20px]">
              Mo'ljal: Rayhon milliy taomlari qarshi <br/>
              tomoni, 1- va 2-uylar orqa tomoni.
            </p>
          </div>
          <div class="grid gap-[16px]">
            <h5 class="text-[16px] font-bold text-[#0B1B29]">Tarmoqlar:</h5>
            <div class="flex gap-[12px]">
              <router-link to="#"><img src="/images/telegram.svg" class="w-[32px] h-[32px]"/></router-link>
              <router-link to="#"><img src="/images/fasebook.svg" class="w-[32px] h-[32px]"/></router-link>
              <router-link to="#"><img src="/images/youtube.svg" class="w-[32px] h-[32px]"/></router-link>
              <router-link to="#"><img src="/images/istagram.svg" class="w-[32px] h-[32px]"/></router-link>
              <router-link to="#"><img src="/images/linkidin.svg" class="w-[32px] h-[32px]"/></router-link>
            </div>
          </div>
          <div class="text-right grid gap-[8px]">
            <h5 class="text-[16px] font-bold text-[#0B1B29]">Telefon raqami:</h5>
            <a href="tel:+998788889888" class="text-[20px] font-bold text-[#607987] hover:text-[#B48A5E] ">
              +998 (78) 888 9 888
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>