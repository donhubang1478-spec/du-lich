import React, { useEffect, useState } from 'react';
import { X, Box, Image as ImageIcon, MapPin, Clock, Utensils, Compass, CheckCircle2 } from 'lucide-react';
import type { FoodItem, LandmarkItem } from '../data/hueData';
import { Scene3DViewer } from './Scene3DViewer';
import { HueIllustration } from './HueIllustrations';

export type ModalTarget =
  | { type: 'landmark'; item: LandmarkItem }
  | { type: 'food'; item: FoodItem }
  | null;

interface DetailModalProps {
  target: ModalTarget;
  onClose: () => void;
  onSelectFoodById: (foodId: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ target, onClose, onSelectFoodById }) => {
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setViewMode('3d');
    setImgFailed(false);
  }, [target]);

  useEffect(() => {
    if (!target) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [target, onClose]);

  if (!target) return null;

  const isLandmark = target.type === 'landmark';
  const item = target.item;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FBF9F5] border border-stone-200 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-stone-200 bg-[#F5F1E8]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600 mb-1.5">
              <span className="font-semibold text-[#5B21B6]">
                {isLandmark ? 'Địa danh di sản' : (item as FoodItem).category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{isLandmark ? (item as LandmarkItem).district : (item as FoodItem).originNote}</span>
            </div>
            <h2 id="modal-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 leading-tight">
              {item.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chi tiết"
            className="w-10 h-10 rounded-xl border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 hover:text-stone-950 transition-colors flex items-center justify-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#5B21B6]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 sm:px-7 py-6 space-y-8">
          {/* Viewer Mode Switcher + Viewport */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center p-1 bg-[#EBE6DF] rounded-xl">
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    viewMode === '3d'
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Box className="w-4 h-4 text-[#5B21B6]" />
                  Góc nhìn 3D tương tác
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    viewMode === 'photo'
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <ImageIcon className="w-4 h-4 text-amber-700" />
                  Hình ảnh minh họa
                </button>
              </div>
              <p className="text-xs text-stone-500">
                {viewMode === '3d'
                  ? 'Kéo chuột hoặc chạm để xoay 360° · Cuộn để phóng to/thu nhỏ'
                  : 'Tư liệu hình ảnh giới thiệu địa điểm & món ăn'}
              </p>
            </div>

            {viewMode === '3d' ? (
              <Scene3DViewer
                sceneId={item.scene3dId}
                title={item.scene3dTitle}
                caption={item.scene3dCaption}
              />
            ) : (
              <div className="w-full h-[340px] sm:h-[400px] rounded-xl overflow-hidden border border-stone-200 bg-[#EFE9DF]">
                {item.image && !imgFailed ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : item.illustrationKey ? (
                  <HueIllustration kind={item.illustrationKey} />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EBE6DF]">
                    <Compass className="w-10 h-10 text-[#5B21B6] mb-2" />
                    <p className="font-serif text-xl font-semibold text-stone-900">{item.name}</p>
                    <p className="text-sm text-stone-600 mt-1 max-w-md">{item.shortDesc}</p>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Content specific to Landmark or Food */}
          {isLandmark ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-stone-900 mb-3">
                    Lịch sử & Giá trị văn hóa
                  </h3>
                  <div className="space-y-3 text-stone-700 text-[15px] leading-relaxed">
                    {(item as LandmarkItem).historyCulture.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-stone-200">
                  <h4 className="font-serif text-lg font-semibold text-stone-900 mb-2">
                    Dấu ấn kiến trúc nổi bật
                  </h4>
                  <p className="text-[15px] text-stone-700 leading-relaxed">
                    {(item as LandmarkItem).architectureNote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="p-5 rounded-xl bg-[#F5F1E8] border border-stone-200 space-y-4">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Mẹo đi du lịch & Lưu ý cho học sinh
                  </h3>
                  <ul className="space-y-2.5 text-sm text-stone-700">
                    {(item as LandmarkItem).travelTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#5B21B6] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-stone-200/80 space-y-1.5 text-xs text-stone-600">
                    <p className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                      <span>Khung giờ đẹp: {(item as LandmarkItem).bestTime}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                      <span>Vé tham quan: {(item as LandmarkItem).ticketInfo}</span>
                    </p>
                  </div>
                </div>

                {/* Paired Specialty Callout */}
                <div className="p-5 rounded-xl bg-white border border-stone-200 space-y-3">
                  <p className="text-xs font-semibold text-amber-800">Món ngon gần điểm tham quan</p>
                  <p className="font-serif text-lg font-semibold text-stone-900">
                    {(item as LandmarkItem).mustTryFood}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectFoodById((item as LandmarkItem).mustTryFoodId)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5B21B6] text-white text-xs font-semibold hover:bg-[#4C1D95] transition-colors whitespace-nowrap"
                  >
                    <Utensils className="w-3.5 h-3.5" />
                    Xem công thức & quán ngon
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-7">
              {/* Flavor & How to Enjoy */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-[#F5F1E8] border border-stone-200 space-y-2.5">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Hương vị đặc trưng
                  </h3>
                  <p className="text-[15px] text-stone-700 leading-relaxed">
                    {(item as FoodItem).flavorProfile}
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#F5F1E8] border border-stone-200 space-y-2.5">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Cách thưởng thức đúng điệu
                  </h3>
                  <p className="text-[15px] text-stone-700 leading-relaxed">
                    {(item as FoodItem).howToEnjoy}
                  </p>
                </div>
              </div>

              {/* Simple Recipe + Local Spots */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 p-5 rounded-xl bg-white border border-stone-200 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
                    <h3 className="font-serif text-xl font-semibold text-stone-900">
                      Cách làm đơn giản tại nhà
                    </h3>
                    <span className="text-xs font-medium text-stone-500">
                      Thời gian: {(item as FoodItem).simpleRecipe.prepTime}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-stone-500 mb-2">Nguyên liệu cơ bản</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-stone-700">
                      {(item as FoodItem).simpleRecipe.ingredients.map((ing, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#5B21B6] font-bold">·</span>
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-stone-100">
                    <p className="text-xs font-semibold text-stone-500 mb-2.5">Các bước thực hiện</p>
                    <ol className="space-y-2.5 text-sm text-stone-700">
                      {(item as FoodItem).simpleRecipe.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="font-mono text-xs font-semibold text-[#5B21B6] bg-[#5B21B6]/10 w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="p-5 rounded-xl bg-white border border-stone-200 space-y-3">
                    <h3 className="font-serif text-lg font-semibold text-stone-900">
                      Địa điểm thưởng thức tại Huế
                    </h3>
                    <div className="divide-y divide-stone-200">
                      {(item as FoodItem).localSpots.map((spot, idx) => (
                        <div key={idx} className="py-3 first:pt-0 last:pb-0 space-y-1">
                          <p className="font-semibold text-stone-900 text-sm">{spot.name}</p>
                          <p className="text-xs text-stone-600 flex items-start gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#5B21B6] shrink-0 mt-0.5" />
                            <span>{spot.address}</span>
                          </p>
                          <p className="text-xs text-stone-500 tabular-nums">
                            Giá tham khảo: {spot.priceRange} · Mở cửa: {spot.openHours}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-[#F5F1E8] border border-stone-200 space-y-2.5">
                    <h4 className="font-serif text-base font-semibold text-stone-900">
                      Mẹo du lịch & Ẩm thực
                    </h4>
                    <ul className="space-y-2 text-sm text-stone-700">
                      {(item as FoodItem).travelTips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
