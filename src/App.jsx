import React, { useState, useMemo } from 'react';
import { 
  ShoppingBag, Phone, MapPin, Clock, Plus, Minus, Trash2, 
  Send, X, Check, Search, ChevronRight, MessageSquare, Utensils,
  Award, Sparkles, Navigation, Info, Menu as MenuIcon
} from 'lucide-react';

// Full Restaurant Menu Data
const RESTAURANT_DATA = {
  name: "مطعم مدينتي - تعز",
  tagline: "مفتوح 24 ساعة | طعم تعزي أصيل لا يُنسى",
  location: "مدينة تعز - جولة حوض الأشراف",
  googleMapsUrl: "https://maps.app.goo.gl/9qHeHWdwX73XmyfP7",
  facebookUrl: "https://www.facebook.com/p/%D9%85%D8%B7%D8%B9%D9%85-%D9%85%D8%AF%D9%8A%D9%86%D8%AA%D9%8A-%D8%AA%D8%B9%D8%B2-61575544288708/",
  phones: [
    { provider: "يمن موبايل", number: "736520627", raw: "736520627" },
    { provider: "يو (YOU)", number: "736520627", raw: "736520627" }
  ],
  whatsappNumber: "967736520627",
  deliveryPolicy: {
    free: "المناطق القريبة (حوض الأشراف ومحيطها المباشر)",
    halfPrice: "كافة أحياء مدينة تعز الأخرى (شارع جمال، المسبح، المغتربين...)"
  }
};

const CATEGORIES = [
  { id: 'all', name: 'الكل', icon: '🍽️' },
  { id: 'breakfast', name: 'الفطور والشعبي', icon: '🍳' },
  { id: 'lunch', name: 'الغداء والأرز', icon: '🍗' },
  { id: 'grill', name: 'المشويات والشرقي', icon: '🍢' },
  { id: 'fast_food', name: 'الوجبات السريعة', icon: '🍔' },
  { id: 'appetizers', name: 'المقبلات والسلطات', icon: '🥗' },
  { id: 'desserts', name: 'السينابون والحلي', icon: '🥮' },
  { id: 'drinks', name: 'العصائر والمشروبات', icon: '🍹' }
];

const MENU_ITEMS = [
  // Breakfast
  { id: 101, category: 'breakfast', name: 'كبدة غنمي طازجة (سادة/بالجبن)', price: 3000, desc: 'كبدة طازجة تُطبخ حارة في مقالي الفخار مع البصل والطماطم والجبن', badge: 'الأكثر طلباً' },
  { id: 102, category: 'breakfast', name: 'بيض لحسة تعزية', price: 1600, desc: 'بيض مقلي ممزوج مع الجبن السائل والبهارات المحلية' },
  { id: 103, category: 'breakfast', name: 'بيض عيون / مقلي سادة', price: 900, desc: 'بيض محضر على الطريقة التقليدية' },
  { id: 104, category: 'breakfast', name: 'فاصوليا فخار حامية', price: 1300, desc: 'فاصوليا مطبوخة في الفخار البلدي مع الكشنة' },
  { id: 105, category: 'breakfast', name: 'فول مدرة بلدي', price: 1300, desc: 'فول مدمس مهروس مع زيت الزيتون أو السمن والبهارات' },
  { id: 106, category: 'breakfast', name: 'عصيد بالمرق الحامض / الوزف', price: 1800, desc: 'طبق عصيد يمني تقليدي ساخن يُقدم مع المرق الحامض والوزف المميز', badge: 'جديد' },
  { id: 107, category: 'breakfast', name: 'فتة مرق تعزية', price: 2000, desc: 'فتة خبز ملوح مع مرق اللحم البلدي المركز' },

  // Lunch & Mandi
  { id: 201, category: 'lunch', name: 'نصف حبة دجاج مندي / مظبي مع الأرز', price: 3800, desc: 'دجاج محمر على الجمر أو الحفرة مع أرز المندي والسحاوق والجلجلان', badge: 'طبق اليوم' },
  { id: 202, category: 'lunch', name: 'حبة دجاج كاملة (مندي / مظبي) مع الأرز', price: 7500, desc: 'دجاج كامل طري ومقرمش يقدم مع كمية مضاعفة من أرز المندي' },
  { id: 203, category: 'lunch', name: 'دجاج مسلوق بلدي مع المرق والأرز', price: 4800, desc: 'دجاج بلدي مطبوخ بالبهارات اليمنية مع صحن مرق دافئ' },
  { id: 204, category: 'lunch', name: 'نفر لحم بلدي (مندي / حنيذ)', price: 8500, desc: 'قطع لحم طازجة وطرية مطبوخة على الطريقة اليمنية الأصلية', badge: 'مميز' },
  { id: 205, category: 'lunch', name: 'وجبة لحم الحاشي البلدي (طبق الخميس الخاص)', price: 9000, desc: 'طبق حصري وخاص بمطعم مدينتي يُقدم كل خميس بخلطة بهارات فريدة', badge: 'طبق الخميس' },
  { id: 206, category: 'lunch', name: 'صحن أرز مندي / برياني سادة', price: 1300, desc: 'أرز مندي أو برياني معطر بالهيل والزعفران' },

  // Grill
  { id: 301, category: 'grill', name: 'نفر كباب لحم بلدي', price: 5000, desc: 'أصياخ كباب لحم مفروم طازج ومتبل مشوي على الفحم' },
  { id: 302, category: 'grill', name: 'نفر شيش طاووق دجاج', price: 4400, desc: 'قطع دجاج متبلة بالزبادي والبهارات ومشوية بحرفية' },
  { id: 303, category: 'grill', name: 'مشكل مشاوي مدينتي', price: 6800, desc: 'تشكيلة فاخرة من الكباب والشيش طاووق والأوصال مع البطاطس' },
  { id: 304, category: 'grill', name: 'أجنحة دجاج مشوية على الفحم', price: 3200, desc: 'أجنحة دجاج مقرمشة ومتبلة بصلصة الثوم والأعشاب' },

  // Fast Food
  { id: 401, category: 'fast_food', name: 'وجبة دجاج بروست (4 قطع)', price: 4800, desc: '4 قطع دجاج مقرمشة مع بطاطس مقلية، ثومية، وخبز' },
  { id: 402, category: 'fast_food', name: 'وجبة شاورما عربي مقطع', price: 2800, desc: 'شاورما دجاج ملفوفة ومقطعة مع البطاطس والمقبلات' },
  { id: 403, category: 'fast_food', name: 'ساندوتش زنجر حار super', price: 1800, desc: 'صدر دجاج مقرمش حار مع الجبن والخس والصلصة الخاصة' },
  { id: 404, category: 'fast_food', name: 'برجر لحم / دجاج بالجبن', price: 2100, desc: 'شريحة برجر طازجة مع جبن الشيدر والبطاطس' },

  // Appetizers
  { id: 501, category: 'appetizers', name: 'صحن مقبلات مشكل فاخر', price: 1800, desc: 'حمص، متبل، بابا غنوج، وثومية مع خبز طازج' },
  { id: 502, category: 'appetizers', name: 'صحن حمص ناعم', price: 900, desc: 'حمص بطحينة وزيت زيتون بكر' },
  { id: 503, category: 'appetizers', name: 'سلطة يونانية / فتوش', price: 1100, desc: 'خضار طازجة مع خبز محموص ودبس الرمان' },
  { id: 504, category: 'appetizers', name: 'سحاوق بالجبن البلدي', price: 600, desc: 'شطة يمنية بالبندورة والفلفل والجبن البلدي التعزي' },

  // Desserts
  { id: 601, category: 'desserts', name: 'سينابون مدينتي الرهيب', price: 1800, desc: 'لفافة القرفة الطرية المغطاة بالصوص الأبيض والجوز', badge: 'الأكثر شهرة' },
  { id: 602, category: 'desserts', name: 'فتة ملكي بالمووز والقشطة والعسل', price: 3000, desc: 'فتة تمر وموز مع قشطة بلدي، عسل طبيعي، ومكسرات' },

  // Drinks
  { id: 701, category: 'drinks', name: 'جالون عصير عوّاصي طبيعي (عائلي)', price: 4500, desc: 'جالون عصير مشكل طازج كافي للعائلة' },
  { id: 702, category: 'drinks', name: 'كأس عصير طبيعي (مانجو/جوافة/ليمون نعناع)', price: 1200, desc: 'عصير طبيعي طازج بدون ألوان صناعية' },
  { id: 703, category: 'drinks', name: 'شاي عدني ملبن (كوب)', price: 350, desc: 'شاي عدني مخدر بالحليب والهيل والقرنفل' },
  { id: 704, category: 'drinks', name: 'مشروبات غازية / مياه معدنية', price: 500, desc: 'بارد ومنعش' }
];

const TAIZZ_NEIGHBORHOODS = [
  "حوض الأشراف (قريب - توصيل مجاني)",
  "شارع جمال",
  "منطقة المسبح",
  "شارع المغتربين",
  "حي الثورة",
  "جولة العواضي",
  "باب موسى",
  "شارع التحرير الأسفل",
  "حي العسكري",
  "عنوان آخر داخل تعز"
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderType, setOrderType] = useState('delivery'); // 'delivery' or 'pickup'
  
  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(TAIZZ_NEIGHBORHOODS[0]);
  const [customAddress, setCustomAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  // Filter items based on category and search
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Cart operations
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (itemId, delta) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === itemId) {
          const newQty = item.qty + delta;
          return newQty > 0 ? { ...item, qty: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }, [cart]);

  const totalCartItemsCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }, [cart]);

  // Format and send order to WhatsApp
  const handleSendWhatsAppOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim()) {
      alert('يرجى ملء الاسم ورقم الهاتف لإتمام الطلب.');
      return;
    }

    const itemsText = cart.map((item, idx) => 
      `  ${idx + 1}. *${item.name}* (العدد: ${item.qty}) - ${(item.price * item.qty).toLocaleString()} YER`
    ).join('\n');

    const locationInfo = orderType === 'delivery' 
      ? `🛵 *نوع الطلب:* توصيل منزلي\n📍 *المنطقة:* ${selectedNeighborhood} ${customAddress ? `(${customAddress})` : ''}`
      : `🛍️ *نوع الطلب:* استلام سفري من المطعم (حوض الأشراف)`;

    const text = `*طلب جديد من موقع مطعم مدينتي - تعز* 🍽️\n` +
      `----------------------------------------\n` +
      `👤 *اسم الزبون:* ${customerName}\n` +
      `📞 *رقم الهاتف:* ${customerPhone}\n` +
      `${locationInfo}\n` +
      `----------------------------------------\n` +
      `📋 *الأطباق المطلوبة:*\n${itemsText}\n` +
      `----------------------------------------\n` +
      `💰 *إجمالي المجموع:* *${cartTotal.toLocaleString()} ريال يمني*\n` +
      `${orderNotes ? `📝 *ملاحظات خاصة:* ${orderNotes}\n` : ''}` +
      `----------------------------------------\n` +
      `✨ تم الإرسال من الموقع الإلكتروني للمطعم`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${RESTAURANT_DATA.whatsappNumber}?text=${encodedText}`;

    window.open(whatsappUrl, '_blank');
    setShowOrderSuccess(true);
    setTimeout(() => {
      setShowOrderSuccess(false);
      setCart([]);
      setIsCartOpen(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans dir-rtl" dir="rtl">
      
      {/* Top Announcement Bar */}
      <div className="bg-amber-600 text-amber-50 text-xs md:text-sm py-1.5 px-4 text-center font-medium shadow-inner flex justify-center items-center gap-2">
        <Sparkles className="w-4 h-4 animate-pulse text-amber-200" />
        <span>خدمة التوصيل المباشر: <b>مجاني</b> للمناطق القريبة من حوض الأشراف • <b>بنصف القيمة</b> لبقية أحياء تعز</span>
      </div>

      {/* Main Header */}
      <header className="bg-gradient-to-r from-amber-900 via-amber-800 to-amber-950 text-white sticky top-0 z-30 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          
          {/* Logo & Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-tr from-amber-500 to-amber-400 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-md border border-amber-300/30">
              م
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-2xl font-black tracking-tight">{RESTAURANT_DATA.name}</h1>
                <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                  24 ساعة
                </span>
              </div>
              <p className="text-xs text-amber-200/90 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-amber-400" />
                {RESTAURANT_DATA.location}
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2">
            
            {/* Phone Calls Menu (Desktop) */}
            <div className="hidden md:flex items-center gap-2">
              <a 
                href={`tel:${RESTAURANT_DATA.phones[0].raw}`}
                className="bg-amber-700/60 hover:bg-amber-700 text-amber-100 text-xs font-bold px-3 py-2 rounded-xl border border-amber-500/30 transition flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>{RESTAURANT_DATA.phones[0].number}</span>
              </a>
            </div>

            {/* Google Maps Link */}
            <a 
              href={RESTAURANT_DATA.googleMapsUrl}
              target="_blank" 
              rel="noreferrer"
              className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 text-xs px-2.5 py-2 rounded-xl border border-amber-400/20 flex items-center gap-1.5 transition"
              title="موقعنا على الخريطة"
            >
              <Navigation className="w-4 h-4 text-amber-300" />
              <span className="hidden sm:inline font-bold">الموقع</span>
            </a>

            {/* Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-3.5 py-2 rounded-xl transition shadow-md flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline">السلة</span>
              {totalCartItemsCount > 0 && (
                <span className="bg-slate-950 text-amber-400 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {totalCartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Special Offer Banner */}
      <section className="max-w-6xl mx-auto px-4 pt-4 pb-2">
        <div className="relative overflow-hidden bg-gradient-to-r from-amber-700 via-amber-600 to-orange-600 rounded-3xl p-5 md:p-7 text-white shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1 bg-amber-950/40 text-amber-200 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-amber-400/30">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              طبق يوم الخميس الحصري والخاص
            </span>
            <h2 className="text-2xl md:text-3xl font-black mb-2">
              وجبة لحم الحاشي البلدي الفاخر 🥩
            </h2>
            <p className="text-amber-100 text-xs md:text-sm mb-4 leading-relaxed">
              مطبوخ طازجاً ببهارات مدينتي الخاصة مع أرز المندي العطري والمرق البلدي الساخن. اطلبه الآن ليصلك حاراً ومباشرةً!
            </p>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  addToCart(MENU_ITEMS.find(i => i.id === 205));
                  setIsCartOpen(true);
                }}
                className="bg-white hover:bg-amber-50 text-amber-900 font-extrabold px-5 py-2.5 rounded-xl text-xs md:text-sm shadow-md transition flex items-center gap-2"
              >
                <span>إضافة للطلب الآن (9,000 YER)</span>
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="absolute left-[-20px] bottom-[-20px] opacity-10 md:opacity-20 pointer-events-none">
            <Utensils className="w-64 h-64 text-white" />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-4">

        {/* Search & Contact Bar */}
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between mb-5">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="ابحث عن طبقك المفضل (كبدة، لحم حاشي، سينابون...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-2xl py-2.5 pr-10 pl-4 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
          </div>

          {/* Quick Phones on Mobile */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 text-xs">
            <span className="text-slate-500 font-bold whitespace-nowrap text-[11px]">اتصال سريع:</span>
            {RESTAURANT_DATA.phones.map((p, idx) => (
              <a
                key={idx}
                href={`tel:${p.raw}`}
                className="bg-white hover:bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl border border-slate-200 font-bold whitespace-nowrap shadow-sm flex items-center gap-1.5"
              >
                <Phone className="w-3 h-3 text-emerald-600" />
                <span>{p.provider}: {p.number}</span>
              </a>
            ))}
          </div>

        </div>

        {/* Category Filters Bar */}
        <div className="sticky top-[61px] z-20 bg-slate-50/95 backdrop-blur-md py-2 -mx-4 px-4 mb-6 border-b border-slate-200/60 overflow-x-auto scrollbar-none flex items-center gap-2">
          {CATEGORIES.map(cat => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-2xl text-xs md:text-sm font-extrabold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 shadow-sm ${
                  isActive
                    ? 'bg-amber-600 text-white shadow-amber-600/20 scale-105'
                    : 'bg-white text-slate-700 hover:bg-amber-50 hover:text-amber-800 border border-slate-200'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 my-4 shadow-sm">
            <Utensils className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-700 text-base mb-1">لم نجد أي طبق يطابق بحثك</h3>
            <p className="text-xs text-slate-400">جرب البحث بكلمات أخرى أو تصفح الأقسام</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map(item => {
              const inCartItem = cart.find(i => i.id === item.id);
              return (
                <div 
                  key={item.id}
                  className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group"
                >
                  <div>
                    {/* Badge if available */}
                    {item.badge && (
                      <span className="inline-block bg-amber-100 text-amber-800 text-[10px] font-black px-2.5 py-0.5 rounded-full mb-2">
                        {item.badge}
                      </span>
                    )}
                    <h3 className="font-black text-slate-800 text-sm md:text-base leading-snug mb-1">
                      {item.name}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed mb-3">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-2">
                    <div>
                      <span className="text-amber-600 font-black text-base md:text-lg">
                        {item.price.toLocaleString()}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 mr-1">ريال</span>
                    </div>

                    {inCartItem ? (
                      <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 p-1 rounded-xl">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="w-7 h-7 bg-white text-amber-800 rounded-lg font-bold text-xs flex items-center justify-center shadow-sm hover:bg-amber-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-black text-xs px-1 text-amber-900">{inCartItem.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="w-7 h-7 bg-amber-600 text-white rounded-lg font-bold text-xs flex items-center justify-center shadow-sm hover:bg-amber-700"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(item)}
                        className="bg-amber-50 hover:bg-amber-600 text-amber-800 hover:text-white font-extrabold text-xs px-3.5 py-2 rounded-xl transition flex items-center gap-1 border border-amber-200/80"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>إضافة للطلب</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </main>

      {/* Floating Bottom Cart Bar (Mobile) */}
      {cart.length > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-2xl p-3.5 shadow-2xl flex items-center justify-between border border-amber-400/30"
          >
            <div className="flex items-center gap-3">
              <div className="bg-amber-950/40 text-amber-300 font-black text-xs w-7 h-7 rounded-xl flex items-center justify-center">
                {totalCartItemsCount}
              </div>
              <div className="text-right">
                <span className="text-[10px] text-amber-200 block leading-none">إجمالي السلة المقدر:</span>
                <span className="font-black text-base">{cartTotal.toLocaleString()} YER</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold bg-white text-amber-900 px-3 py-1.5 rounded-xl shadow-sm">
              <span>عرض الطلب</span>
              <ChevronRight className="w-4 h-4 rotate-180" />
            </div>
          </button>
        </div>
      )}

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-left duration-300">
            
            {/* Drawer Header */}
            <div className="bg-amber-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h2 className="font-extrabold text-base">سلة الأطباق المختارة</h2>
                <span className="bg-amber-800 text-amber-200 text-xs px-2 py-0.5 rounded-full">
                  {cart.length} أصناف
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-lg text-amber-200 hover:text-white hover:bg-amber-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 text-slate-200 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm font-bold">السلة فارغة حالياً</p>
                  <p className="text-slate-400 text-xs mt-1">قم بإضافة بعض الأطباق الشهية من القائمة</p>
                </div>
              ) : (
                <>
                  {/* Selected Items List */}
                  <div className="space-y-2.5">
                    <h3 className="font-black text-xs text-slate-400 uppercase">ملخص الأصناف</h3>
                    {cart.map(item => (
                      <div key={item.id} className="bg-slate-50 rounded-2xl p-3 border border-slate-200/70 flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-slate-800 text-xs md:text-sm">{item.name}</h4>
                          <span className="text-amber-600 font-extrabold text-xs">
                            {(item.price * item.qty).toLocaleString()} YER
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-1 rounded-xl">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-6 h-6 text-slate-600 rounded flex items-center justify-center hover:bg-slate-100"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-bold text-xs w-4 text-center">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-6 h-6 text-slate-600 rounded flex items-center justify-center hover:bg-slate-100"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-slate-400 hover:text-red-500 transition p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Total Box */}
                  <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-200 flex items-center justify-between">
                    <span className="font-bold text-amber-900 text-xs">إجمالي قيمة الطعام:</span>
                    <span className="font-black text-amber-700 text-lg">{cartTotal.toLocaleString()} YER</span>
                  </div>

                  {/* Customer & Delivery Form */}
                  <form onSubmit={handleSendWhatsAppOrder} className="space-y-3 pt-2">
                    <h3 className="font-black text-xs text-slate-400 uppercase">بيانات التوصيل والاستلام</h3>

                    {/* Order Type Toggle */}
                    <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-2xl text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => setOrderType('delivery')}
                        className={`py-2 rounded-xl transition ${
                          orderType === 'delivery'
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        🛵 توصيل للمنزل
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderType('pickup')}
                        className={`py-2 rounded-xl transition ${
                          orderType === 'pickup'
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        🛍️ استلام سفري
                      </button>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">اسم الزبون الكريم *</label>
                      <input
                        type="text"
                        required
                        placeholder="مثال: محمد التعزي"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">رقم الهاتف للتواصل *</label>
                      <input
                        type="tel"
                        required
                        placeholder="مثال: 771234567"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                      />
                    </div>

                    {orderType === 'delivery' && (
                      <>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">المنطقة / الحي في تعز *</label>
                          <select
                            value={selectedNeighborhood}
                            onChange={(e) => setSelectedNeighborhood(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none font-medium"
                          >
                            {TAIZZ_NEIGHBORHOODS.map((n, i) => (
                              <option key={i} value={n}>{n}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">أبرز معلم قريب / الشارع (اختياري)</label>
                          <input
                            type="text"
                            placeholder="مثال: بجانب مدرسة الثورة، بجوار مسجد..."
                            value={customAddress}
                            onChange={(e) => setCustomAddress(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                          />
                        </div>
                      </>
                    )}

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">ملاحظات خاصة للطبخ أو التوصيل</label>
                      <textarea
                        rows="2"
                        placeholder="مثال: زيادة سحاوق بالجبن، المرق حار..."
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                      ></textarea>
                    </div>

                    {/* WhatsApp Direct Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-sm mt-4"
                    >
                      <Send className="w-4 h-4" />
                      <span>إرسال الطلب عبر الواتساب الفوري</span>
                    </button>
                  </form>
                </>
              )}

            </div>

            {/* Footer Notice */}
            <div className="bg-slate-50 p-3 text-center border-t border-slate-200 text-[10px] text-slate-400">
              سيتم توجيهك مباشرة لمحادثة الواتساب المعتمدة لمطعم مدينتي تأكيداً للطلب.
            </div>

          </div>
        </div>
      )}

      {/* Success Modal Overlay */}
      {showOrderSuccess && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 text-center max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-black text-lg text-slate-800 mb-1">تم تحضير طلبك بنجاح!</h3>
            <p className="text-xs text-slate-500 mb-4">
              جاري فتح محادثة الواتساب لإرسال التواصيل لمطعم مدينتي...
            </p>
          </div>
        </div>
      )}

      {/* Restaurant Footer Info */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800 mt-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-extrabold text-white text-sm mb-2">{RESTAURANT_DATA.name}</h4>
            <p className="text-slate-400 leading-relaxed text-[11px] mb-3">
              وجهتكم الأولى للمأكولات اليمنية والشرقية والغربية السريعة في قلب مدينة تعز. نعمل على مدار الساعة لخدمتكم بأعلى مستوى من الجودة.
            </p>
            <a 
              href={RESTAURANT_DATA.facebookUrl} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-amber-400 font-bold hover:underline"
            >
              <span>صفحتنا على فيسبوك</span>
              <ChevronRight className="w-3 h-3 rotate-180" />
            </a>
          </div>

          <div>
            <h4 className="font-extrabold text-white text-sm mb-2">ساعات العمل والتوصيل</h4>
            <ul className="space-y-1.5 text-[11px]">
              <li className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>مفتوح 24/7 طوال أيام الأسبوع</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>جولة حوض الأشراف - مدينة تعز</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-amber-500" />
                <span>تغطي خدمة التوصيل كافة أحياء تعز</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-white text-sm mb-2">أرقام التواصل والطلبات</h4>
            <div className="space-y-2">
              <a 
                href={`tel:${RESTAURANT_DATA.phones[0].raw}`}
                className="block bg-slate-800 hover:bg-slate-700 p-2 rounded-xl text-slate-200 font-bold transition text-center"
              >
                📞 يمن موبايل: {RESTAURANT_DATA.phones[0].number}
              </a>
              <a 
                href={`tel:${RESTAURANT_DATA.phones[1].raw}`}
                className="block bg-slate-800 hover:bg-slate-700 p-2 rounded-xl text-slate-200 font-bold transition text-center"
              >
                📞 شبكة YOU: {RESTAURANT_DATA.phones[1].number}
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 mt-8 pt-4 border-t border-slate-800 text-center text-[10px] text-slate-500">
          جميع الحقوق محفوظة © {new Date().getFullYear()} - مطعم مدينتي تعز
        </div>
      </footer>

    </div>
  );
}