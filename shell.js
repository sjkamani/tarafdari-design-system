const headerHTML = `<header class="bg-[#F2F4F7] dark:bg-[#37393B]">
<nav class="container hidden bg-[#F2F4F7] px-4 py-0.5 md:block lg:px-25 2xl:px-0 dark:bg-[#37393B]">
<div class="flex h-10 items-center">
<nav class="relative h-full" role="navigation" aria-label="منوی اصلی">
<div class="pointer-events-none fixed top-11 bottom-0 left-0 z-10 bg-black/60 transition-opacity duration-200 ease-out motion-reduce:transition-none opacity-0" style="right: 0px;" aria-hidden="true">
</div>
<ul class="flex h-full items-center gap-2">
<li class="flex items-center">
<button type="button" class="flex items-center rounded-full px-3 text-sm font-semibold leading-none whitespace-nowrap text-[#21262E] dark:text-white py-[7px] cursor-pointer bg-transparent" aria-label="آرشیو اخبار">آرشیو اخبار</button>
</li>
<li class="relative z-30 flex items-center">
<button type="button" class="flex items-center rounded-full px-3 text-sm font-semibold leading-none whitespace-nowrap text-[#21262E] dark:text-white py-[7px] cursor-pointer gap-2 bg-transparent" aria-expanded="false" aria-haspopup="true" aria-controls="submenu-competitions" aria-label="باز کردن منوی رقابت ها">
<span>رقابت ها</span>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-4">
<path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718">
</path>
</svg>
</button>
<div class="absolute top-full left-1/2 z-50 mt-4 max-w-[calc(100vw-1rem)] min-w-50 translate-x-[calc(-50%+var(--dropdown-shift))] pointer-events-none invisible" style="--dropdown-shift:0px" aria-hidden="true" inert="">
<div class="transition-[opacity,transform] duration-150 ease-out pointer-events-none -translate-y-2 opacity-0">
<div class="relative">
<div class="absolute -top-1.75 left-[calc(50%-var(--dropdown-shift))] h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-white" aria-hidden="true">
</div>
<ul id="submenu-competitions" class="max-h-72 overflow-y-auto overscroll-contain bg-white py-1.5 shadow-lg" dir="rtl">
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لیگ برتر انگلیس" href="https://www.tarafdari.com/static/page/taxonomy/1007">لیگ برتر انگلیس</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لالیگا اسپانیا" href="https://www.tarafdari.com/static/page/taxonomy/1003">لالیگا اسپانیا</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="سری آ ایتالیا" href="https://www.tarafdari.com/static/page/taxonomy/1005">سری آ ایتالیا</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="بوندس لیگا آلمان" href="https://www.tarafdari.com/static/page/taxonomy/1009">بوندس لیگا آلمان</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لیگ 1 فرانسه" href="https://www.tarafdari.com/static/page/taxonomy/1011">لیگ 1 فرانسه</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لیگ قهرمانان اروپا" href="https://www.tarafdari.com/static/page/taxonomy/1038">لیگ قهرمانان اروپا</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لیگ اروپا" href="https://www.tarafdari.com/static/page/taxonomy/1039">لیگ اروپا</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لیگ برتر ایران" href="https://www.tarafdari.com/static/page/taxonomy/1028">لیگ برتر ایران</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لیگ نخبگان آسیا" href="https://www.tarafdari.com/static/page/taxonomy/491071">لیگ نخبگان آسیا</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لیگ قهرمانان آسیا" href="https://www.tarafdari.com/static/page/taxonomy/1037">لیگ قهرمانان آسیا</a>
</li>
</ul>
</div>
</div>
</div>
</li>
<li class="relative z-30 flex items-center">
<button type="button" class="flex items-center rounded-full px-3 text-sm font-semibold leading-none whitespace-nowrap text-[#21262E] dark:text-white py-[7px] cursor-pointer gap-2 bg-transparent" aria-expanded="false" aria-haspopup="true" aria-controls="submenu-teams" aria-label="باز کردن منوی تیم ها">
<span>تیم ها</span>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-4">
<path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718">
</path>
</svg>
</button>
<div class="absolute top-full left-1/2 z-50 mt-4 max-w-[calc(100vw-1rem)] min-w-50 translate-x-[calc(-50%+var(--dropdown-shift))] pointer-events-none invisible" style="--dropdown-shift:0px" aria-hidden="true" inert="">
<div class="transition-[opacity,transform] duration-150 ease-out pointer-events-none -translate-y-2 opacity-0">
<div class="relative">
<div class="absolute -top-1.75 left-[calc(50%-var(--dropdown-shift))] h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-white" aria-hidden="true">
</div>
<ul id="submenu-teams" class="max-h-72 overflow-y-auto overscroll-contain bg-white py-1.5 shadow-lg" dir="rtl">
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="بارسلونا" href="https://www.tarafdari.com/static/page/taxonomy/1201">بارسلونا</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="رئال مادرید" href="https://www.tarafdari.com/static/page/taxonomy/1013">رئال مادرید</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="اتلتیکو مادرید" href="https://www.tarafdari.com/static/page/taxonomy/1014">اتلتیکو مادرید</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="منچسترسیتی" href="https://www.tarafdari.com/static/page/taxonomy/1020">منچسترسیتی</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="منچستر یونایتد" href="https://www.tarafdari.com/static/page/taxonomy/1019">منچستر یونایتد</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="آرسنال" href="https://www.tarafdari.com/static/page/taxonomy/1022">آرسنال</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="پاری سن ژرمن" href="https://www.tarafdari.com/static/page/taxonomy/1026">پاری سن ژرمن</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="یوونتوس" href="https://www.tarafdari.com/static/page/taxonomy/1016">یوونتوس</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لیورپول" href="https://www.tarafdari.com/static/page/taxonomy/1021">لیورپول</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="بایرن مونیخ" href="https://www.tarafdari.com/static/page/taxonomy/1024">بایرن مونیخ</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="میلان" href="https://www.tarafdari.com/static/page/taxonomy/1017">میلان</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="اینتر میلان" href="https://www.tarafdari.com/static/page/taxonomy/1015">اینتر میلان</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="استقلال" href="https://www.tarafdari.com/static/page/taxonomy/1029">استقلال</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="پرسپولیس" href="https://www.tarafdari.com/static/page/taxonomy/1030">پرسپولیس</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="تراکتور" href="https://www.tarafdari.com/static/page/taxonomy/1033">تراکتور</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="سپاهان" href="https://www.tarafdari.com/static/page/taxonomy/1031">سپاهان</a>
</li>
</ul>
</div>
</div>
</div>
</li>
<li class="relative z-30 flex items-center">
<button type="button" class="flex items-center rounded-full px-3 text-sm font-semibold leading-none whitespace-nowrap text-[#21262E] dark:text-white py-[7px] cursor-pointer gap-2 bg-transparent" aria-expanded="false" aria-haspopup="true" aria-controls="submenu-players" aria-label="باز کردن منوی بازیکنان">
<span>بازیکنان</span>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-4">
<path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718">
</path>
</svg>
</button>
<div class="absolute top-full left-1/2 z-50 mt-4 max-w-[calc(100vw-1rem)] min-w-50 translate-x-[calc(-50%+var(--dropdown-shift))] pointer-events-none invisible" style="--dropdown-shift:0px" inert="" aria-hidden="true">
<div class="transition-[opacity,transform] duration-150 ease-out pointer-events-none -translate-y-2 opacity-0">
<div class="relative">
<div class="absolute -top-1.75 left-[calc(50%-var(--dropdown-shift))] h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-white" aria-hidden="true">
</div>
<ul id="submenu-players" class="max-h-72 overflow-y-auto overscroll-contain bg-white py-1.5 shadow-lg" dir="rtl">
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="کریستیانو رونالدو" href="https://www.tarafdari.com/static/page/taxonomy/2096">کریستیانو رونالدو</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لیونل مسی" href="https://www.tarafdari.com/static/page/taxonomy/1826">لیونل مسی</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="لامین یامال" href="https://www.tarafdari.com/static/page/taxonomy/222139">لامین یامال</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="کیلیان امباپه" href="https://www.tarafdari.com/static/page/taxonomy/190751">کیلیان امباپه</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="ارلینگ هالند" href="https://www.tarafdari.com/static/page/taxonomy/143775">ارلینگ هالند</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="وینیسیوس جونیور" href="https://www.tarafdari.com/static/page/taxonomy/97675">وینیسیوس جونیور</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="عثمان دمبله" href="https://www.tarafdari.com/static/page/taxonomy/47615">عثمان دمبله</a>
</li>
</ul>
</div>
</div>
</div>
</li>
<li class="relative z-30 flex items-center">
<button type="button" class="flex items-center rounded-full px-3 text-sm font-semibold leading-none whitespace-nowrap text-[#21262E] dark:text-white py-[7px] cursor-pointer gap-2 bg-transparent" aria-expanded="false" aria-haspopup="true" aria-controls="submenu-transfers" aria-label="باز کردن منوی نقل و انتقالات">
<span>نقل و انتقالات</span>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-4">
<path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718">
</path>
</svg>
</button>
<div class="absolute top-full left-1/2 z-50 mt-4 max-w-[calc(100vw-1rem)] min-w-50 translate-x-[calc(-50%+var(--dropdown-shift))] pointer-events-none invisible" style="--dropdown-shift:0px" inert="" aria-hidden="true">
<div class="transition-[opacity,transform] duration-150 ease-out pointer-events-none -translate-y-2 opacity-0">
<div class="relative">
<div class="absolute -top-1.75 left-[calc(50%-var(--dropdown-shift))] h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-white" aria-hidden="true">
</div>
<ul id="submenu-transfers" class="max-h-72 overflow-y-auto overscroll-contain bg-white py-1.5 shadow-lg" dir="rtl">
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="نقل و انتقالات داخلی" href="https://www.tarafdari.com/static/page/taxonomy/54735">نقل و انتقالات داخلی</a>
</li>
<li>
<a class="mx-2 block px-3 py-2.5 text-natural-700 outline-none transition-colors hover:bg-natural-20 focus:outline-none focus-visible:outline-none" aria-label="نقل و انتقالات خارجی" href="https://www.tarafdari.com/static/page/taxonomy/1157">نقل و انتقالات خارجی</a>
</li>
</ul>
</div>
</div>
</div>
</li>
<li class="flex items-center">
<a class="flex items-center rounded-full px-3 text-sm font-semibold leading-none whitespace-nowrap text-[#21262E] dark:text-white py-[7px]" aria-label="ویدیو" href="https://www.tarafdari.com/static/page/taxonomy/1141">ویدیو</a>
</li>
<li class="flex items-center">
<a class="flex items-center rounded-full px-3 text-sm font-semibold leading-none whitespace-nowrap text-[#21262E] dark:text-white py-[7px]" aria-label="درباره طرفداری" href="https://www.tarafdari.com/about-us">درباره طرفداری</a>
</li>
</ul>
</nav>
<div class="min-w-px flex-1">
</div>
</div>
</nav>
<div class="relative z-20 hidden bg-white shadow-[0_2px_1px_0_rgba(0,0,0,0.25)] md:block dark:bg-[#21262E]">
<nav class="container flex h-16 items-center justify-between gap-4 px-4 py-2 lg:px-25 2xl:px-0">
<div class="flex shrink-0 items-center justify-start lg:w-52.5">
<a class="relative block h-12 w-33 shrink-0" aria-label="طرفداری" href="https://www.tarafdari.com/">
<span class="absolute inset-[84.94%_66.68%_0_0] dark:opacity-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 43.983 7.229" class="absolute inset-0 size-full max-w-none">
<g fill="currentColor">
<path d="M1.93 7.229q-.256 0-.492-.058a1.85 1.85 0 0 1-.822-.439A1.74 1.74 0 0 1 .1 5.908 2.476 2.476 0 0 1 0 5.188q0-.177.018-.36a3.2 3.2 0 0 1 .203-.847 6 6 0 0 1 .235-.543l.815.385a5 5 0 0 0-.18.41 3 3 0 0 0-.117.35 2.3 2.3 0 0 0-.08.608q0 .205.044.382.046.18.138.324l-.004-.004q.138.195.366.317.231.122.492.122h.167q.38 0 .62-.079a.9.9 0 0 0 .376-.223.73.73 0 0 0 .184-.35q.051-.204.051-.456V.046h.891v3.81q0 .111.05.201a.56.56 0 0 0 .327.252.7.7 0 0 0 .213.032h.192v.897H4.81q-.126 0-.213-.01a.65.65 0 0 1-.268-.084 1 1 0 0 1-.109-.086v.166q0 1.998-2.122 2.005z">
</path>
<path d="M6.933 2.063a1.42 1.42 0 0 1 1.054.447q.185.198.282.453.098.256.098.526 0 .151-.018.266a1.182 1.182 0 0 1-.148.392q-.056.087-.127.188l.14.007h.696v.897h-.26a8 8 0 0 1-1.38-.12 4 4 0 0 1-.37-.086q-.33.094-.739.152a7 7 0 0 1-.934.054h-.38v-.897h.38q.098 0 .156.004h.203l.126-.011a1.8 1.8 0 0 1-.231-.4 1.2 1.2 0 0 1-.08-.446q0-.285.12-.544t.325-.453a1.6 1.6 0 0 1 1.087-.429m-.677 1.433q0 .256.18.436.181.18.471.291.138-.053.254-.122a1 1 0 0 0 .2-.155.66.66 0 0 0 .184-.457.4.4 0 0 0-.044-.18.643.643 0 0 0-.315-.299.6.6 0 0 0-.253-.05.8.8 0 0 0-.286.046.6.6 0 0 0-.214.12.5.5 0 0 0-.134.168.5.5 0 0 0-.043.202m1.343-2.265L6.991.62 7.59 0l.624.62zm-1.517.004L5.473.623l.598-.62.623.62z">
</path>
<path d="M12.65 4.342v.897h-.536q-.308 0-.561-.083a1.1 1.1 0 0 1-.427-.245 1.3 1.3 0 0 1-.482.248q-.276.08-.63.08H8.76v-.897h1.253q.22 0 .351-.04a.5.5 0 0 0 .2-.104.27.27 0 0 0 .086-.137q.022-.076.022-.147V2.747h.898v1.141q0 .163.072.256.073.09.163.137a.6.6 0 0 0 .185.054q.09.007.123.007zm-1.228-2.524-.608-.612.601-.62.623.62zm-1.517.004-.608-.612.597-.62.623.62z">
</path>
<path d="M12.5 4.342h.468q.213 0 .344-.036a.5.5 0 0 0 .206-.105.35.35 0 0 0 .102-.173 1 1 0 0 0 .025-.23V2.75h.902v1.03q0 .291.141.425.142.133.445.137a1 1 0 0 0 .13-.022.4.4 0 0 0 .28-.234.65.65 0 0 0 .054-.288V2.75h.898v1.03q0 .296.141.428.142.134.46.134a.6.6 0 0 0 .17-.025.4.4 0 0 0 .156-.09.5.5 0 0 0 .113-.166.7.7 0 0 0 .05-.249V2.75h.902v1.066q.008.278.17.403.163.123.5.123h.355v.896h-.355q-.373 0-.648-.079a1.2 1.2 0 0 1-.475-.266q-.185.168-.434.259a1.5 1.5 0 0 1-.504.086q-.34 0-.597-.083a1.2 1.2 0 0 1-.453-.266q-.188.165-.424.256-.231.09-.47.093h-.026q-.325 0-.58-.086a1.4 1.4 0 0 1-.441-.249q-.424.336-1.137.335H12.5z">
</path>
<path d="M22.06 4.558a1 1 0 0 0 .1-.011.3.3 0 0 0 .146-.08.5.5 0 0 0 .126-.197q.058-.138.058-.382 0-.093-.036-.238a.88.88 0 0 0-.348-.522.6.6 0 0 0-.358-.1.43.43 0 0 0-.308.11 1 1 0 0 0-.203.278q-.08.165-.137.36a3 3 0 0 1-.12.35q.135.075.282.154.152.075.297.137.146.062.272.101.13.04.228.04m-.312-2.424q.38 0 .663.14.285.14.47.379.189.234.28.544.093.309.093.648 0 .375-.065.637a1.5 1.5 0 0 1-.174.436.9.9 0 0 1-.242.27 1 1 0 0 1-.272.147 1 1 0 0 1-.26.062q-.128.014-.218.014a1.6 1.6 0 0 1-.344-.036 2 2 0 0 1-.333-.097 4 4 0 0 1-.348-.152l-.395-.208a1 1 0 0 1-.35.248 1.2 1.2 0 0 1-.435.072h-.446l-.007-.896h.453a.2.2 0 0 0 .137-.047.4.4 0 0 0 .109-.13q.051-.086.09-.205.044-.123.087-.27a7 7 0 0 1 .174-.533q.102-.278.268-.504.17-.227.427-.37.258-.15.638-.149M30.748 5.239h-.1q-.284 0-.544-.054a2 2 0 0 1-.482-.155 1.6 1.6 0 0 1-.395-.274 1.4 1.4 0 0 1-.278-.392 1 1 0 0 1-.225.238 1.4 1.4 0 0 1-.293.169 1.8 1.8 0 0 1-.33.104 2 2 0 0 1-.326.033q-.29 0-.55-.101a1.4 1.4 0 0 1-.453-.285 1.4 1.4 0 0 1-.311-.453 1.5 1.5 0 0 1-.113-.601q0-.39.149-.685a1.7 1.7 0 0 1 .395-.514q.246-.224.565-.378.321-.159.666-.274l-.087-.346.884-.205.659 2.55a.86.86 0 0 0 .188.377q.13.14.282.22.157.075.316.104.162.025.282.025h.101zm-2.23-1.79a.7.7 0 0 0 .01-.24 1 1 0 0 0-.028-.18 3 3 0 0 0-.07-.25l-.086-.298q-.58.184-.88.418a.7.7 0 0 0-.297.572.48.48 0 0 0 .213.41.6.6 0 0 0 .218.098.6.6 0 0 0 .235.014q.271-.04.453-.158a.57.57 0 0 0 .232-.386">
</path>
<path d="m32.699 2.214.029.119q.026.094.054.23.03.134.058.3.033.165.058.334.03.166.043.324.018.159.018.277 0 .371-.123.645-.123.27-.322.446a1.3 1.3 0 0 1-.449.263q-.247.087-.496.087h-.963v-.897h.988q.044 0 .123-.01a.457.457 0 0 0 .308-.23.6.6 0 0 0 .062-.304 3.526 3.526 0 0 0-.047-.436 6 6 0 0 0-.051-.262 9 9 0 0 0-.141-.63zM31.34.767l.652-.655.666.662-.66.655zM35.575 5.238q-.398 0-.684-.05a1.8 1.8 0 0 1-.482-.14.9.9 0 0 1-.315-.246 1.1 1.1 0 0 1-.177-.345 2 2 0 0 1-.084-.447 8 8 0 0 1-.018-.554V.046h.902v3.41q0 .288.018.46.023.174.105.27a.46.46 0 0 0 .257.127q.175.028.478.028z">
</path>
<path d="M38.237 5.231q-.663 0-1.05-.342-.2.184-.442.267a1.5 1.5 0 0 1-.5.082h-.815v-.896h.815a1 1 0 0 0 .123-.014.4.4 0 0 0 .163-.069.5.5 0 0 0 .145-.165.64.64 0 0 0 .061-.306V2.75h.902v1.022q0 .295.137.432.142.133.46.133.044 0 .124-.014a.485.485 0 0 0 .308-.245.65.65 0 0 0 .061-.306V2.751h.898v1.022q0 .295.141.436.146.137.468.137a.487.487 0 0 0 .29-.097.5.5 0 0 0 .137-.173.66.66 0 0 0 .058-.303 3.038 3.038 0 0 0-.047-.425 5 5 0 0 0-.044-.252 11 11 0 0 0-.137-.601l.85-.277.03.115.05.223a7 7 0 0 1 .123.623q.03.162.047.32.02.156.019.274 0 .368-.123.645-.12.273-.316.457-.195.18-.441.27-.247.09-.496.093-.674 0-1.065-.352-.2.182-.442.266-.24.08-.492.08M43.983 5.019a2.6 2.6 0 0 1-.185.892 2 2 0 0 1-.45.677q-.285.282-.69.432-.407.152-.917.152h-.45v-.897h.45q.348 0 .601-.072a.96.96 0 0 0 .417-.23.96.96 0 0 0 .242-.414q.08-.252.08-.616V2.75h.902z">
</path>
</g>
</svg>
</span>
<span class="absolute inset-[2.47%_1.74%_0_35.82%] dark:opacity-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 82.418 46.812" aria-hidden="true" class="absolute inset-0 size-full max-w-none">
<path fill="#E87200" d="M71.083 9.776c5.738 2.833 11.335 6.298 11.335 6.298l-6.55 9.633c-3.076-1.047-6.264-1.437-9.331-1.424z">
</path>
<path fill="#FF8300" d="M67.298 21.951c-9.831.037-18.447 4.118-18.447 4.118L52.57 0s5.03 1.238 13.503 4.388a63 63 0 0 1 5.877 2.6z">
</path>
<path fill="currentColor" d="M20.933 37.052H18.91a.21.21 0 0 0-.207.178l-1.377 9.331a.2.2 0 0 0 .05.167.21.21 0 0 0 .16.072h2.022a.21.21 0 0 0 .208-.18l1.373-9.33a.206.206 0 0 0-.12-.219.2.2 0 0 0-.087-.019M26.178 30.76h-2.04a.21.21 0 0 0-.207.18l-1.84 12.522a.2.2 0 0 0 .048.167.21.21 0 0 0 .16.072h1.993a.21.21 0 0 0 .208-.178l1.886-12.518a.206.206 0 0 0-.118-.226.2.2 0 0 0-.09-.018M45.074 34.193a5.48 5.48 0 0 0-3.91 1.185 5.4 5.4 0 0 0-1.976 3.548c-.089.578-.3 1.65-.373 2.161a.21.21 0 0 1-.207.178l-3.387.009a.21.21 0 0 1-.177-.095.2.2 0 0 1-.014-.2c1.893-3.973-1.006-7.877-4.8-7.868h-.735a.21.21 0 0 0-.206.171l-.351 2.038a.14.14 0 0 0 .078.152.2.2 0 0 0 .06.014l1.2.013c2.74 0 4.129 3.232 1.628 5.61a.6.6 0 0 1-.424.173h-1.032l-3.546.01a.208.208 0 0 0-.208.178l-.34 1.979a.207.207 0 0 0 .208.237l3.862-.01h2.272l16.44-.013a.235.235 0 0 0 .232-.198s.584-3.7.546-3.748c.074-2.832-1.967-5.27-4.84-5.524m-3.323 4.795c.293-1.407 1.63-2.539 3.112-2.408 1.592.142 2.882 1.5 2.669 3.07-.048.353-.258 1.407-.258 1.407a.207.207 0 0 1-.208.182l-5.463.016a.21.21 0 0 1-.209-.237c.1-.65.363-2.008.357-2.03M44.194 33.158h1.944a.23.23 0 0 0 .224-.183l.387-1.939a.225.225 0 0 0-.127-.248.2.2 0 0 0-.097-.022h-1.946a.226.226 0 0 0-.223.183l-.387 1.94a.22.22 0 0 0 .049.186.23.23 0 0 0 .175.083M70.735 40.005a.2.2 0 0 0 0-.09l-.019-.09a5 5 0 0 0-.21-1.047v-.01c-.13-.557-.706-2.616-2.61-3.788-1.504-.924-3.39-1.059-5.607-.4-.773.23-1.783.748-2.723 1.29a.21.21 0 0 1-.314-.216l.852-4.613a.23.23 0 0 0-.05-.195.24.24 0 0 0-.182-.086h-2.015a.24.24 0 0 0-.232.191l-1.772 10.183a.21.21 0 0 1-.208.173h-1.44a.211.211 0 0 1-.202-.151.2.2 0 0 1-.005-.09l.592-3.758a.2.2 0 0 0-.005-.089.2.2 0 0 0-.043-.078.22.22 0 0 0-.16-.073h-2.038a.209.209 0 0 0-.209.178l-1.403 9.327a.216.216 0 0 0 .05.167.21.21 0 0 0 .159.072h1.972a.21.21 0 0 0 .208-.176l.468-2.76a.21.21 0 0 1 .207-.172h16.628a.21.21 0 0 0 .208-.183l.107-1.315a15 15 0 0 0-.005-2.201m-12.12-.599a.2.2 0 0 1 .03-.073.2.2 0 0 1 .056-.055c1.104-.738 3.173-2.073 4.278-2.402 1.516-.452 2.736-.407 3.624.128.943.569 1.343 1.589 1.486 2.06.01.038.042.157.083.338l.103.512q.105.584.143 1.175a.2.2 0 0 1-.014.084.211.211 0 0 1-.198.137h-9.69a.21.21 0 0 1-.162-.076.22.22 0 0 1-.045-.172zM11.694 46.812l-7.515-.016a4.5 4.5 0 0 1-2.343-.633 3.8 3.8 0 0 1-1.497-1.68 3.77 3.77 0 0 1-.28-2.225l.893-4.99a.255.255 0 0 1 .258-.202l2.043.015a.25.25 0 0 1 .243.174q.016.052.009.105l-.956 5.193a1.45 1.45 0 0 0 .516 1.355c.318.26.72.4 1.134.392l7.458.017c.816 0 1.548-.41 1.765-1.144.239-.797-.215-1.586-1.004-1.93l-2.552-1.166c-1.471-.64-2.193-2.108-1.799-3.582.387-1.4 1.719-2.356 3.24-2.352l5.03.01a.25.25 0 0 1 .195.08.25.25 0 0 1 .063.199l-.336 2.017a.256.256 0 0 1-.258.202l-4.667-.01c-.298 0-.587.075-.714.327a.677.677 0 0 0 .36.928l2.451 1.07c1.916.833 3.012 2.813 2.51 4.732-.468 1.819-2.225 3.118-4.248 3.114">
</path>
</svg>
</span>
<span class="pointer-events-none absolute inset-[84.94%_66.68%_0_0] opacity-0 dark:opacity-100">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 43.983 7.229" class="absolute inset-0 size-full max-w-none">
<g fill="#fff">
<path d="M1.93 7.229q-.256 0-.492-.058a1.85 1.85 0 0 1-.822-.439A1.74 1.74 0 0 1 .1 5.908 2.476 2.476 0 0 1 0 5.188q0-.177.018-.36a3.2 3.2 0 0 1 .203-.847 6 6 0 0 1 .235-.543l.815.385a5 5 0 0 0-.18.41 3 3 0 0 0-.117.35 2.3 2.3 0 0 0-.08.608q0 .205.044.382.046.18.138.324l-.004-.004q.138.195.366.317.231.122.492.122h.167q.38 0 .62-.079a.9.9 0 0 0 .376-.223.73.73 0 0 0 .184-.35q.051-.204.051-.456V.046h.891v3.81q0 .111.05.201a.56.56 0 0 0 .327.252.7.7 0 0 0 .213.032h.192v.897H4.81q-.126 0-.213-.01a.65.65 0 0 1-.268-.084 1 1 0 0 1-.109-.086v.166q0 1.998-2.122 2.005z">
</path>
<path d="M6.933 2.063a1.42 1.42 0 0 1 1.054.447q.185.198.282.453.098.256.098.526 0 .151-.018.266a1.182 1.182 0 0 1-.148.392q-.056.087-.127.188l.14.007h.696v.897h-.26a8 8 0 0 1-1.38-.12 4 4 0 0 1-.37-.086q-.33.094-.739.152a7 7 0 0 1-.934.054h-.38v-.897h.38q.098 0 .156.004h.203l.126-.011a1.8 1.8 0 0 1-.231-.4 1.2 1.2 0 0 1-.08-.446q0-.285.12-.544t.325-.453a1.6 1.6 0 0 1 1.087-.429m-.677 1.433q0 .256.18.436.181.18.471.291.138-.053.254-.122a1 1 0 0 0 .2-.155.66.66 0 0 0 .184-.457.4.4 0 0 0-.044-.18.643.643 0 0 0-.315-.299.6.6 0 0 0-.253-.05.8.8 0 0 0-.286.046.6.6 0 0 0-.214.12.5.5 0 0 0-.134.168.5.5 0 0 0-.043.202m1.343-2.265L6.991.62 7.59 0l.624.62zm-1.517.004L5.473.623l.598-.62.623.62z">
</path>
<path d="M12.65 4.342v.897h-.536q-.308 0-.561-.083a1.1 1.1 0 0 1-.427-.245 1.3 1.3 0 0 1-.482.248q-.276.08-.63.08H8.76v-.897h1.253q.22 0 .351-.04a.5.5 0 0 0 .2-.104.27.27 0 0 0 .086-.137q.022-.076.022-.147V2.747h.898v1.141q0 .163.072.256.073.09.163.137a.6.6 0 0 0 .185.054q.09.007.123.007zm-1.228-2.524-.608-.612.601-.62.623.62zm-1.517.004-.608-.612.597-.62.623.62z">
</path>
<path d="M12.5 4.342h.468q.213 0 .344-.036a.5.5 0 0 0 .206-.105.35.35 0 0 0 .102-.173 1 1 0 0 0 .025-.23V2.75h.902v1.03q0 .291.141.425.142.133.445.137a1 1 0 0 0 .13-.022.4.4 0 0 0 .28-.234.65.65 0 0 0 .054-.288V2.75h.898v1.03q0 .296.141.428.142.134.46.134a.6.6 0 0 0 .17-.025.4.4 0 0 0 .156-.09.5.5 0 0 0 .113-.166.7.7 0 0 0 .05-.249V2.75h.902v1.066q.008.278.17.403.163.123.5.123h.355v.896h-.355q-.373 0-.648-.079a1.2 1.2 0 0 1-.475-.266q-.185.168-.434.259a1.5 1.5 0 0 1-.504.086q-.34 0-.597-.083a1.2 1.2 0 0 1-.453-.266q-.188.165-.424.256-.231.09-.47.093h-.026q-.325 0-.58-.086a1.4 1.4 0 0 1-.441-.249q-.424.336-1.137.335H12.5z">
</path>
<path d="M22.06 4.558a1 1 0 0 0 .1-.011.3.3 0 0 0 .146-.08.5.5 0 0 0 .126-.197q.058-.138.058-.382 0-.093-.036-.238a.88.88 0 0 0-.348-.522.6.6 0 0 0-.358-.1.43.43 0 0 0-.308.11 1 1 0 0 0-.203.278q-.08.165-.137.36a3 3 0 0 1-.12.35q.135.075.282.154.152.075.297.137.146.062.272.101.13.04.228.04m-.312-2.424q.38 0 .663.14.285.14.47.379.189.234.28.544.093.309.093.648 0 .375-.065.637a1.5 1.5 0 0 1-.174.436.9.9 0 0 1-.242.27 1 1 0 0 1-.272.147 1 1 0 0 1-.26.062q-.128.014-.218.014a1.6 1.6 0 0 1-.344-.036 2 2 0 0 1-.333-.097 4 4 0 0 1-.348-.152l-.395-.208a1 1 0 0 1-.35.248 1.2 1.2 0 0 1-.435.072h-.446l-.007-.896h.453a.2.2 0 0 0 .137-.047.4.4 0 0 0 .109-.13q.051-.086.09-.205.044-.123.087-.27a7 7 0 0 1 .174-.533q.102-.278.268-.504.17-.227.427-.37.258-.15.638-.149M30.748 5.238h-.1q-.284 0-.544-.054a2 2 0 0 1-.482-.155 1.6 1.6 0 0 1-.395-.273 1.4 1.4 0 0 1-.278-.393 1 1 0 0 1-.225.238 1.4 1.4 0 0 1-.293.17 1.8 1.8 0 0 1-.33.104 2 2 0 0 1-.326.032q-.29 0-.55-.1a1.4 1.4 0 0 1-.453-.285 1.4 1.4 0 0 1-.311-.454 1.5 1.5 0 0 1-.113-.601q0-.39.149-.684a1.7 1.7 0 0 1 .395-.515q.246-.223.565-.378.321-.159.666-.274l-.087-.346.884-.205.659 2.55a.86.86 0 0 0 .188.377q.13.14.282.22.157.075.316.104.162.026.282.026h.101zm-2.23-1.79a.7.7 0 0 0 .01-.24 1 1 0 0 0-.028-.18 3 3 0 0 0-.07-.249l-.086-.299q-.58.184-.88.418a.7.7 0 0 0-.297.572.48.48 0 0 0 .213.41.6.6 0 0 0 .218.098.6.6 0 0 0 .235.014q.271-.04.453-.158a.57.57 0 0 0 .232-.385">
</path>
<path d="m32.699 2.214.029.119q.026.094.054.23.03.134.058.3.033.165.058.334.03.166.043.324.018.159.018.277 0 .371-.123.645-.123.27-.322.446a1.3 1.3 0 0 1-.449.263q-.247.087-.496.087h-.963v-.897h.988q.044 0 .123-.01a.457.457 0 0 0 .308-.23.6.6 0 0 0 .062-.304 3.526 3.526 0 0 0-.047-.436 6 6 0 0 0-.051-.262 9 9 0 0 0-.141-.63zM31.34.767l.652-.655.666.662-.66.655zM35.575 5.238q-.398 0-.684-.05a1.8 1.8 0 0 1-.482-.14.9.9 0 0 1-.315-.246 1.1 1.1 0 0 1-.177-.345 2 2 0 0 1-.084-.447 8 8 0 0 1-.018-.554V.046h.902v3.41q0 .288.018.46.023.174.105.27a.46.46 0 0 0 .257.127q.175.028.478.028z">
</path>
<path d="M38.237 5.231q-.663 0-1.05-.342-.2.184-.442.267a1.5 1.5 0 0 1-.5.082h-.815v-.896h.815a1 1 0 0 0 .123-.014.4.4 0 0 0 .163-.069.5.5 0 0 0 .145-.165.64.64 0 0 0 .061-.306V2.75h.902v1.022q0 .295.137.432.142.133.46.133.044 0 .124-.014a.485.485 0 0 0 .308-.245.65.65 0 0 0 .061-.306V2.751h.898v1.022q0 .295.141.436.146.137.468.137a.487.487 0 0 0 .29-.097.5.5 0 0 0 .137-.173.66.66 0 0 0 .058-.303 3.038 3.038 0 0 0-.047-.425 5 5 0 0 0-.044-.252 11 11 0 0 0-.137-.601l.85-.277.03.115.05.223a7 7 0 0 1 .123.623q.03.162.047.32.02.156.019.274 0 .368-.123.645-.12.273-.316.457-.195.18-.441.27-.247.09-.496.093-.674 0-1.065-.352-.2.182-.442.266-.24.08-.492.08M43.983 5.019a2.6 2.6 0 0 1-.185.892 2 2 0 0 1-.45.677q-.285.282-.69.432-.407.152-.917.152h-.45v-.897h.45q.348 0 .601-.072a.96.96 0 0 0 .417-.23.96.96 0 0 0 .242-.414q.08-.252.08-.616V2.75h.902z">
</path>
</g>
</svg>
</span>
<span class="pointer-events-none absolute inset-[2.47%_1.74%_0_35.82%] opacity-0 dark:opacity-100">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 82.418 46.812" class="absolute inset-0 size-full max-w-none">
<path fill="#E87200" d="M71.083 9.776c5.738 2.833 11.335 6.298 11.335 6.298l-6.55 9.633c-3.076-1.047-6.264-1.437-9.331-1.424z">
</path>
<path fill="#FF8300" d="M67.298 21.951c-9.831.037-18.447 4.118-18.447 4.118L52.57 0s5.03 1.238 13.503 4.388a63 63 0 0 1 5.877 2.6z">
</path>
<path fill="#fff" d="M20.933 37.052H18.91a.21.21 0 0 0-.207.178l-1.377 9.331a.2.2 0 0 0 .05.167.21.21 0 0 0 .16.072h2.022a.21.21 0 0 0 .208-.18l1.373-9.33a.206.206 0 0 0-.12-.219.2.2 0 0 0-.087-.019M26.178 30.76h-2.04a.21.21 0 0 0-.207.18l-1.84 12.522a.2.2 0 0 0 .048.167.21.21 0 0 0 .16.072h1.993a.21.21 0 0 0 .208-.178l1.886-12.518a.206.206 0 0 0-.118-.226.2.2 0 0 0-.09-.018M45.074 34.193a5.48 5.48 0 0 0-3.91 1.185 5.4 5.4 0 0 0-1.976 3.548c-.089.578-.3 1.65-.373 2.161a.21.21 0 0 1-.207.178l-3.387.009a.21.21 0 0 1-.177-.095.2.2 0 0 1-.014-.2c1.893-3.973-1.006-7.877-4.8-7.868h-.735a.21.21 0 0 0-.206.171l-.351 2.038a.14.14 0 0 0 .078.152.2.2 0 0 0 .06.014l1.2.013c2.74 0 4.129 3.232 1.628 5.61a.6.6 0 0 1-.424.173h-1.032l-3.546.01a.208.208 0 0 0-.208.178l-.34 1.979a.207.207 0 0 0 .208.237l3.862-.01h2.272l16.44-.013a.235.235 0 0 0 .232-.198s.584-3.7.546-3.748c.074-2.832-1.967-5.27-4.84-5.524m-3.323 4.795c.293-1.407 1.63-2.539 3.112-2.408 1.592.142 2.882 1.5 2.669 3.07-.048.353-.258 1.407-.258 1.407a.207.207 0 0 1-.208.182l-5.463.016a.21.21 0 0 1-.209-.237c.1-.65.363-2.008.357-2.03M44.194 33.158h1.944a.23.23 0 0 0 .224-.183l.387-1.939a.225.225 0 0 0-.127-.248.2.2 0 0 0-.097-.022h-1.946a.226.226 0 0 0-.223.183l-.387 1.94a.22.22 0 0 0 .049.186.23.23 0 0 0 .175.083M70.735 40.005a.2.2 0 0 0 0-.09l-.019-.09a5 5 0 0 0-.21-1.047v-.01c-.13-.557-.706-2.616-2.61-3.788-1.504-.924-3.39-1.059-5.607-.4-.773.23-1.783.748-2.723 1.29a.21.21 0 0 1-.314-.216l.852-4.613a.23.23 0 0 0-.05-.195.24.24 0 0 0-.182-.086h-2.015a.24.24 0 0 0-.232.191l-1.772 10.183a.21.21 0 0 1-.208.173h-1.44a.211.211 0 0 1-.202-.151.2.2 0 0 1-.005-.09l.592-3.758a.2.2 0 0 0-.005-.089.2.2 0 0 0-.043-.078.22.22 0 0 0-.16-.073h-2.038a.209.209 0 0 0-.209.178l-1.403 9.327a.216.216 0 0 0 .05.167.21.21 0 0 0 .159.072h1.972a.21.21 0 0 0 .208-.176l.468-2.76a.21.21 0 0 1 .207-.172h16.628a.21.21 0 0 0 .208-.183l.107-1.315a15 15 0 0 0-.005-2.201m-12.12-.599a.2.2 0 0 1 .03-.073.2.2 0 0 1 .056-.055c1.104-.738 3.173-2.073 4.278-2.402 1.516-.452 2.736-.407 3.624.128.943.569 1.343 1.589 1.486 2.06.01.038.042.157.083.338l.103.512q.105.584.143 1.175a.2.2 0 0 1-.014.084.211.211 0 0 1-.198.137h-9.69a.21.21 0 0 1-.162-.076.22.22 0 0 1-.045-.172zM11.694 46.812l-7.515-.016a4.5 4.5 0 0 1-2.343-.633 3.8 3.8 0 0 1-1.497-1.68 3.77 3.77 0 0 1-.28-2.225l.893-4.99a.255.255 0 0 1 .258-.202l2.043.015a.25.25 0 0 1 .243.174q.016.052.009.105l-.956 5.193a1.45 1.45 0 0 0 .516 1.355c.318.26.72.4 1.134.392l7.458.017c.816 0 1.548-.41 1.765-1.144.239-.797-.215-1.586-1.004-1.93l-2.552-1.166c-1.471-.64-2.193-2.108-1.799-3.582.387-1.4 1.719-2.356 3.24-2.352l5.03.01a.25.25 0 0 1 .195.08.25.25 0 0 1 .063.199l-.336 2.017a.256.256 0 0 1-.258.202l-4.667-.01c-.298 0-.587.075-.714.327a.677.677 0 0 0 .36.928l2.451 1.07c1.916.833 3.012 2.813 2.51 4.732-.468 1.819-2.225 3.118-4.248 3.114">
</path>
</svg>
</span>
</a>
</div>
<div class="flex h-full min-w-px flex-1 items-center justify-center gap-1 lg:gap-8">
<a class="flex items-center gap-2 rounded-full px-3 py-2 text-sm whitespace-nowrap font-semibold text-gray-800 dark:text-[#F3F4F6]" href="https://www.tarafdari.com/">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6">
<rect width="7.3" height="7.3" x="12.85" y="14.85" fill="none" stroke="currentColor" stroke-width="1.7" rx="1.15">
</rect>
<rect width="7.3" height="7.3" x="2.85" y="14.85" fill="none" stroke="currentColor" stroke-width="1.7" rx="1.15">
</rect>
<rect width="7.3" height="7.3" x="2.85" y="4.85" fill="none" stroke="currentColor" stroke-width="1.7" rx="1.15">
</rect>
<rect width="7.3" height="7.3" x="17.364" y="2.202" fill="none" stroke="currentColor" stroke-width="1.7" rx="1.15" transform="rotate(45 17.364 2.202)">
</rect>
</svg>خانه</a>
<a class="flex items-center gap-2 rounded-full px-3 py-2 text-sm whitespace-nowrap font-semibold text-gray-800 dark:text-[#F3F4F6]" href="https://www.tarafdari.com/user-post">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6">
<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M9 11.3a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6M2.5 20c0-3.314 2.91-6 6.5-6s6.5 2.686 6.5 6M15 6.2c1.5.4 2.6 1.7 2.6 3.3 0 1.5-1 2.7-2.3 3.2M18 14.3c2 .7 3.5 2.6 3.5 4.9">
</path>
</svg>کاربران</a>
<a aria-current="page" class="flex items-center gap-2 rounded-full px-3 py-2 text-sm whitespace-nowrap bg-[#FFF7ED] font-bold text-[#E87200] dark:bg-[#402E14] dark:text-[#FF8300]" href="https://www.tarafdari.com/live">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6">
<path fill="currentColor" d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2M8.624 4.197l2.876 2.06V8.26l-3.06 2.192-2.033-.678-1.025-3.11a8.5 8.5 0 0 1 3.242-2.468m6.752 0a8.5 8.5 0 0 1 3.242 2.468l-1.025 3.11-2.033.678-3.06-2.192V6.257zm2.57 6.514 2.528 1.81a8.45 8.45 0 0 1-1.263 3.97l-3.305-.02-1.179-1.504 1.18-3.575zm-11.892 0 2.04.682 1.195 3.62-1.14 1.458-3.36.02a8.45 8.45 0 0 1-1.263-3.968zm4.061 4.87h3.823l1.124 1.435-1.13 3.257A8.5 8.5 0 0 1 12 20.5c-.686 0-1.349-.09-1.987-.242l-1.094-3.15z">
</path>
</svg>نتایج زنده</a>
</div>
<div class="flex shrink-0 items-center justify-end lg:w-52.5 gap-2">
<button type="button" class="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F3F4F6] p-2 dark:bg-[#37393B]" aria-label="switch theme">
<span class="relative size-6 shrink-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-full text-gray-500 dark:hidden">
<path fill="currentColor" fill-rule="evenodd" d="M12.21 2.405a.83.83 0 0 1-.008.871 7.008 7.008 0 0 0 8.524 10.227.834.834 0 0 1 1.115.983c-1.11 4.32-5.03 7.514-9.697 7.514-5.53 0-10.011-4.482-10.011-10.011 0-5.292 4.104-9.623 9.304-9.987a.83.83 0 0 1 .773.403m-2.177 1.51a8.343 8.343 0 1 0 9.672 11.605 8.676 8.676 0 0 1-9.672-11.605" clip-rule="evenodd">
</path>
</svg>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 14 14" class="hidden size-full text-white dark:block">
<path fill="currentColor" d="M6.993 1.16a.44.44 0 0 0-.43.444v.875a.438.438 0 1 0 .875 0v-.875a.437.437 0 0 0-.445-.444M3.18 2.743a.438.438 0 0 0-.305.751l.619.619a.438.438 0 0 0 .62-.62l-.62-.618a.44.44 0 0 0-.314-.132m7.627 0a.44.44 0 0 0-.301.132l-.619.619a.438.438 0 1 0 .62.619l.618-.619a.437.437 0 0 0-.318-.751M7 3.792A3.215 3.215 0 0 0 3.792 7 3.215 3.215 0 0 0 7 10.208 3.215 3.215 0 0 0 10.21 7 3.215 3.215 0 0 0 7 3.792m0 .875A2.327 2.327 0 0 1 9.334 7 2.327 2.327 0 0 1 7 9.333 2.327 2.327 0 0 1 4.667 7 2.327 2.327 0 0 1 7 4.667M1.604 6.563a.438.438 0 1 0 0 .875h.875a.438.438 0 1 0 0-.875zm9.917 0a.438.438 0 1 0 0 .875h.875a.438.438 0 1 0 0-.875zM3.795 9.755a.44.44 0 0 0-.301.132l-.619.619a.437.437 0 1 0 .62.619l.618-.619a.437.437 0 0 0-.318-.751m6.397 0a.438.438 0 0 0-.305.751l.619.619a.439.439 0 0 0 .62-.62l-.62-.618a.44.44 0 0 0-.314-.132m-3.199 1.322a.44.44 0 0 0-.43.444v.875a.437.437 0 1 0 .875 0v-.875a.44.44 0 0 0-.445-.444">
</path>
</svg>
</span>
</button>
<span class="h-7 w-px bg-[#65676B] dark:bg-[#BCC0C4]">
</span>
<button type="button" class="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F3F4F6] p-2 dark:bg-[#37393B]" aria-label="ورود و ثبت نام">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="text-primary size-6">
<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M12 11.8a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6M4.5 20c0-3.59 3.186-6.5 7.1-6.5h.8c3.914 0 7.1 2.91 7.1 6.5">
</path>
</svg>
</button>
</div>
</nav>
</div>
<nav class="fixed top-0 right-0 left-0 z-999999999 flex h-16 items-center justify-between bg-white px-4 md:hidden dark:bg-[#21262E]">
<div class="flex w-full items-center gap-3">
<button type="button" class="flex size-6 shrink-0 items-center justify-center bg-transparent" aria-expanded="false" aria-controls="mobile-main-menu" aria-label="منوی اصلی">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6 text-[#21262E] dark:text-white">
<path fill="currentColor" d="M3 4.5a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2zM3 11a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2zm0 6.5a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2z">
</path>
</svg>
</button>
<a class="relative block h-10 w-17 shrink-0" aria-label="طرفداری" href="https://www.tarafdari.com/">
<svg xmlns="http://www.w3.org/2000/svg" width="68" height="40" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 82.418 46.812" class="absolute inset-0 size-full max-w-none dark:opacity-0">
<path fill="#E87200" d="M71.083 9.776c5.738 2.833 11.335 6.298 11.335 6.298l-6.55 9.633c-3.076-1.047-6.264-1.437-9.331-1.424z">
</path>
<path fill="#FF8300" d="M67.298 21.951c-9.831.037-18.447 4.118-18.447 4.118L52.57 0s5.03 1.238 13.503 4.388a63 63 0 0 1 5.877 2.6z">
</path>
<path fill="currentColor" d="M20.933 37.052H18.91a.21.21 0 0 0-.207.178l-1.377 9.331a.2.2 0 0 0 .05.167.21.21 0 0 0 .16.072h2.022a.21.21 0 0 0 .208-.18l1.373-9.33a.206.206 0 0 0-.12-.219.2.2 0 0 0-.087-.019M26.178 30.76h-2.04a.21.21 0 0 0-.207.18l-1.84 12.522a.2.2 0 0 0 .048.167.21.21 0 0 0 .16.072h1.993a.21.21 0 0 0 .208-.178l1.886-12.518a.206.206 0 0 0-.118-.226.2.2 0 0 0-.09-.018M45.074 34.193a5.48 5.48 0 0 0-3.91 1.185 5.4 5.4 0 0 0-1.976 3.548c-.089.578-.3 1.65-.373 2.161a.21.21 0 0 1-.207.178l-3.387.009a.21.21 0 0 1-.177-.095.2.2 0 0 1-.014-.2c1.893-3.973-1.006-7.877-4.8-7.868h-.735a.21.21 0 0 0-.206.171l-.351 2.038a.14.14 0 0 0 .078.152.2.2 0 0 0 .06.014l1.2.013c2.74 0 4.129 3.232 1.628 5.61a.6.6 0 0 1-.424.173h-1.032l-3.546.01a.208.208 0 0 0-.208.178l-.34 1.979a.207.207 0 0 0 .208.237l3.862-.01h2.272l16.44-.013a.235.235 0 0 0 .232-.198s.584-3.7.546-3.748c.074-2.832-1.967-5.27-4.84-5.524m-3.323 4.795c.293-1.407 1.63-2.539 3.112-2.408 1.592.142 2.882 1.5 2.669 3.07-.048.353-.258 1.407-.258 1.407a.207.207 0 0 1-.208.182l-5.463.016a.21.21 0 0 1-.209-.237c.1-.65.363-2.008.357-2.03M44.194 33.158h1.944a.23.23 0 0 0 .224-.183l.387-1.939a.225.225 0 0 0-.127-.248.2.2 0 0 0-.097-.022h-1.946a.226.226 0 0 0-.223.183l-.387 1.94a.22.22 0 0 0 .049.186.23.23 0 0 0 .175.083M70.735 40.005a.2.2 0 0 0 0-.09l-.019-.09a5 5 0 0 0-.21-1.047v-.01c-.13-.557-.706-2.616-2.61-3.788-1.504-.924-3.39-1.059-5.607-.4-.773.23-1.783.748-2.723 1.29a.21.21 0 0 1-.314-.216l.852-4.613a.23.23 0 0 0-.05-.195.24.24 0 0 0-.182-.086h-2.015a.24.24 0 0 0-.232.191l-1.772 10.183a.21.21 0 0 1-.208.173h-1.44a.211.211 0 0 1-.202-.151.2.2 0 0 1-.005-.09l.592-3.758a.2.2 0 0 0-.005-.089.2.2 0 0 0-.043-.078.22.22 0 0 0-.16-.073h-2.038a.209.209 0 0 0-.209.178l-1.403 9.327a.216.216 0 0 0 .05.167.21.21 0 0 0 .159.072h1.972a.21.21 0 0 0 .208-.176l.468-2.76a.21.21 0 0 1 .207-.172h16.628a.21.21 0 0 0 .208-.183l.107-1.315a15 15 0 0 0-.005-2.201m-12.12-.599a.2.2 0 0 1 .03-.073.2.2 0 0 1 .056-.055c1.104-.738 3.173-2.073 4.278-2.402 1.516-.452 2.736-.407 3.624.128.943.569 1.343 1.589 1.486 2.06.01.038.042.157.083.338l.103.512q.105.584.143 1.175a.2.2 0 0 1-.014.084.211.211 0 0 1-.198.137h-9.69a.21.21 0 0 1-.162-.076.22.22 0 0 1-.045-.172zM11.694 46.812l-7.515-.016a4.5 4.5 0 0 1-2.343-.633 3.8 3.8 0 0 1-1.497-1.68 3.77 3.77 0 0 1-.28-2.225l.893-4.99a.255.255 0 0 1 .258-.202l2.043.015a.25.25 0 0 1 .243.174q.016.052.009.105l-.956 5.193a1.45 1.45 0 0 0 .516 1.355c.318.26.72.4 1.134.392l7.458.017c.816 0 1.548-.41 1.765-1.144.239-.797-.215-1.586-1.004-1.93l-2.552-1.166c-1.471-.64-2.193-2.108-1.799-3.582.387-1.4 1.719-2.356 3.24-2.352l5.03.01a.25.25 0 0 1 .195.08.25.25 0 0 1 .063.199l-.336 2.017a.256.256 0 0 1-.258.202l-4.667-.01c-.298 0-.587.075-.714.327a.677.677 0 0 0 .36.928l2.451 1.07c1.916.833 3.012 2.813 2.51 4.732-.468 1.819-2.225 3.118-4.248 3.114">
</path>
</svg>
<span class="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100">
<span class="absolute inset-[0_0_43.75%_67.71%]">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 34.875 27" class="absolute inset-0 size-full max-w-none">
<path fill="#E87200" d="M23.098 10.125c5.963 2.934 11.777 6.523 11.777 6.523l-6.806 9.977c-3.195-1.085-6.507-1.488-9.694-1.475z">
</path>
<path fill="#FF8300" d="M19.166 22.735C8.952 22.774 0 27 0 27L3.866 0S9.09 1.283 17.894 4.544A66 66 0 0 1 24 7.238z">
</path>
</svg>
</span>
<span class="absolute inset-[65.63%_20.14%_0_11.11%]">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 74.25 16.5" class="absolute inset-0 size-full max-w-none">
<g fill="#fff">
<path d="M21.96 6.468h-2.12a.22.22 0 0 0-.144.052.2.2 0 0 0-.074.13l-1.444 9.592a.2.2 0 0 0 .052.172.22.22 0 0 0 .167.074h2.122c.053 0 .104-.019.144-.053a.2.2 0 0 0 .074-.13l1.441-9.593a.2.2 0 0 0-.051-.17.22.22 0 0 0-.166-.074M27.462 0h-2.14a.23.23 0 0 0-.144.053.21.21 0 0 0-.074.131l-1.931 12.872a.2.2 0 0 0 .052.172.22.22 0 0 0 .167.074h2.091a.23.23 0 0 0 .144-.052.22.22 0 0 0 .074-.13L27.679.25a.2.2 0 0 0-.048-.175.22.22 0 0 0-.17-.076M47.285 3.528a5.83 5.83 0 0 0-4.1 1.218 5.5 5.5 0 0 0-2.075 3.647c-.093.594-.314 1.697-.39 2.222a.2.2 0 0 1-.075.13.23.23 0 0 1-.144.053l-3.552.009a.22.22 0 0 1-.185-.098.21.21 0 0 1-.015-.205c1.985-4.085-1.056-8.098-5.036-8.089h-.771a.23.23 0 0 0-.141.05.2.2 0 0 0-.075.127l-.369 2.094a.14.14 0 0 0 .032.118.15.15 0 0 0 .113.053l1.26.013c2.873 0 4.33 3.323 1.706 5.767a.65.65 0 0 1-.443.178h-1.083l-3.72.01a.23.23 0 0 0-.144.052.2.2 0 0 0-.074.13l-.357 2.035a.2.2 0 0 0 .05.17.22.22 0 0 0 .168.075l4.051-.011H34.3l17.248-.013c.059 0 .116-.021.16-.059a.24.24 0 0 0 .083-.145s.612-3.802.573-3.852c.077-2.912-2.064-5.418-5.078-5.68M43.8 8.458c.307-1.447 1.71-2.61 3.264-2.477 1.67.146 3.024 1.543 2.8 3.156-.05.363-.27 1.446-.27 1.446a.2.2 0 0 1-.073.134.22.22 0 0 1-.145.054l-5.731.016a.23.23 0 0 1-.167-.073.21.21 0 0 1-.052-.17c.105-.668.38-2.065.374-2.087M74.204 9.502a.2.2 0 0 0 0-.092l-.019-.092a5 5 0 0 0-.22-1.077v-.01c-.136-.572-.74-2.689-2.74-3.893-1.576-.951-3.554-1.089-5.88-.412-.811.237-1.87.77-2.857 1.327a.23.23 0 0 1-.238-.01.2.2 0 0 1-.078-.093.2.2 0 0 1-.013-.12l.893-4.742a.23.23 0 0 0-.05-.2A.25.25 0 0 0 62.81 0h-2.114a.25.25 0 0 0-.158.056.24.24 0 0 0-.085.14l-1.86 10.467a.2.2 0 0 1-.076.127.23.23 0 0 1-.142.05h-1.51a.22.22 0 0 1-.167-.074.21.21 0 0 1-.05-.172l.62-3.863a.2.2 0 0 0-.05-.173.22.22 0 0 0-.168-.074h-2.138a.23.23 0 0 0-.144.051.21.21 0 0 0-.075.131l-1.472 9.588a.21.21 0 0 0 .052.171.22.22 0 0 0 .167.075h2.07a.23.23 0 0 0 .142-.052.21.21 0 0 0 .075-.13l.491-2.836a.2.2 0 0 1 .076-.127c.04-.033.09-.05.142-.05h17.442c.054 0 .106-.02.146-.054a.22.22 0 0 0 .073-.134l.113-1.352c.055-.753.053-1.51-.006-2.263m-12.713-.615a.2.2 0 0 1 .09-.131c1.158-.76 3.328-2.132 4.487-2.47 1.59-.464 2.87-.418 3.803.132.988.585 1.409 1.633 1.558 2.118.01.038.044.16.088.347l.108.526q.11.6.149 1.208a.21.21 0 0 1-.062.16.22.22 0 0 1-.16.067H61.386a.23.23 0 0 1-.17-.078.21.21 0 0 1-.046-.176zM12.267 16.5l-7.883-.017a4.8 4.8 0 0 1-2.459-.65 3.94 3.94 0 0 1-1.57-1.728 3.8 3.8 0 0 1-.293-2.287L.998 6.69a.26.26 0 0 1 .097-.152.28.28 0 0 1 .174-.057l2.144.016a.27.27 0 0 1 .2.084.25.25 0 0 1 .064.202l-1.003 5.339c-.042.257-.015.521.08.765.095.245.254.46.461.627a1.85 1.85 0 0 0 1.19.404l7.824.017c.855 0 1.624-.421 1.851-1.176.25-.819-.226-1.63-1.052-1.984L10.35 9.576c-1.543-.657-2.301-2.167-1.887-3.682.406-1.438 1.803-2.421 3.398-2.418l5.278.011a.27.27 0 0 1 .204.082.25.25 0 0 1 .066.205l-.353 2.073a.26.26 0 0 1-.097.151.28.28 0 0 1-.173.057l-4.897-.01c-.312 0-.615.077-.748.336a.68.68 0 0 0 .134.795q.106.104.244.158l2.57 1.1c2.01.857 3.16 2.892 2.634 4.864-.49 1.87-2.334 3.206-4.456 3.202M46.361 2.464h2.04c.055 0 .109-.019.152-.053a.23.23 0 0 0 .083-.135l.406-1.993a.23.23 0 0 0-.05-.193.24.24 0 0 0-.186-.085h-2.04a.24.24 0 0 0-.152.054.23.23 0 0 0-.082.134l-.406 1.994a.23.23 0 0 0 .05.192.24.24 0 0 0 .185.085">
</path>
</g>
</svg>
</span>
</span>
</a>
</div>
<div class="flex items-center gap-3">
<button type="button" class="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F3F4F6] p-2 dark:bg-[#37393B]" aria-label="ورود و ثبت نام">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6">
<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M12 11.8a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6M4.5 20c0-3.59 3.186-6.5 7.1-6.5h.8c3.914 0 7.1 2.91 7.1 6.5">
</path>
</svg>
</button>
</div>
<div id="mobile-main-menu" class="pointer-events-none" aria-hidden="true" inert="">
<div class="fixed top-0 left-0 z-100000 flex h-full w-full flex-col bg-white transition-transform duration-300 ease-out will-change-transform motion-reduce:transition-none dark:bg-[#21262E] -translate-x-full">
<div class="border-natural-40 dark:border-dark-natural-400 fixed top-0 z-10 flex h-16 w-full items-center justify-between border-b bg-white px-4 py-2 dark:bg-[#21262E]">
<div class="flex items-center gap-3">
<button type="button" class="flex size-6 shrink-0 items-center justify-center bg-transparent" aria-label="بستن">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6 text-[#21262E] dark:text-white">
<path fill="currentColor" d="M19.491 3.485a1 1 0 0 0-.698.308L12 10.586 5.207 3.793a1 1 0 1 0-1.414 1.414L10.586 12l-6.793 6.793a1 1 0 1 0 1.414 1.414L12 13.414l6.793 6.793a1 1 0 1 0 1.414-1.414L13.414 12l6.793-6.793a1 1 0 0 0-.716-1.722">
</path>
</svg>
</button>
<a class="relative block h-10 w-17 shrink-0" aria-label="طرفداری" href="https://www.tarafdari.com/">
<svg xmlns="http://www.w3.org/2000/svg" width="68" height="40" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 82.418 46.812" class="absolute inset-0 size-full max-w-none dark:opacity-0">
<path fill="#E87200" d="M71.083 9.776c5.738 2.833 11.335 6.298 11.335 6.298l-6.55 9.633c-3.076-1.047-6.264-1.437-9.331-1.424z">
</path>
<path fill="#FF8300" d="M67.298 21.951c-9.831.037-18.447 4.118-18.447 4.118L52.57 0s5.03 1.238 13.503 4.388a63 63 0 0 1 5.877 2.6z">
</path>
<path fill="currentColor" d="M20.933 37.052H18.91a.21.21 0 0 0-.207.178l-1.377 9.331a.2.2 0 0 0 .05.167.21.21 0 0 0 .16.072h2.022a.21.21 0 0 0 .208-.18l1.373-9.33a.206.206 0 0 0-.12-.219.2.2 0 0 0-.087-.019M26.178 30.76h-2.04a.21.21 0 0 0-.207.18l-1.84 12.522a.2.2 0 0 0 .048.167.21.21 0 0 0 .16.072h1.993a.21.21 0 0 0 .208-.178l1.886-12.518a.206.206 0 0 0-.118-.226.2.2 0 0 0-.09-.018M45.074 34.193a5.48 5.48 0 0 0-3.91 1.185 5.4 5.4 0 0 0-1.976 3.548c-.089.578-.3 1.65-.373 2.161a.21.21 0 0 1-.207.178l-3.387.009a.21.21 0 0 1-.177-.095.2.2 0 0 1-.014-.2c1.893-3.973-1.006-7.877-4.8-7.868h-.735a.21.21 0 0 0-.206.171l-.351 2.038a.14.14 0 0 0 .078.152.2.2 0 0 0 .06.014l1.2.013c2.74 0 4.129 3.232 1.628 5.61a.6.6 0 0 1-.424.173h-1.032l-3.546.01a.208.208 0 0 0-.208.178l-.34 1.979a.207.207 0 0 0 .208.237l3.862-.01h2.272l16.44-.013a.235.235 0 0 0 .232-.198s.584-3.7.546-3.748c.074-2.832-1.967-5.27-4.84-5.524m-3.323 4.795c.293-1.407 1.63-2.539 3.112-2.408 1.592.142 2.882 1.5 2.669 3.07-.048.353-.258 1.407-.258 1.407a.207.207 0 0 1-.208.182l-5.463.016a.21.21 0 0 1-.209-.237c.1-.65.363-2.008.357-2.03M44.194 33.158h1.944a.23.23 0 0 0 .224-.183l.387-1.939a.225.225 0 0 0-.127-.248.2.2 0 0 0-.097-.022h-1.946a.226.226 0 0 0-.223.183l-.387 1.94a.22.22 0 0 0 .049.186.23.23 0 0 0 .175.083M70.735 40.005a.2.2 0 0 0 0-.09l-.019-.09a5 5 0 0 0-.21-1.047v-.01c-.13-.557-.706-2.616-2.61-3.788-1.504-.924-3.39-1.059-5.607-.4-.773.23-1.783.748-2.723 1.29a.21.21 0 0 1-.314-.216l.852-4.613a.23.23 0 0 0-.05-.195.24.24 0 0 0-.182-.086h-2.015a.24.24 0 0 0-.232.191l-1.772 10.183a.21.21 0 0 1-.208.173h-1.44a.211.211 0 0 1-.202-.151.2.2 0 0 1-.005-.09l.592-3.758a.2.2 0 0 0-.005-.089.2.2 0 0 0-.043-.078.22.22 0 0 0-.16-.073h-2.038a.209.209 0 0 0-.209.178l-1.403 9.327a.216.216 0 0 0 .05.167.21.21 0 0 0 .159.072h1.972a.21.21 0 0 0 .208-.176l.468-2.76a.21.21 0 0 1 .207-.172h16.628a.21.21 0 0 0 .208-.183l.107-1.315a15 15 0 0 0-.005-2.201m-12.12-.599a.2.2 0 0 1 .03-.073.2.2 0 0 1 .056-.055c1.104-.738 3.173-2.073 4.278-2.402 1.516-.452 2.736-.407 3.624.128.943.569 1.343 1.589 1.486 2.06.01.038.042.157.083.338l.103.512q.105.584.143 1.175a.2.2 0 0 1-.014.084.211.211 0 0 1-.198.137h-9.69a.21.21 0 0 1-.162-.076.22.22 0 0 1-.045-.172zM11.694 46.812l-7.515-.016a4.5 4.5 0 0 1-2.343-.633 3.8 3.8 0 0 1-1.497-1.68 3.77 3.77 0 0 1-.28-2.225l.893-4.99a.255.255 0 0 1 .258-.202l2.043.015a.25.25 0 0 1 .243.174q.016.052.009.105l-.956 5.193a1.45 1.45 0 0 0 .516 1.355c.318.26.72.4 1.134.392l7.458.017c.816 0 1.548-.41 1.765-1.144.239-.797-.215-1.586-1.004-1.93l-2.552-1.166c-1.471-.64-2.193-2.108-1.799-3.582.387-1.4 1.719-2.356 3.24-2.352l5.03.01a.25.25 0 0 1 .195.08.25.25 0 0 1 .063.199l-.336 2.017a.256.256 0 0 1-.258.202l-4.667-.01c-.298 0-.587.075-.714.327a.677.677 0 0 0 .36.928l2.451 1.07c1.916.833 3.012 2.813 2.51 4.732-.468 1.819-2.225 3.118-4.248 3.114">
</path>
</svg>
<span class="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100">
<span class="absolute inset-[0_0_43.75%_67.71%]">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 34.875 27" class="absolute inset-0 size-full max-w-none">
<path fill="#E87200" d="M23.098 10.125c5.963 2.934 11.777 6.523 11.777 6.523l-6.806 9.977c-3.195-1.085-6.507-1.488-9.694-1.475z">
</path>
<path fill="#FF8300" d="M19.166 22.735C8.952 22.774 0 27 0 27L3.866 0S9.09 1.283 17.894 4.544A66 66 0 0 1 24 7.238z">
</path>
</svg>
</span>
<span class="absolute inset-[65.63%_20.14%_0_11.11%]">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 74.25 16.5" class="absolute inset-0 size-full max-w-none">
<g fill="#fff">
<path d="M21.96 6.468h-2.12a.22.22 0 0 0-.144.052.2.2 0 0 0-.074.13l-1.444 9.592a.2.2 0 0 0 .052.172.22.22 0 0 0 .167.074h2.122c.053 0 .104-.019.144-.053a.2.2 0 0 0 .074-.13l1.441-9.593a.2.2 0 0 0-.051-.17.22.22 0 0 0-.166-.074M27.462 0h-2.14a.23.23 0 0 0-.144.053.21.21 0 0 0-.074.131l-1.931 12.872a.2.2 0 0 0 .052.172.22.22 0 0 0 .167.074h2.091a.23.23 0 0 0 .144-.052.22.22 0 0 0 .074-.13L27.679.25a.2.2 0 0 0-.048-.175.22.22 0 0 0-.17-.076M47.285 3.528a5.83 5.83 0 0 0-4.1 1.218 5.5 5.5 0 0 0-2.075 3.647c-.093.594-.314 1.697-.39 2.222a.2.2 0 0 1-.075.13.23.23 0 0 1-.144.053l-3.552.009a.22.22 0 0 1-.185-.098.21.21 0 0 1-.015-.205c1.985-4.085-1.056-8.098-5.036-8.089h-.771a.23.23 0 0 0-.141.05.2.2 0 0 0-.075.127l-.369 2.094a.14.14 0 0 0 .032.118.15.15 0 0 0 .113.053l1.26.013c2.873 0 4.33 3.323 1.706 5.767a.65.65 0 0 1-.443.178h-1.083l-3.72.01a.23.23 0 0 0-.144.052.2.2 0 0 0-.074.13l-.357 2.035a.2.2 0 0 0 .05.17.22.22 0 0 0 .168.075l4.051-.011H34.3l17.248-.013c.059 0 .116-.021.16-.059a.24.24 0 0 0 .083-.145s.612-3.802.573-3.852c.077-2.912-2.064-5.418-5.078-5.68M43.8 8.458c.307-1.447 1.71-2.61 3.264-2.477 1.67.146 3.024 1.543 2.8 3.156-.05.363-.27 1.446-.27 1.446a.2.2 0 0 1-.073.134.22.22 0 0 1-.145.054l-5.731.016a.23.23 0 0 1-.167-.073.21.21 0 0 1-.052-.17c.105-.668.38-2.065.374-2.087M74.204 9.502a.2.2 0 0 0 0-.092l-.019-.092a5 5 0 0 0-.22-1.077v-.01c-.136-.572-.74-2.689-2.74-3.893-1.576-.951-3.554-1.089-5.88-.412-.811.237-1.87.77-2.857 1.327a.23.23 0 0 1-.238-.01.2.2 0 0 1-.078-.093.2.2 0 0 1-.013-.12l.893-4.742a.23.23 0 0 0-.05-.2A.25.25 0 0 0 62.81 0h-2.114a.25.25 0 0 0-.158.056.24.24 0 0 0-.085.14l-1.86 10.467a.2.2 0 0 1-.076.127.23.23 0 0 1-.142.05h-1.51a.22.22 0 0 1-.167-.074.21.21 0 0 1-.05-.172l.62-3.863a.2.2 0 0 0-.05-.173.22.22 0 0 0-.168-.074h-2.138a.23.23 0 0 0-.144.051.21.21 0 0 0-.075.131l-1.472 9.588a.21.21 0 0 0 .052.171.22.22 0 0 0 .167.075h2.07a.23.23 0 0 0 .142-.052.21.21 0 0 0 .075-.13l.491-2.836a.2.2 0 0 1 .076-.127c.04-.033.09-.05.142-.05h17.442c.054 0 .106-.02.146-.054a.22.22 0 0 0 .073-.134l.113-1.352c.055-.753.053-1.51-.006-2.263m-12.713-.615a.2.2 0 0 1 .09-.131c1.158-.76 3.328-2.132 4.487-2.47 1.59-.464 2.87-.418 3.803.132.988.585 1.409 1.633 1.558 2.118.01.038.044.16.088.347l.108.526q.11.6.149 1.208a.21.21 0 0 1-.062.16.22.22 0 0 1-.16.067H61.386a.23.23 0 0 1-.17-.078.21.21 0 0 1-.046-.176zM12.267 16.5l-7.883-.017a4.8 4.8 0 0 1-2.459-.65 3.94 3.94 0 0 1-1.57-1.728 3.8 3.8 0 0 1-.293-2.287L.998 6.69a.26.26 0 0 1 .097-.152.28.28 0 0 1 .174-.057l2.144.016a.27.27 0 0 1 .2.084.25.25 0 0 1 .064.202l-1.003 5.339c-.042.257-.015.521.08.765.095.245.254.46.461.627a1.85 1.85 0 0 0 1.19.404l7.824.017c.855 0 1.624-.421 1.851-1.176.25-.819-.226-1.63-1.052-1.984L10.35 9.576c-1.543-.657-2.301-2.167-1.887-3.682.406-1.438 1.803-2.421 3.398-2.418l5.278.011a.27.27 0 0 1 .204.082.25.25 0 0 1 .066.205l-.353 2.073a.26.26 0 0 1-.097.151.28.28 0 0 1-.173.057l-4.897-.01c-.312 0-.615.077-.748.336a.68.68 0 0 0 .134.795q.106.104.244.158l2.57 1.1c2.01.857 3.16 2.892 2.634 4.864-.49 1.87-2.334 3.206-4.456 3.202M46.361 2.464h2.04c.055 0 .109-.019.152-.053a.23.23 0 0 0 .083-.135l.406-1.993a.23.23 0 0 0-.05-.193.24.24 0 0 0-.186-.085h-2.04a.24.24 0 0 0-.152.054.23.23 0 0 0-.082.134l-.406 1.994a.23.23 0 0 0 .05.192.24.24 0 0 0 .185.085">
</path>
</g>
</svg>
</span>
</span>
</a>
</div>
<button type="button" class="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F3F4F6] p-2 dark:bg-[#37393B]" aria-label="switch theme">
<span class="relative size-6 shrink-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-full text-gray-500 dark:hidden">
<path fill="currentColor" fill-rule="evenodd" d="M12.21 2.405a.83.83 0 0 1-.008.871 7.008 7.008 0 0 0 8.524 10.227.834.834 0 0 1 1.115.983c-1.11 4.32-5.03 7.514-9.697 7.514-5.53 0-10.011-4.482-10.011-10.011 0-5.292 4.104-9.623 9.304-9.987a.83.83 0 0 1 .773.403m-2.177 1.51a8.343 8.343 0 1 0 9.672 11.605 8.676 8.676 0 0 1-9.672-11.605" clip-rule="evenodd">
</path>
</svg>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 14 14" class="hidden size-full text-white dark:block">
<path fill="currentColor" d="M6.993 1.16a.44.44 0 0 0-.43.444v.875a.438.438 0 1 0 .875 0v-.875a.437.437 0 0 0-.445-.444M3.18 2.743a.438.438 0 0 0-.305.751l.619.619a.438.438 0 0 0 .62-.62l-.62-.618a.44.44 0 0 0-.314-.132m7.627 0a.44.44 0 0 0-.301.132l-.619.619a.438.438 0 1 0 .62.619l.618-.619a.437.437 0 0 0-.318-.751M7 3.792A3.215 3.215 0 0 0 3.792 7 3.215 3.215 0 0 0 7 10.208 3.215 3.215 0 0 0 10.21 7 3.215 3.215 0 0 0 7 3.792m0 .875A2.327 2.327 0 0 1 9.334 7 2.327 2.327 0 0 1 7 9.333 2.327 2.327 0 0 1 4.667 7 2.327 2.327 0 0 1 7 4.667M1.604 6.563a.438.438 0 1 0 0 .875h.875a.438.438 0 1 0 0-.875zm9.917 0a.438.438 0 1 0 0 .875h.875a.438.438 0 1 0 0-.875zM3.795 9.755a.44.44 0 0 0-.301.132l-.619.619a.437.437 0 1 0 .62.619l.618-.619a.437.437 0 0 0-.318-.751m6.397 0a.438.438 0 0 0-.305.751l.619.619a.439.439 0 0 0 .62-.62l-.62-.618a.44.44 0 0 0-.314-.132m-3.199 1.322a.44.44 0 0 0-.43.444v.875a.437.437 0 1 0 .875 0v-.875a.44.44 0 0 0-.445-.444">
</path>
</svg>
</span>
</button>
</div>
<div class="mt-14 overflow-y-auto p-4">
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/">صفحه اصلی</a>
<button type="button" class="text-natural-600 dark:text-dark-natural-0 block w-full cursor-pointer bg-transparent px-2 py-3 text-start">آرشیو اخبار</button>
<div>
<button type="button" class="text-natural-600 dark:text-dark-natural-0 flex w-full cursor-pointer items-center justify-between bg-transparent px-2 py-3 text-base" aria-expanded="false" aria-controls="mobile-submenu-competitions" aria-label="باز کردن زیرمنوی رقابت ها">
<span>رقابت ها</span>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="icon-xs h-4 w-4 transition-transform" aria-hidden="true">
<path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718">
</path>
</svg>
</button>
<div class="grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[0fr]" aria-hidden="true" inert="">
<div class="min-h-0 overflow-hidden">
<ul id="mobile-submenu-competitions" class="bg-natural-20 dark:bg-dark-natural-400 -mx-4 px-4" aria-label="زیرمنوی رقابت ها">
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1007">لیگ برتر انگلیس</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1003">لالیگا اسپانیا</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1005">سری آ ایتالیا</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1009">بوندس لیگا آلمان</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1011">لیگ 1 فرانسه</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1038">لیگ قهرمانان اروپا</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1039">لیگ اروپا</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1028">لیگ برتر ایران</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/491071">لیگ نخبگان آسیا</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1037">لیگ قهرمانان آسیا</a>
</li>
</ul>
</div>
</div>
</div>
<div>
<button type="button" class="text-natural-600 dark:text-dark-natural-0 flex w-full cursor-pointer items-center justify-between bg-transparent px-2 py-3 text-base" aria-expanded="false" aria-controls="mobile-submenu-teams" aria-label="باز کردن زیرمنوی تیم ها">
<span>تیم ها</span>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="icon-xs h-4 w-4 transition-transform" aria-hidden="true">
<path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718">
</path>
</svg>
</button>
<div class="grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[0fr]" aria-hidden="true" inert="">
<div class="min-h-0 overflow-hidden">
<ul id="mobile-submenu-teams" class="bg-natural-20 dark:bg-dark-natural-400 -mx-4 px-4" aria-label="زیرمنوی تیم ها">
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1201">بارسلونا</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1013">رئال مادرید</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1014">اتلتیکو مادرید</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1020">منچسترسیتی</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1019">منچستر یونایتد</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1022">آرسنال</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1026">پاری سن ژرمن</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1016">یوونتوس</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1021">لیورپول</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1024">بایرن مونیخ</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1017">میلان</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1015">اینتر میلان</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1029">استقلال</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1030">پرسپولیس</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1033">تراکتور</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1031">سپاهان</a>
</li>
</ul>
</div>
</div>
</div>
<div>
<button type="button" class="text-natural-600 dark:text-dark-natural-0 flex w-full cursor-pointer items-center justify-between bg-transparent px-2 py-3 text-base" aria-expanded="false" aria-controls="mobile-submenu-players" aria-label="باز کردن زیرمنوی بازیکنان">
<span>بازیکنان</span>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="icon-xs h-4 w-4 transition-transform" aria-hidden="true">
<path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718">
</path>
</svg>
</button>
<div class="grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[0fr]" aria-hidden="true" inert="">
<div class="min-h-0 overflow-hidden">
<ul id="mobile-submenu-players" class="bg-natural-20 dark:bg-dark-natural-400 -mx-4 px-4" aria-label="زیرمنوی بازیکنان">
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/2096">کریستیانو رونالدو</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1826">لیونل مسی</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/222139">لامین یامال</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/190751">کیلیان امباپه</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/143775">ارلینگ هالند</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/97675">وینیسیوس جونیور</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/47615">عثمان دمبله</a>
</li>
</ul>
</div>
</div>
</div>
<div>
<button type="button" class="text-natural-600 dark:text-dark-natural-0 flex w-full cursor-pointer items-center justify-between bg-transparent px-2 py-3 text-base" aria-expanded="false" aria-controls="mobile-submenu-transfers" aria-label="باز کردن زیرمنوی نقل و انتقالات">
<span>نقل و انتقالات</span>
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="icon-xs h-4 w-4 transition-transform" aria-hidden="true">
<path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718">
</path>
</svg>
</button>
<div class="grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[0fr]" aria-hidden="true" inert="">
<div class="min-h-0 overflow-hidden">
<ul id="mobile-submenu-transfers" class="bg-natural-20 dark:bg-dark-natural-400 -mx-4 px-4" aria-label="زیرمنوی نقل و انتقالات">
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/54735">نقل و انتقالات داخلی</a>
</li>
<li>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1157">نقل و انتقالات خارجی</a>
</li>
</ul>
</div>
</div>
</div>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/static/page/taxonomy/1141">ویدیو</a>
<a class="text-natural-600 dark:text-dark-natural-0 block px-2 py-3" href="https://www.tarafdari.com/about-us">درباره طرفداری</a>
</div>
</div>
</div>
</nav>
</header>`;
const footerHTML = `<footer class="flex w-full flex-col items-center gap-6 overflow-clip bg-white px-4 py-8 md:gap-10 md:overflow-visible md:px-20 md:py-12 dark:bg-[#21262E]">
<div class="flex w-full items-center justify-center gap-5" dir="ltr">
<div class="h-px min-w-px flex-1 bg-[#21262E] dark:bg-[#E4E6EB]">
</div>
<a href="https://www.instagram.com/tarafdaricom" target="_blank" rel="noopener noreferrer nofollow" aria-label="instagram" class="relative size-6 shrink-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6 text-[#21262E] dark:text-white">
<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M16 3H8a5 5 0 0 0-5 5v8a5 5 0 0 0 5 5h8a5 5 0 0 0 5-5V8a5 5 0 0 0-5-5">
</path>
<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M12 16.2a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4">
</path>
<path fill="currentColor" stroke="currentColor" d="M17 6.6a.4.4 0 1 1-.001.8.4.4 0 0 1 .002-.8Z">
</path>
</svg>
</a>
<a href="https://telegram.me/tarafdari" target="_blank" rel="noopener noreferrer nofollow" aria-label="telegram" class="relative size-6 shrink-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6 text-[#21262E] dark:text-white">
<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M11 16.5 8.5 15 21 3.974l-4.479 16.552zl-5 2.663L7 15l-4.5-2.653L21 3.974">
</path>
</svg>
</a>
<a href="https://www.youtube.com/@TarafdariPlus" target="_blank" rel="noopener noreferrer nofollow" aria-label="youtube" class="relative size-6 shrink-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6 text-[#21262E] dark:text-white">
<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M17.79 5H6.21C3.886 5 2 7.09 2 9.667v4.666C2 16.911 3.885 19 6.21 19h11.58c2.325 0 4.21-2.09 4.21-4.667V9.667C22 7.089 20.115 5 17.79 5">
</path>
<path fill="currentColor" d="M10 9.859c0-.7.8-1.1 1.4-.7l3.6 2.2c.5.3.5 1.1 0 1.4l-3.6 2.2c-.6.4-1.4 0-1.4-.7z">
</path>
</svg>
</a>
<a href="https://www.linkedin.com/company/طرفداری-tarafdari-com" target="_blank" rel="noopener noreferrer nofollow" aria-label="linkedin" class="relative size-6 shrink-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6 text-[#21262E] dark:text-white">
<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M17 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4">
</path>
<path fill="currentColor" d="m12.428 9.898.07.896q.392-.519.924-.77.531-.267 1.218-.266.784 0 1.288.308.517.294.784.91.266.601.266 1.498v4.816h-1.89v-4.76q0-.672-.294-.966-.28-.308-.924-.308-.448 0-.798.21-.337.196-.532.588v5.236h-1.89V9.898zM9.016 17.29H7.112V9.898h1.904zM7 7.966q0-.42.28-.686.294-.28.784-.28.476 0 .77.28a.88.88 0 0 1 .294.686q0 .42-.294.7-.294.266-.77.266-.49 0-.784-.266-.28-.265-.28-.7">
</path>
</svg>
</a>
<a href="https://x.com/Tarafdaricom" target="_blank" rel="noopener noreferrer nofollow" aria-label="twitter" class="relative size-6 shrink-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6 text-[#21262E] dark:text-white">
<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.274" d="M4.063 3.28h3.64L19 19.711h-3.734l-5.602-8.215zM18.953 2.906 4.016 20.271">
</path>
</svg>
</a>
<a href="https://www.aparat.com/Tarafdari.com" target="_blank" rel="noopener noreferrer nofollow" aria-label="aparat" class="relative size-6 shrink-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6 text-[#21262E] dark:text-white">
<path fill="currentColor" d="M2.838 12.8a9.53 9.53 0 0 0 4.031 6.946l-2.135-.573a3.48 3.48 0 0 1-2.461-4.262zm16.707 6.739a3.48 3.48 0 0 1-4.263 2.46l-2.166-.58a9.53 9.53 0 0 0 7.019-4.08zm.366-14.812a3.48 3.48 0 0 1 2.46 4.263l-.59 2.203a9.53 9.53 0 0 0-4.047-7.049zm-8.402-2.25a9.53 9.53 0 0 0-6.976 3.999l.566-2.114A3.48 3.48 0 0 1 9.362 1.9z">
</path>
<circle cx="12.317" cy="11.942" r="0.85" fill="currentColor" stroke="currentColor" stroke-width="0.446" transform="rotate(15 12.317 11.942)">
</circle>
<circle cx="9.662" cy="7.343" r="1.832" fill="currentColor" stroke="currentColor" stroke-width="1.7" transform="rotate(15 9.662 7.343)">
</circle>
<circle cx="7.718" cy="14.598" r="1.832" fill="currentColor" stroke="currentColor" stroke-width="1.7" transform="rotate(15 7.718 14.598)">
</circle>
<circle cx="16.916" cy="9.287" r="1.832" fill="currentColor" stroke="currentColor" stroke-width="1.7" transform="rotate(15 16.916 9.287)">
</circle>
<circle cx="14.973" cy="16.541" r="1.832" fill="currentColor" stroke="currentColor" stroke-width="1.7" transform="rotate(15 14.973 16.54)">
</circle>
</svg>
</a>
<a href="https://www.tarafdari.com/rss-help" target="_blank" rel="noopener noreferrer nofollow" aria-label="rss" class="relative size-6 shrink-0">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6 text-[#21262E] dark:text-white">
<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M17 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4">
</path>
<path fill="currentColor" d="M7.5 17.9a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8">
</path>
<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M6.5 11.5c4 0 7 3 7 7M6.5 7C13.4 7 18 11.6 18 18.5">
</path>
</svg>
</a>
<div class="h-px min-w-px flex-1 bg-[#21262E] dark:bg-[#E4E6EB]">
</div>
</div>
<div class="flex w-full flex-col items-center justify-center gap-3">
<a class="flex items-center justify-center" aria-label="طرفداری" href="https://www.tarafdari.com/">
<span class="relative flex h-14.5 w-40 shrink-0 items-center justify-center">
<span class="absolute inset-0 dark:opacity-0">
<span class="absolute inset-[84.94%_66.68%_0_0]">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 43.983 7.229" class="absolute inset-0 size-full max-w-none">
<g fill="currentColor">
<path d="M1.93 7.229q-.256 0-.492-.058a1.85 1.85 0 0 1-.822-.439A1.74 1.74 0 0 1 .1 5.908 2.476 2.476 0 0 1 0 5.188q0-.177.018-.36a3.2 3.2 0 0 1 .203-.847 6 6 0 0 1 .235-.543l.815.385a5 5 0 0 0-.18.41 3 3 0 0 0-.117.35 2.3 2.3 0 0 0-.08.608q0 .205.044.382.046.18.138.324l-.004-.004q.138.195.366.317.231.122.492.122h.167q.38 0 .62-.079a.9.9 0 0 0 .376-.223.73.73 0 0 0 .184-.35q.051-.204.051-.456V.046h.891v3.81q0 .111.05.201a.56.56 0 0 0 .327.252.7.7 0 0 0 .213.032h.192v.897H4.81q-.126 0-.213-.01a.65.65 0 0 1-.268-.084 1 1 0 0 1-.109-.086v.166q0 1.998-2.122 2.005z">
</path>
<path d="M6.933 2.063a1.42 1.42 0 0 1 1.054.447q.185.198.282.453.098.256.098.526 0 .151-.018.266a1.182 1.182 0 0 1-.148.392q-.056.087-.127.188l.14.007h.696v.897h-.26a8 8 0 0 1-1.38-.12 4 4 0 0 1-.37-.086q-.33.094-.739.152a7 7 0 0 1-.934.054h-.38v-.897h.38q.098 0 .156.004h.203l.126-.011a1.8 1.8 0 0 1-.231-.4 1.2 1.2 0 0 1-.08-.446q0-.285.12-.544t.325-.453a1.6 1.6 0 0 1 1.087-.429m-.677 1.433q0 .256.18.436.181.18.471.291.138-.053.254-.122a1 1 0 0 0 .2-.155.66.66 0 0 0 .184-.457.4.4 0 0 0-.044-.18.643.643 0 0 0-.315-.299.6.6 0 0 0-.253-.05.8.8 0 0 0-.286.046.6.6 0 0 0-.214.12.5.5 0 0 0-.134.168.5.5 0 0 0-.043.202m1.343-2.265L6.991.62 7.59 0l.624.62zm-1.517.004L5.473.623l.598-.62.623.62z">
</path>
<path d="M12.65 4.342v.897h-.536q-.308 0-.561-.083a1.1 1.1 0 0 1-.427-.245 1.3 1.3 0 0 1-.482.248q-.276.08-.63.08H8.76v-.897h1.253q.22 0 .351-.04a.5.5 0 0 0 .2-.104.27.27 0 0 0 .086-.137q.022-.076.022-.147V2.747h.898v1.141q0 .163.072.256.073.09.163.137a.6.6 0 0 0 .185.054q.09.007.123.007zm-1.228-2.524-.608-.612.601-.62.623.62zm-1.517.004-.608-.612.597-.62.623.62z">
</path>
<path d="M12.5 4.342h.468q.213 0 .344-.036a.5.5 0 0 0 .206-.105.35.35 0 0 0 .102-.173 1 1 0 0 0 .025-.23V2.75h.902v1.03q0 .291.141.425.142.133.445.137a1 1 0 0 0 .13-.022.4.4 0 0 0 .28-.234.65.65 0 0 0 .054-.288V2.75h.898v1.03q0 .296.141.428.142.134.46.134a.6.6 0 0 0 .17-.025.4.4 0 0 0 .156-.09.5.5 0 0 0 .113-.166.7.7 0 0 0 .05-.249V2.75h.902v1.066q.008.278.17.403.163.123.5.123h.355v.896h-.355q-.373 0-.648-.079a1.2 1.2 0 0 1-.475-.266q-.185.168-.434.259a1.5 1.5 0 0 1-.504.086q-.34 0-.597-.083a1.2 1.2 0 0 1-.453-.266q-.188.165-.424.256-.231.09-.47.093h-.026q-.325 0-.58-.086a1.4 1.4 0 0 1-.441-.249q-.424.336-1.137.335H12.5z">
</path>
<path d="M22.06 4.558a1 1 0 0 0 .1-.011.3.3 0 0 0 .146-.08.5.5 0 0 0 .126-.197q.058-.138.058-.382 0-.093-.036-.238a.88.88 0 0 0-.348-.522.6.6 0 0 0-.358-.1.43.43 0 0 0-.308.11 1 1 0 0 0-.203.278q-.08.165-.137.36a3 3 0 0 1-.12.35q.135.075.282.154.152.075.297.137.146.062.272.101.13.04.228.04m-.312-2.424q.38 0 .663.14.285.14.47.379.189.234.28.544.093.309.093.648 0 .375-.065.637a1.5 1.5 0 0 1-.174.436.9.9 0 0 1-.242.27 1 1 0 0 1-.272.147 1 1 0 0 1-.26.062q-.128.014-.218.014a1.6 1.6 0 0 1-.344-.036 2 2 0 0 1-.333-.097 4 4 0 0 1-.348-.152l-.395-.208a1 1 0 0 1-.35.248 1.2 1.2 0 0 1-.435.072h-.446l-.007-.896h.453a.2.2 0 0 0 .137-.047.4.4 0 0 0 .109-.13q.051-.086.09-.205.044-.123.087-.27a7 7 0 0 1 .174-.533q.102-.278.268-.504.17-.227.427-.37.258-.15.638-.149M30.748 5.239h-.1q-.284 0-.544-.054a2 2 0 0 1-.482-.155 1.6 1.6 0 0 1-.395-.274 1.4 1.4 0 0 1-.278-.392 1 1 0 0 1-.225.238 1.4 1.4 0 0 1-.293.169 1.8 1.8 0 0 1-.33.104 2 2 0 0 1-.326.033q-.29 0-.55-.101a1.4 1.4 0 0 1-.453-.285 1.4 1.4 0 0 1-.311-.453 1.5 1.5 0 0 1-.113-.601q0-.39.149-.685a1.7 1.7 0 0 1 .395-.514q.246-.224.565-.378.321-.159.666-.274l-.087-.346.884-.205.659 2.55a.86.86 0 0 0 .188.377q.13.14.282.22.157.075.316.104.162.025.282.025h.101zm-2.23-1.79a.7.7 0 0 0 .01-.24 1 1 0 0 0-.028-.18 3 3 0 0 0-.07-.25l-.086-.298q-.58.184-.88.418a.7.7 0 0 0-.297.572.48.48 0 0 0 .213.41.6.6 0 0 0 .218.098.6.6 0 0 0 .235.014q.271-.04.453-.158a.57.57 0 0 0 .232-.386">
</path>
<path d="m32.699 2.214.029.119q.026.094.054.23.03.134.058.3.033.165.058.334.03.166.043.324.018.159.018.277 0 .371-.123.645-.123.27-.322.446a1.3 1.3 0 0 1-.449.263q-.247.087-.496.087h-.963v-.897h.988q.044 0 .123-.01a.457.457 0 0 0 .308-.23.6.6 0 0 0 .062-.304 3.526 3.526 0 0 0-.047-.436 6 6 0 0 0-.051-.262 9 9 0 0 0-.141-.63zM31.34.767l.652-.655.666.662-.66.655zM35.575 5.238q-.398 0-.684-.05a1.8 1.8 0 0 1-.482-.14.9.9 0 0 1-.315-.246 1.1 1.1 0 0 1-.177-.345 2 2 0 0 1-.084-.447 8 8 0 0 1-.018-.554V.046h.902v3.41q0 .288.018.46.023.174.105.27a.46.46 0 0 0 .257.127q.175.028.478.028z">
</path>
<path d="M38.237 5.231q-.663 0-1.05-.342-.2.184-.442.267a1.5 1.5 0 0 1-.5.082h-.815v-.896h.815a1 1 0 0 0 .123-.014.4.4 0 0 0 .163-.069.5.5 0 0 0 .145-.165.64.64 0 0 0 .061-.306V2.75h.902v1.022q0 .295.137.432.142.133.46.133.044 0 .124-.014a.485.485 0 0 0 .308-.245.65.65 0 0 0 .061-.306V2.751h.898v1.022q0 .295.141.436.146.137.468.137a.487.487 0 0 0 .29-.097.5.5 0 0 0 .137-.173.66.66 0 0 0 .058-.303 3.038 3.038 0 0 0-.047-.425 5 5 0 0 0-.044-.252 11 11 0 0 0-.137-.601l.85-.277.03.115.05.223a7 7 0 0 1 .123.623q.03.162.047.32.02.156.019.274 0 .368-.123.645-.12.273-.316.457-.195.18-.441.27-.247.09-.496.093-.674 0-1.065-.352-.2.182-.442.266-.24.08-.492.08M43.983 5.019a2.6 2.6 0 0 1-.185.892 2 2 0 0 1-.45.677q-.285.282-.69.432-.407.152-.917.152h-.45v-.897h.45q.348 0 .601-.072a.96.96 0 0 0 .417-.23.96.96 0 0 0 .242-.414q.08-.252.08-.616V2.75h.902z">
</path>
</g>
</svg>
</span>
<span class="absolute inset-[2.47%_1.74%_0_35.82%]">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 82.418 46.812" class="absolute inset-0 size-full max-w-none">
<path fill="#E87200" d="M71.083 9.776c5.738 2.833 11.335 6.298 11.335 6.298l-6.55 9.633c-3.076-1.047-6.264-1.437-9.331-1.424z">
</path>
<path fill="#FF8300" d="M67.298 21.951c-9.831.037-18.447 4.118-18.447 4.118L52.57 0s5.03 1.238 13.503 4.388a63 63 0 0 1 5.877 2.6z">
</path>
<path fill="currentColor" d="M20.933 37.052H18.91a.21.21 0 0 0-.207.178l-1.377 9.331a.2.2 0 0 0 .05.167.21.21 0 0 0 .16.072h2.022a.21.21 0 0 0 .208-.18l1.373-9.33a.206.206 0 0 0-.12-.219.2.2 0 0 0-.087-.019M26.178 30.76h-2.04a.21.21 0 0 0-.207.18l-1.84 12.522a.2.2 0 0 0 .048.167.21.21 0 0 0 .16.072h1.993a.21.21 0 0 0 .208-.178l1.886-12.518a.206.206 0 0 0-.118-.226.2.2 0 0 0-.09-.018M45.074 34.193a5.48 5.48 0 0 0-3.91 1.185 5.4 5.4 0 0 0-1.976 3.548c-.089.578-.3 1.65-.373 2.161a.21.21 0 0 1-.207.178l-3.387.009a.21.21 0 0 1-.177-.095.2.2 0 0 1-.014-.2c1.893-3.973-1.006-7.877-4.8-7.868h-.735a.21.21 0 0 0-.206.171l-.351 2.038a.14.14 0 0 0 .078.152.2.2 0 0 0 .06.014l1.2.013c2.74 0 4.129 3.232 1.628 5.61a.6.6 0 0 1-.424.173h-1.032l-3.546.01a.208.208 0 0 0-.208.178l-.34 1.979a.207.207 0 0 0 .208.237l3.862-.01h2.272l16.44-.013a.235.235 0 0 0 .232-.198s.584-3.7.546-3.748c.074-2.832-1.967-5.27-4.84-5.524m-3.323 4.795c.293-1.407 1.63-2.539 3.112-2.408 1.592.142 2.882 1.5 2.669 3.07-.048.353-.258 1.407-.258 1.407a.207.207 0 0 1-.208.182l-5.463.016a.21.21 0 0 1-.209-.237c.1-.65.363-2.008.357-2.03M44.194 33.158h1.944a.23.23 0 0 0 .224-.183l.387-1.939a.225.225 0 0 0-.127-.248.2.2 0 0 0-.097-.022h-1.946a.226.226 0 0 0-.223.183l-.387 1.94a.22.22 0 0 0 .049.186.23.23 0 0 0 .175.083M70.735 40.005a.2.2 0 0 0 0-.09l-.019-.09a5 5 0 0 0-.21-1.047v-.01c-.13-.557-.706-2.616-2.61-3.788-1.504-.924-3.39-1.059-5.607-.4-.773.23-1.783.748-2.723 1.29a.21.21 0 0 1-.314-.216l.852-4.613a.23.23 0 0 0-.05-.195.24.24 0 0 0-.182-.086h-2.015a.24.24 0 0 0-.232.191l-1.772 10.183a.21.21 0 0 1-.208.173h-1.44a.211.211 0 0 1-.202-.151.2.2 0 0 1-.005-.09l.592-3.758a.2.2 0 0 0-.005-.089.2.2 0 0 0-.043-.078.22.22 0 0 0-.16-.073h-2.038a.209.209 0 0 0-.209.178l-1.403 9.327a.216.216 0 0 0 .05.167.21.21 0 0 0 .159.072h1.972a.21.21 0 0 0 .208-.176l.468-2.76a.21.21 0 0 1 .207-.172h16.628a.21.21 0 0 0 .208-.183l.107-1.315a15 15 0 0 0-.005-2.201m-12.12-.599a.2.2 0 0 1 .03-.073.2.2 0 0 1 .056-.055c1.104-.738 3.173-2.073 4.278-2.402 1.516-.452 2.736-.407 3.624.128.943.569 1.343 1.589 1.486 2.06.01.038.042.157.083.338l.103.512q.105.584.143 1.175a.2.2 0 0 1-.014.084.211.211 0 0 1-.198.137h-9.69a.21.21 0 0 1-.162-.076.22.22 0 0 1-.045-.172zM11.694 46.812l-7.515-.016a4.5 4.5 0 0 1-2.343-.633 3.8 3.8 0 0 1-1.497-1.68 3.77 3.77 0 0 1-.28-2.225l.893-4.99a.255.255 0 0 1 .258-.202l2.043.015a.25.25 0 0 1 .243.174q.016.052.009.105l-.956 5.193a1.45 1.45 0 0 0 .516 1.355c.318.26.72.4 1.134.392l7.458.017c.816 0 1.548-.41 1.765-1.144.239-.797-.215-1.586-1.004-1.93l-2.552-1.166c-1.471-.64-2.193-2.108-1.799-3.582.387-1.4 1.719-2.356 3.24-2.352l5.03.01a.25.25 0 0 1 .195.08.25.25 0 0 1 .063.199l-.336 2.017a.256.256 0 0 1-.258.202l-4.667-.01c-.298 0-.587.075-.714.327a.677.677 0 0 0 .36.928l2.451 1.07c1.916.833 3.012 2.813 2.51 4.732-.468 1.819-2.225 3.118-4.248 3.114">
</path>
</svg>
</span>
</span>
<span class="pointer-events-none absolute top-1/2 left-1/2 h-12 w-27 -translate-x-1/2 -translate-y-1/2 overflow-hidden opacity-0 dark:opacity-100">
<span class="absolute inset-[0_0_43.75%_67.71%]">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 34.875 27" class="absolute inset-0 size-full max-w-none">
<path fill="#E87200" d="M23.098 10.125c5.963 2.934 11.777 6.523 11.777 6.523l-6.806 9.977c-3.195-1.085-6.507-1.488-9.694-1.475z">
</path>
<path fill="#FF8300" d="M19.166 22.735C8.952 22.774 0 27 0 27L3.866 0S9.09 1.283 17.894 4.544A66 66 0 0 1 24 7.238z">
</path>
</svg>
</span>
<span class="absolute inset-[65.63%_20.14%_0_11.11%]">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" overflow="visible" preserveAspectRatio="none" style="display:block" viewBox="0 0 74.25 16.5" class="absolute inset-0 size-full max-w-none">
<g fill="#fff">
<path d="M21.96 6.468h-2.12a.22.22 0 0 0-.144.052.2.2 0 0 0-.074.13l-1.444 9.592a.2.2 0 0 0 .052.172.22.22 0 0 0 .167.074h2.122c.053 0 .104-.019.144-.053a.2.2 0 0 0 .074-.13l1.441-9.593a.2.2 0 0 0-.051-.17.22.22 0 0 0-.166-.074M27.462 0h-2.14a.23.23 0 0 0-.144.053.21.21 0 0 0-.074.131l-1.931 12.872a.2.2 0 0 0 .052.172.22.22 0 0 0 .167.074h2.091a.23.23 0 0 0 .144-.052.22.22 0 0 0 .074-.13L27.679.25a.2.2 0 0 0-.048-.175.22.22 0 0 0-.17-.076M47.285 3.528a5.83 5.83 0 0 0-4.1 1.218 5.5 5.5 0 0 0-2.075 3.647c-.093.594-.314 1.697-.39 2.222a.2.2 0 0 1-.075.13.23.23 0 0 1-.144.053l-3.552.009a.22.22 0 0 1-.185-.098.21.21 0 0 1-.015-.205c1.985-4.085-1.056-8.098-5.036-8.089h-.771a.23.23 0 0 0-.141.05.2.2 0 0 0-.075.127l-.369 2.094a.14.14 0 0 0 .032.118.15.15 0 0 0 .113.053l1.26.013c2.873 0 4.33 3.323 1.706 5.767a.65.65 0 0 1-.443.178h-1.083l-3.72.01a.23.23 0 0 0-.144.052.2.2 0 0 0-.074.13l-.357 2.035a.2.2 0 0 0 .05.17.22.22 0 0 0 .168.075l4.051-.011H34.3l17.248-.013c.059 0 .116-.021.16-.059a.24.24 0 0 0 .083-.145s.612-3.802.573-3.852c.077-2.912-2.064-5.418-5.078-5.68M43.8 8.458c.307-1.447 1.71-2.61 3.264-2.477 1.67.146 3.024 1.543 2.8 3.156-.05.363-.27 1.446-.27 1.446a.2.2 0 0 1-.073.134.22.22 0 0 1-.145.054l-5.731.016a.23.23 0 0 1-.167-.073.21.21 0 0 1-.052-.17c.105-.668.38-2.065.374-2.087M74.204 9.502a.2.2 0 0 0 0-.092l-.019-.092a5 5 0 0 0-.22-1.077v-.01c-.136-.572-.74-2.689-2.74-3.893-1.576-.951-3.554-1.089-5.88-.412-.811.237-1.87.77-2.857 1.327a.23.23 0 0 1-.238-.01.2.2 0 0 1-.078-.093.2.2 0 0 1-.013-.12l.893-4.742a.23.23 0 0 0-.05-.2A.25.25 0 0 0 62.81 0h-2.114a.25.25 0 0 0-.158.056.24.24 0 0 0-.085.14l-1.86 10.467a.2.2 0 0 1-.076.127.23.23 0 0 1-.142.05h-1.51a.22.22 0 0 1-.167-.074.21.21 0 0 1-.05-.172l.62-3.863a.2.2 0 0 0-.05-.173.22.22 0 0 0-.168-.074h-2.138a.23.23 0 0 0-.144.051.21.21 0 0 0-.075.131l-1.472 9.588a.21.21 0 0 0 .052.171.22.22 0 0 0 .167.075h2.07a.23.23 0 0 0 .142-.052.21.21 0 0 0 .075-.13l.491-2.836a.2.2 0 0 1 .076-.127c.04-.033.09-.05.142-.05h17.442c.054 0 .106-.02.146-.054a.22.22 0 0 0 .073-.134l.113-1.352c.055-.753.053-1.51-.006-2.263m-12.713-.615a.2.2 0 0 1 .09-.131c1.158-.76 3.328-2.132 4.487-2.47 1.59-.464 2.87-.418 3.803.132.988.585 1.409 1.633 1.558 2.118.01.038.044.16.088.347l.108.526q.11.6.149 1.208a.21.21 0 0 1-.062.16.22.22 0 0 1-.16.067H61.386a.23.23 0 0 1-.17-.078.21.21 0 0 1-.046-.176zM12.267 16.5l-7.883-.017a4.8 4.8 0 0 1-2.459-.65 3.94 3.94 0 0 1-1.57-1.728 3.8 3.8 0 0 1-.293-2.287L.998 6.69a.26.26 0 0 1 .097-.152.28.28 0 0 1 .174-.057l2.144.016a.27.27 0 0 1 .2.084.25.25 0 0 1 .064.202l-1.003 5.339c-.042.257-.015.521.08.765.095.245.254.46.461.627a1.85 1.85 0 0 0 1.19.404l7.824.017c.855 0 1.624-.421 1.851-1.176.25-.819-.226-1.63-1.052-1.984L10.35 9.576c-1.543-.657-2.301-2.167-1.887-3.682.406-1.438 1.803-2.421 3.398-2.418l5.278.011a.27.27 0 0 1 .204.082.25.25 0 0 1 .066.205l-.353 2.073a.26.26 0 0 1-.097.151.28.28 0 0 1-.173.057l-4.897-.01c-.312 0-.615.077-.748.336a.68.68 0 0 0 .134.795q.106.104.244.158l2.57 1.1c2.01.857 3.16 2.892 2.634 4.864-.49 1.87-2.334 3.206-4.456 3.202M46.361 2.464h2.04c.055 0 .109-.019.152-.053a.23.23 0 0 0 .083-.135l.406-1.993a.23.23 0 0 0-.05-.193.24.24 0 0 0-.186-.085h-2.04a.24.24 0 0 0-.152.054.23.23 0 0 0-.082.134l-.406 1.994a.23.23 0 0 0 .05.192.24.24 0 0 0 .185.085">
</path>
</g>
</svg>
</span>
</span>
</span>
</a>
<p class="w-full text-center text-[10px] leading-normal font-medium text-[#65676B] dark:text-[#A5A6A7]">تمام حقوق مادی و معنوی این سایت متعلق به طرفداری است. شما می توانید از سایت طرفداری در صورت پذیرش <a class="text-text-blue-500" href="https://www.tarafdari.com/rules">مرام‌نامه</a> استفاده نمایید.</p>
</div>
<div class="h-px w-full shrink-0 bg-[#21262E] dark:bg-[#E4E6EB]">
</div>
<nav class="hidden w-full flex-wrap items-start justify-center gap-12 py-2 md:flex" aria-label="پیوندهای پایین صفحه">
<div class="flex w-27.75 shrink-0 flex-col items-start gap-3.5">
<p class="w-full text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">همراه با طرفداری</p>
<div class="flex w-full flex-col items-start gap-2">
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/advertising">تبلیغات در طرفداری</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/about-us">درباره ما</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/contact-us">ارتباط با ما</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/rules">مرام‌نامه</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/DMCA">DMCA</a>
</div>
</div>
<div class="flex w-27.75 shrink-0 flex-col items-start gap-3.5">
<p class="w-full text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">سرویس‌ها</p>
<div class="flex w-full flex-col items-start gap-2">
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/node">آرشیو اخبار</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1141">ویدیو</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1157">نقل و انتقالات خارجی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/54735">نقل و انتقالات داخلی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/12114">سایر ورزش ها</a>
</div>
</div>
<div class="flex w-27.75 shrink-0 flex-col items-start gap-3.5">
<p class="w-full text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">تیم‌های داخلی</p>
<div class="flex w-full flex-col items-start gap-2">
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1029">استقلال</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1030">پرسپولیس</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/3346">تراکتورسازی تبریز</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1031">سپاهان اصفهان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1035">فولاد خوزستان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1034">ذوب آهن اصفهان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1032">ملوان بندرانزلی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/162458">نساجی مازندران</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/55367">صنعت نفت آبادان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/262402">آلومینیوم اراک</a>
</div>
</div>
<div class="flex w-27.75 shrink-0 flex-col items-start gap-3.5">
<p class="w-full text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">تیم‌های خارجی</p>
<div class="flex w-full flex-col items-start gap-2">
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1013">رئال مادرید</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1012">بارسلونا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1016">یوونتوس</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1019">منچستریونایتد</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1023">چلسی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1020">منچسترسیتی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1017">میلان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1015">اینتر</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1021">لیورپول</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1022">آرسنال</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1024">بایرن مونیخ</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1025">دورتموند</a>
</div>
</div>
<div class="flex w-27.75 shrink-0 flex-col items-start gap-3.5">
<p class="w-full text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">رقابت‌ها</p>
<div class="flex w-full flex-col items-start gap-2">
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1007">لیگ برتر انگلیس</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1003">لالیگا اسپانیا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1005">سری آ ایتالیا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1009">بوندس لیگا آلمان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1011">لیگ یک فرانسه</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1038">لیگ قهرمانان اروپا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1039">لیگ اروپا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1028">لیگ برتر ایران</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/491071">لیگ نخبگان آسیا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1037">لیگ قهرمانان آسیا</a>
</div>
</div>
<div class="flex w-27.75 shrink-0 flex-col items-start gap-3.5">
<p class="w-full text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">سایر</p>
<div class="flex w-full flex-col items-start gap-2">
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/339105">جام جهانی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/48893">المپیک</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/191583">جام ملت‌های آسیا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/8642">رنکینگ فیفا</a>
</div>
</div>
</nav>
<nav class="flex w-full flex-col gap-6 whitespace-nowrap md:hidden" aria-label="پیوندهای پایین صفحه">
<div class="flex w-full items-start gap-4">
<div class="flex min-w-px flex-[1_0_0] flex-col items-start gap-2.5">
<p class="text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">همراه با طرفداری</p>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/advertising">تبلیغات در طرفداری</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/about-us">درباره ما</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/contact-us">ارتباط با ما</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/rules">مرام‌نامه</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/DMCA">DMCA</a>
</div>
<div class="flex min-w-px flex-[1_0_0] flex-col items-start gap-2.5">
<p class="text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">سرویس‌ها</p>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/node">آرشیو اخبار</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1141">ویدیو</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1157">نقل و انتقالات خارجی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/54735">نقل و انتقالات داخلی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/12114">سایر ورزش ها</a>
</div>
</div>
<div class="flex w-full items-start gap-4">
<div class="flex min-w-px flex-[1_0_0] flex-col items-start gap-2.5">
<p class="text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">تیم‌های داخلی</p>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1029">استقلال</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1030">پرسپولیس</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/3346">تراکتورسازی تبریز</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1031">سپاهان اصفهان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1035">فولاد خوزستان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1034">ذوب آهن اصفهان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1032">ملوان بندرانزلی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/162458">نساجی مازندران</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/55367">صنعت نفت آبادان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/262402">آلومینیوم اراک</a>
</div>
<div class="flex min-w-px flex-[1_0_0] flex-col items-start gap-2.5">
<p class="text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">تیم‌های خارجی</p>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1013">رئال مادرید</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1012">بارسلونا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1016">یوونتوس</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1019">منچستریونایتد</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1023">چلسی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1020">منچسترسیتی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1017">میلان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1015">اینتر</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1021">لیورپول</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1022">آرسنال</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1024">بایرن مونیخ</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1025">دورتموند</a>
</div>
</div>
<div class="flex w-full items-start gap-4">
<div class="flex min-w-px flex-[1_0_0] flex-col items-start gap-2.5">
<p class="text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">رقابت‌ها</p>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1007">لیگ برتر انگلیس</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1003">لالیگا اسپانیا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1005">سری آ ایتالیا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1009">بوندس لیگا آلمان</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1011">لیگ یک فرانسه</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1038">لیگ قهرمانان اروپا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1039">لیگ اروپا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1028">لیگ برتر ایران</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/491071">لیگ نخبگان آسیا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/1037">لیگ قهرمانان آسیا</a>
</div>
<div class="flex min-w-px flex-[1_0_0] flex-col items-start gap-2.5">
<p class="text-base leading-none font-bold text-[#21262E] dark:text-[#E4E6EB]">سایر</p>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/339105">جام جهانی</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/48893">المپیک</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/191583">جام ملت‌های آسیا</a>
<a class="text-[11px] leading-none font-normal whitespace-nowrap text-[#65676B] dark:text-[#A5A6A7]" href="https://www.tarafdari.com/static/page/taxonomy/8642">رنکینگ فیفا</a>
</div>
</div>
</nav>
<div class="h-px w-full shrink-0 bg-[#21262E] dark:bg-[#E4E6EB]">
</div>
<div class="flex w-full flex-col items-center gap-3 pt-2">
<p class="w-full text-center text-[13.5px] leading-none font-semibold text-[#21262E] dark:text-[#E4E6EB]">طرفداری | رسانه مستقل و بزرگ‌ترین شبکه اجتماعی ورزشی</p>
<div class="w-full text-right text-[11px] leading-normal font-normal text-[#65676B] dark:text-[#A5A6A7]">
<p>طرفداری: قلب تپنده‌ی دنیای ورزش در ایران</p>
<p>طرفداری یکی از محبوب‌ترین و بزرگ‌ترین وب‌سایت‌های ورزشی فارسی‌زبان است که از سال ۱۳۹۱ فعالیت خود را آغاز کرده است. این پلتفرم جامع، برای همه علاقه‌مندان به ورزش، اخبار و تحلیل‌های داغ ورزشی را در زمینه‌های مختلفی همچون فوتبال، والیبال، بسکتبال، کشتی و سایر رشته‌های ورزشی پوشش می‌دهد.</p>
</div>
</div>
</footer>`;
const navHTML = `<nav aria-label="منوی پایین" class="fixed inset-x-0 bottom-0 z-40 h-15 border-t border-[#E4E6EB] bg-white shadow-[0_48px_0_0_#fff] md:hidden dark:border-[#37393B] dark:bg-[#21262E] dark:shadow-[0_48px_0_0_#21262E]">
<ul class="flex h-full items-center justify-between px-3">
<li class="flex min-w-0 flex-1">
<a class="flex h-14 w-full min-w-0 flex-col items-center gap-0.5 px-1 py-2 text-[#21262E] dark:text-white" href="https://www.tarafdari.com/">
<span class="relative flex size-6 shrink-0 items-center justify-center">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6" aria-hidden="true">
<rect width="7.3" height="7.3" x="12.85" y="14.85" fill="none" stroke="currentColor" stroke-width="1.7" rx="1.15">
</rect>
<rect width="7.3" height="7.3" x="2.85" y="14.85" fill="none" stroke="currentColor" stroke-width="1.7" rx="1.15">
</rect>
<rect width="7.3" height="7.3" x="2.85" y="4.85" fill="none" stroke="currentColor" stroke-width="1.7" rx="1.15">
</rect>
<rect width="7.3" height="7.3" x="17.364" y="2.202" fill="none" stroke="currentColor" stroke-width="1.7" rx="1.15" transform="rotate(45 17.364 2.202)">
</rect>
</svg>
</span>
<span class="text-center text-[10px] leading-none font-medium whitespace-nowrap">صفحه اصلی</span>
</a>
</li>
<li class="flex min-w-0 flex-1">
<a class="flex h-14 w-full min-w-0 flex-col items-center gap-0.5 px-1 py-2 text-[#E87200] dark:text-[#FF8300]" aria-current="page" href="https://www.tarafdari.com/live">
<span class="relative flex size-6 shrink-0 items-center justify-center">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6" aria-hidden="true">
<path fill="currentColor" d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2M8.624 4.197l2.876 2.06V8.26l-3.06 2.192-2.033-.678-1.025-3.11a8.5 8.5 0 0 1 3.242-2.468m6.752 0a8.5 8.5 0 0 1 3.242 2.468l-1.025 3.11-2.033.678-3.06-2.192V6.257zm2.57 6.514 2.528 1.81a8.45 8.45 0 0 1-1.263 3.97l-3.305-.02-1.179-1.504 1.18-3.575zm-11.892 0 2.04.682 1.195 3.62-1.14 1.458-3.36.02a8.45 8.45 0 0 1-1.263-3.968zm4.061 4.87h3.823l1.124 1.435-1.13 3.257A8.5 8.5 0 0 1 12 20.5c-.686 0-1.349-.09-1.987-.242l-1.094-3.15z">
</path>
</svg>
</span>
<span class="text-center text-[10px] leading-none font-medium whitespace-nowrap">نتایج زنده</span>
</a>
</li>
<li class="flex min-w-0 flex-1">
<button type="button" class="flex h-14 w-full min-w-0 flex-col items-center gap-0.5 px-1 py-2 text-[#21262E] dark:text-white bg-transparent">
<span class="relative flex size-6 shrink-0 items-center justify-center">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6" aria-hidden="true">
<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M15 3H9a6 6 0 0 0-6 6v6a6 6 0 0 0 6 6h6a6 6 0 0 0 6-6V9a6 6 0 0 0-6-6M12 7.8v8.4M7.8 12h8.4">
</path>
</svg>
</span>
<span class="text-center text-[10px] leading-none font-medium whitespace-nowrap">ارسال مطلب</span>
</button>
</li>
<li class="flex min-w-0 flex-1">
<a class="flex h-14 w-full min-w-0 flex-col items-center gap-0.5 px-1 py-2 text-[#21262E] dark:text-white" href="https://www.tarafdari.com/user-post">
<span class="relative flex size-6 shrink-0 items-center justify-center">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6" aria-hidden="true">
<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M9 11.3a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6M2.5 20c0-3.314 2.91-6 6.5-6s6.5 2.686 6.5 6M15 6.2c1.5.4 2.6 1.7 2.6 3.3 0 1.5-1 2.7-2.3 3.2M18 14.3c2 .7 3.5 2.6 3.5 4.9">
</path>
</svg>
</span>
<span class="text-center text-[10px] leading-none font-medium whitespace-nowrap">کاربران</span>
</a>
</li>
<li class="flex min-w-0 flex-1">
<button type="button" class="flex h-14 w-full min-w-0 flex-col items-center gap-0.5 px-1 py-2 text-[#21262E] dark:text-white bg-transparent">
<span class="relative flex size-6 shrink-0 items-center justify-center">
<span class="relative inline-flex size-6 shrink-0 items-center justify-center">
<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" class="size-6" aria-hidden="true">
<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M12 3.8c-3 0-5.1 2.3-5.1 5.6v3.1c0 .7-.2 1.3-.6 1.9l-1.2 1.8c-.4.6-.1 1.5.7 1.5h12.4c.8 0 1.1-.9.7-1.5l-1.2-1.8c-.4-.6-.6-1.2-.6-1.9V9.4c0-3.3-2.1-5.6-5.1-5.6M9.6 19.2a2.4 2.4 0 0 0 4.8 0">
</path>
</svg>
</span>
</span>
<span class="text-center text-[10px] leading-none font-medium whitespace-nowrap">اعلان ها</span>
</button>
</li>
</ul>
</nav>`;
export function installShell(toggle) {
 const root=document.getElementById('root')
 root.insertAdjacentHTML('beforebegin',headerHTML)
 root.insertAdjacentHTML('afterend',footerHTML+navHTML)
 const header=root.previousElementSibling, footer=root.nextElementSibling, nav=footer.nextElementSibling
 const panels=new Map()
 for(const b of header.querySelectorAll('button[aria-controls]')){
  const id=b.getAttribute('aria-controls'), node=document.getElementById(id)
  if(!node)continue
  const p=id==='mobile-main-menu'?node:node.closest('[inert]')
  if(p)panels.set(b,p)
 }
 function show(b,v){
  const p=panels.get(b)
  p.inert=!v;p.toggleAttribute('data-open',v);p.setAttribute('aria-hidden',String(!v));b.setAttribute('aria-expanded',String(v))
 }
 function close(){for(const b of panels.keys())show(b,false)}
 function click(e){
  const b=e.target.closest('button'),label=b?.getAttribute('aria-label')
  if(label==='switch theme')return toggle()
  if(panels.has(b)){
   const v=b.getAttribute('aria-expanded')!=='true'
   for(const [other,p] of panels)if(!p.contains(b))show(other,false)
   show(b,v);return
  }
  if(label==='بستن'||!e.target.closest('#mobile-main-menu'))close()
  const a=e.target.closest('a')
  if(a?.pathname==='/live'){e.preventDefault();window.scrollTo(0,0)}
  if(label==='آرشیو اخبار')window.open('https://www.tarafdari.com/archive','_blank','noopener')
 }
 const key=e=>{if(e.key==='Escape')close()}
 document.addEventListener('click',click);document.addEventListener('keydown',key)
 return ()=>{header.remove();footer.remove();nav.remove();document.removeEventListener('click',click);document.removeEventListener('keydown',key)}
}
