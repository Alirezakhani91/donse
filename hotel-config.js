/* اطلاعات واقعی را پس از تایید اقامتگاه وارد کنید. هیچ رمز، توکن یا اطلاعات رزرو در این فایل قرار ندهید؛ فایل عمومی است. */
window.DONSE_HOTEL = {
  name: "گیل‌خاتون",
  // مختصات همان نسخه V19؛ پیش از استفاده واقعی با میزبان تطبیق داده شود.
  latitude: 37.18282,
  longitude: 49.67972,
  address: "",
  phone: "",          // مثال ساختار: +98... (شماره واقعی)
  whatsapp: "",       // شماره بین‌المللی فقط ارقام، بدون +
  checkIn: "",
  checkOut: "",
  parking: "",
  lateArrival: "",
  arrivalGuide: [],    // [{title:"...",text:"...",image:"./images/entrance.jpg"}]
  gallery: [],         // [{title:"...",image:"./images/hotel.jpg",text:"..."}]
  about: "",
  menuUrl: "",        // لینک منوی واقعی (HTTPS یا مسیر نسبی)
  // API رایگان Open-Meteo فقط برای آزمایش غیرتجاری؛ قبل از بهره‌برداری تجاری خاموش یا جایگزین شود.
  weatherDemoEnabled: true
};
