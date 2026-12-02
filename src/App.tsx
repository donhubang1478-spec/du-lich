import React, { useState } from 'react';
import {
  ArrowRight,
  Box,
  Compass,
  MapPin,
  Menu,
  Utensils,
  X,
  BookOpen,
} from 'lucide-react';
import { FOODS, LANDMARKS, type FoodItem, type LandmarkItem } from './data/hueData';
import { HueIllustration } from './components/HueIllustrations';
import { DetailModal, type ModalTarget } from './components/DetailModal';
import { QuizSection } from './components/QuizSection';

const FILTER_OPTIONS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'dai-noi', label: 'Đại Nội Huế' },
  { key: 'chua-thien-mu', label: 'Chùa Thiên Mụ' },
  { key: 'song-huong', label: 'Sông Hương' },
  { key: 'lang-khai-dinh', label: 'Lăng Khải Định' },
  { key: 'thuy-xuan', label: 'Thủy Xuân & Tam Giang' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleLandmarks =
    activeFilter === 'all'
      ? LANDMARKS
      : LANDMARKS.filter((item) => item.filterKey === activeFilter);

  const handleNavLandmark = (filterKey: string) => {
    setActiveFilter(filterKey);
    setMobileMenuOpen(false);
    const el = document.getElementById('explore');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenLandmark = (landmark: LandmarkItem) => {
    setModalTarget({ type: 'landmark', item: landmark });
  };

  const handleOpenFood = (food: FoodItem) => {
    setModalTarget({ type: 'food', item: food });
  };

  const handleSelectFoodById = (foodId: string) => {
    const found = FOODS.find((f) => f.id === foodId);
    if (found) {
      setModalTarget({ type: 'food', item: found });
    }
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-40 h-16 bg-[#FBF9F5]/95 border-b border-stone-200 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            className="font-serif text-xl font-bold tracking-tight text-[#4C1D95] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#5B21B6]"
          >
            Cố Đô Huế
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <button
              type="button"
              onClick={() => handleNavLandmark('dai-noi')}
              className="hover:text-[#4C1D95] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Đại Nội
            </button>
            <button
              type="button"
              onClick={() => handleNavLandmark('chua-thien-mu')}
              className="hover:text-[#4C1D95] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Thiên Mụ
            </button>
            <button
              type="button"
              onClick={() => handleNavLandmark('song-huong')}
              className="hover:text-[#4C1D95] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sông Hương
            </button>
            <button
              type="button"
              onClick={() => handleNavSection('cuisine')}
              className="hover:text-[#4C1D95] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ẩm thực
            </button>
            <button
              type="button"
              onClick={() => handleNavSection('quiz')}
              className="hover:text-[#4C1D95] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trò chơi đố vui
            </button>
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavSection('explore')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5B21B6] text-white text-xs font-semibold hover:bg-[#4C1D95] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Khám phá ngay
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-lg border border-stone-200 bg-white flex items-center justify-center text-stone-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FBF9F5] border-b border-stone-200 px-4 py-4 space-y-2 shadow-md">
            <button
              type="button"
              onClick={() => handleNavLandmark('dai-noi')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-[#EBE6DF]"
            >
              Đại Nội Huế
            </button>
            <button
              type="button"
              onClick={() => handleNavLandmark('chua-thien-mu')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-[#EBE6DF]"
            >
              Chùa Thiên Mụ
            </button>
            <button
              type="button"
              onClick={() => handleNavLandmark('song-huong')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-[#EBE6DF]"
            >
              Sông Hương & Cầu Trường Tiền
            </button>
            <button
              type="button"
              onClick={() => handleNavSection('cuisine')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 hover:bg-[#EBE6DF]"
            >
              Góc Ẩm thực đặc sắc
            </button>
            <button
              type="button"
              onClick={() => handleNavSection('quiz')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#5B21B6] hover:bg-[#EBE6DF]"
            >
              Trò chơi đố vui
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="hero" className="border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-xs font-semibold tracking-wider text-[#5B21B6]">
                  Tỉnh Thừa Thiên Huế · Việt Nam
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-900 leading-[1.14]">
                  Chạm Nhịp Cố Đô — Khám Phá Du Lịch &amp; Ẩm Thực Huế
                </h1>

                <p className="text-base sm:text-[17px] text-stone-600 leading-relaxed max-w-xl">
                  Hành trình tương tác dành cho học sinh và du khách: chiêm ngưỡng kiến trúc di sản qua mô hình 3D sống động, thưởng thức tinh hoa ẩm thực kinh kỳ và thử tài qua trò chơi đố vui.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => handleNavSection('explore')}
                    className="px-6 py-3 rounded-xl bg-[#5B21B6] text-white text-sm font-semibold hover:bg-[#4C1D95] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    Bắt đầu hành trình
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavSection('quiz')}
                    className="px-5 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm font-semibold hover:bg-[#F5F1E8] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Trò chơi đố vui
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-stone-200 bg-[#EBE6DF]">
                  {!failedImages['hero'] ? (
                    <img
                      src="/src/assets/images/hero_hue_imperial_city_1796195442698.jpg"
                      alt="Toàn cảnh Ngọ Môn Đại Nội Huế lúc hoàng hôn"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed('hero')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <HueIllustration kind="thuy-xuan" />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                    <p className="text-xs text-amber-200 font-medium">Di sản Văn hóa Thế giới UNESCO</p>
                    <p className="font-serif text-lg sm:text-xl font-medium mt-0.5">
                      Ngọ Môn &amp; Quần thể Di tích Cố đô Huế
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Cultural Summary Strip below Hero */}
            <div className="mt-10 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="font-mono text-2xl font-semibold text-[#5B21B6] tabular-nums">05</p>
                <p className="text-sm font-semibold text-stone-900 mt-1">Địa danh tiêu biểu</p>
                <p className="text-xs text-stone-500 mt-0.5">Từ Hoàng Thành đến Phá Tam Giang</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-amber-700 tabular-nums">05</p>
                <p className="text-sm font-semibold text-stone-900 mt-1">Món ăn đặc sắc</p>
                <p className="text-xs text-stone-500 mt-0.5">Kèm công thức &amp; địa chỉ quán ngon</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[#5B21B6] tabular-nums">360°</p>
                <p className="text-sm font-semibold text-stone-900 mt-1">Góc nhìn 3D tương tác</p>
                <p className="text-xs text-stone-500 mt-0.5">Xoay và thu phóng từng công trình</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-amber-700 tabular-nums">05</p>
                <p className="text-sm font-semibold text-stone-900 mt-1">Câu đố Thổ địa</p>
                <p className="text-xs text-stone-500 mt-0.5">Vừa học vừa chơi có chấm điểm ngay</p>
              </div>
            </div>
          </div>
        </section>

        {/* Khu vực Khám phá (Interactive Filter + Landmark Cards) */}
        <section id="explore" className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-[#5B21B6] mb-2">
                  Khu vực khám phá tương tác
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
                  Những Điểm Đến Không Thể Bỏ Lỡ Tại Huế
                </h2>
                <p className="text-stone-600 mt-2.5 text-[15px] leading-relaxed">
                  Chọn địa danh bên dưới để lọc nhanh nội dung. Bấm &ldquo;Xem chi tiết&rdquo; trên mỗi thẻ để mở góc nhìn 3D, tìm hiểu lịch sử và mẹo du lịch hữu ích.
                </p>
              </div>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Lọc địa điểm du lịch Huế"
              className="flex items-center gap-2 overflow-x-auto pb-2 mb-8"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = activeFilter === opt.key;
                return (
                  <button
                    key={opt.key}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveFilter(opt.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#5B21B6] text-white'
                        : 'bg-[#EBE6DF] text-stone-700 hover:bg-stone-300/70 hover:text-stone-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Landmark Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visibleLandmarks.map((landmark) => (
                <article
                  key={landmark.id}
                  className="bg-white border border-stone-200 rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/3] bg-[#EBE6DF] overflow-hidden">
                    {landmark.image && !failedImages[landmark.id] ? (
                      <img
                        src={landmark.image}
                        alt={landmark.name}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(landmark.id)}
                        className="w-full h-full object-cover"
                      />
                    ) : landmark.illustrationKey ? (
                      <HueIllustration kind={landmark.illustrationKey} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center">
                        <Compass className="w-8 h-8 text-[#5B21B6]" />
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span>{landmark.district}</span>
                        <span aria-hidden="true">·</span>
                        <span>{landmark.era}</span>
                      </div>

                      <div>
                        <h3 className="font-serif text-xl font-semibold text-stone-900">
                          {landmark.name}
                        </h3>
                        <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">
                          {landmark.shortDesc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-100 space-y-2">
                        <p className="text-xs font-semibold text-stone-800">
                          Điểm tham quan nổi bật
                        </p>
                        <ul className="space-y-1 text-sm text-stone-600">
                          {landmark.highlights.map((hl, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-[#5B21B6] font-bold">·</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-stone-100">
                        <p className="text-xs font-semibold text-amber-800">
                          Món ăn đặc sản nhất định phải thử
                        </p>
                        <p className="text-sm font-medium text-stone-900 mt-0.5">
                          {landmark.mustTryFood}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenLandmark(landmark)}
                      className="w-full py-2.5 px-4 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-[#5B21B6] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Box className="w-4 h-4" />
                      Xem chi tiết &amp; Góc nhìn 3D
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Góc Ẩm thực đặc sắc */}
        <section id="cuisine" className="py-16 sm:py-20 border-t border-stone-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider text-amber-700 mb-2">
                Góc ẩm thực đặc sắc
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
                Tinh Hoa Vị Giác Từ Cung Đình Đến Phố Chợ
              </h2>
              <p className="text-stone-600 mt-2.5 text-[15px] leading-relaxed">
                Khám phá hương vị đặc trưng, công thức chế biến đơn giản tại nhà cùng danh sách quán ăn địa phương chuẩn vị dành cho học sinh và du khách.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {FOODS.map((food) => (
                <article
                  key={food.id}
                  className="bg-[#FBF9F5] border border-stone-200 rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#EBE6DF] overflow-hidden">
                    {food.image && !failedImages[food.id] ? (
                      <img
                        src={food.image}
                        alt={food.name}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(food.id)}
                        className="w-full h-full object-cover"
                      />
                    ) : food.illustrationKey ? (
                      <HueIllustration kind={food.illustrationKey} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6">
                        <Utensils className="w-8 h-8 text-amber-700" />
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span className="font-medium text-amber-800">{food.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{food.originNote}</span>
                      </div>

                      <div>
                        <h3 className="font-serif text-xl font-semibold text-stone-900">
                          {food.name}
                        </h3>
                        <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">
                          {food.shortDesc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-200 space-y-2">
                        <p className="text-xs font-semibold text-stone-800">
                          Địa điểm thưởng thức tại Huế
                        </p>
                        <div className="space-y-2">
                          {food.localSpots.map((spot, sIdx) => (
                            <div key={sIdx} className="text-xs text-stone-600 space-y-0.5">
                              <p className="font-semibold text-stone-800 flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-[#5B21B6] shrink-0" />
                                <span>{spot.name}</span>
                              </p>
                              <p className="pl-5 text-stone-500">
                                {spot.address} · {spot.priceRange}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenFood(food)}
                      className="w-full py-2.5 px-4 rounded-xl border border-stone-300 bg-white text-stone-900 text-sm font-semibold hover:border-[#5B21B6] hover:text-[#5B21B6] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      Xem chi tiết &amp; Cách làm
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Mini-game Quiz Section */}
        <QuizSection />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-stone-200 bg-[#1C1917] text-stone-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-serif text-lg font-semibold text-white">
              Hương Sắc Cố Đô Huế
            </p>
            <p className="text-sm text-stone-400 leading-relaxed">
              Dự án học tập của học sinh tìm hiểu Địa lí, Di sản văn hóa và Ẩm thực tỉnh Thừa Thiên Huế — Việt Nam. Thiết kế phục vụ học sinh và du khách yêu mến cố đô.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-stone-400">
            <a href="#explore" className="hover:text-white transition-colors whitespace-nowrap">
              Địa danh
            </a>
            <a href="#cuisine" className="hover:text-white transition-colors whitespace-nowrap">
              Ẩm thực
            </a>
            <a href="#quiz" className="hover:text-white transition-colors whitespace-nowrap">
              Trò chơi đố vui
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive 3D & Cultural Detail Modal */}
      <DetailModal
        target={modalTarget}
        onClose={() => setModalTarget(null)}
        onSelectFoodById={handleSelectFoodById}
      />
    </div>
  );
}
