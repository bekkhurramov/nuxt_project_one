<template>
  <div class="bg-[#FFFFFF] pt-[40px] pb-[48px]">
    <div class="max-w-[1240px] mx-auto px-[20px]">

      <div class="flex items-center gap-[8px] my-[32px]">
        <div class="text-[#A0A0A0] text-[16px]">Bosh sahifa</div>
        <img src="/images/kursatkich.svg" alt="arrow" class="w-[12px]">
        <div class="text-[#BC8E5C] text-[16px] font-medium">Kurslar</div>
      </div>

      <div class="flex items-center justify-between gap-[20px] mb-[32px]">
        <div class="text-[36px] font-bold text-[#1A202C]">Barcha o'quv kurslari</div>
        <div class="relative w-[320px]">
          <input
              type="text"
              placeholder="Izlash"
              class="w-full bg-[#F3F4F6] border-none rounded-[100px] py-[14px] px-[24px] text-[#1A202C] placeholder-[#A0A0A0] outline-none"
          />
          <div class="absolute right-[20px] top-[15px]">
            <img src="/images/search_icon.svg" alt="search">
          </div>
        </div>
      </div>

      <div class="flex gap-[12px] mb-[40px]">
        <button class="bg-[#BC8E5C] text-white px-[32px] py-[12px] rounded-[100px] font-medium text-[16px] ">
          Barchasi
        </button>
        <button class="bg-[#F3F4F6] text-[#4A5568] px-[32px] py-[12px] rounded-[100px] font-medium text-[16px] ">
          Dasturlash
        </button>
      </div>

      <div class="grid grid-cols-2 gap-[24px]">

        <div class="bg-[#F3F4F6] rounded-[12px] p-[32px] relative overflow-hidden h-[360px]">
          <div class="flex items-center gap-[24px] mb-[24px] whitespace-nowrap relative z-10">
            <div class="bg-[#D1D5DB] px-[12px] py-[6px] rounded-[4px] text-[14px] font-medium text-[#1A202C]">
              Dasturlash
            </div>
            <div class="flex items-center gap-[4px] text-[#BC8E5C] text-[13px]">
              <div>Davomiylik:</div>
              <div class="font-bold text-[14px]">19 soat 24 daqiqa</div>
            </div>
            <div class="flex items-center gap-[4px] text-[#BC8E5C] text-[13px]">
              <div>Darslar soni:</div>
              <div class="font-bold text-[14px]">126 ta</div>
            </div>
          </div>

          <div class="max-w-[340px] z-10 relative">
            <div class="text-[28px] font-bold text-[#1A202C] mb-[16px] leading-[34px]">Dasturlash foundation</div>
            <div class="text-[#4A5568] text-[15px] leading-[24px]">
              Foundation dasturlash kursida C va Python dasturlash tillari va ular orqali dasturlashning mantiq-mohiyati o'rgatiladi. Kurs davomida dasturlashning fundamental tushunchalari, dasturchining ishini yengillashtirib beradigan...
            </div>
          </div>
          <img src="/images/noutbook_one.svg" alt="laptop" class="absolute bottom-[-10px] right-[-10px] w-[280px] h-auto object-contain" />
        </div>

        <div class="bg-[#F3F4F6] rounded-[12px] p-[32px] relative overflow-hidden h-[360px]">
          <div class="flex items-center gap-[24px] mb-[24px] whitespace-nowrap relative z-10">
            <div class="bg-[#D1D5DB] px-[12px] py-[6px] rounded-[4px] text-[14px] font-medium text-[#1A202C]">
              Dasturlash
            </div>
            <div class="flex items-center gap-[4px] text-[#BC8E5C] text-[13px]">
              <div>Davomiylik:</div>
              <div class="font-bold text-[14px]">23 soat 7 daqiqa</div>
            </div>
            <div class="flex items-center gap-[4px] text-[#BC8E5C] text-[13px]">
              <div>Darslar soni:</div>
              <div class="font-bold text-[14px]">93 ta</div>
            </div>
          </div>

          <div class="max-w-[340] z-10 relative">
            <div class="text-[28px] font-bold text-[#1A202C] mb-[16px] leading-[34px]">.NET mutaxassislik kursi</div>
            <div class="text-[#4A5568] text-[15px] leading-[24px]">
              .NET mutaxassislik kursi yordamida universal C# dasturlash tilida ishlovchi va o'z faoliyatida .NET platformasi va texnologiyalaridan foydalanuvchi dasturchiga aylaning. C# dasturlash tilining imkoniyatlari va qo'llash...
            </div>
          </div>
          <img src="/images/noutbook_two.svg" alt="laptop" class="absolute bottom-[-10px] right-[-10px] w-[280px] h-auto object-contain" />
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
</style>