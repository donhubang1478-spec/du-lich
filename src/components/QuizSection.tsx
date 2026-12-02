import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/hueData';

export const QuizSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleChoose = (optionIdx: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const getRankInfo = (finalScore: number) => {
    if (finalScore === 5) {
      return {
        title: 'Thổ Địa Cố Đô Chính Hiệu',
        desc: 'Xuất sắc! Bạn nắm vững từng địa danh di sản và tinh hoa ẩm thực xứ Huế.',
      };
    }
    if (finalScore >= 3) {
      return {
        title: 'Du Khách Am Tường Văn Hóa',
        desc: 'Rất ấn tượng! Chỉ cần thêm một chuyến ghé thăm Huế là bạn sẽ thuộc lòng mọi ngõ ngách.',
      };
    }
    return {
      title: 'Người Bạn Phương Xa Mới Ghé',
      desc: 'Hãy thử khám phá lại các thẻ địa danh và góc ẩm thực ở trên rồi chinh phục lại nhé!',
    };
  };

  return (
    <section id="quiz" className="py-16 sm:py-24 border-t border-stone-200 bg-[#F5F1E8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#5B21B6] mb-2">
            Mini-game tương tác · 5 câu hỏi
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
            Thử Tài Thổ Địa Xứ Huế
          </h2>
          <p className="text-stone-600 mt-3 text-[15px] leading-relaxed">
            Kiểm tra nhanh kiến thức của bạn về di sản triều Nguyễn và các món ngon trứ danh qua 5 câu hỏi trắc nghiệm vui.
          </p>
        </div>

        <div className="bg-[#FBF9F5] border border-stone-200 rounded-2xl p-6 sm:p-9 shadow-sm">
          {!finished ? (
            <div className="space-y-6">
              {/* Top progress header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200">
                <div className="flex items-center gap-2 text-xs text-stone-600">
                  <span className="font-mono font-semibold text-stone-900 tabular-nums">
                    Câu {currentIndex + 1} / {QUIZ_QUESTIONS.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.topic}</span>
                </div>
                <div className="text-xs font-medium text-stone-700 tabular-nums">
                  Điểm hiện tại: <span className="font-mono font-semibold text-[#5B21B6]">{score}</span>
                </div>
              </div>

              {/* Progress track */}
              <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#5B21B6] transition-transform duration-300 origin-left"
                  style={{
                    transform: `scaleX(${(currentIndex + (hasAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length})`,
                  }}
                />
              </div>

              {/* Question */}
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-900 leading-snug">
                {currentQuestion.question}
              </h3>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;
                  const letters = ['A', 'B', 'C', 'D'];

                  let btnStyle =
                    'border-stone-200 bg-white text-stone-800 hover:border-[#5B21B6]/50 hover:bg-[#5B21B6]/[0.03]';
                  if (hasAnswered) {
                    if (isThisCorrect) {
                      btnStyle = 'border-emerald-700 bg-emerald-50 text-emerald-950';
                    } else if (isThisSelected && !isThisCorrect) {
                      btnStyle = 'border-rose-700 bg-rose-50 text-rose-950';
                    } else {
                      btnStyle = 'border-stone-200 bg-stone-50 text-stone-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleChoose(idx)}
                      className={`min-h-[54px] text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-[#5B21B6] ${btnStyle}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs font-semibold w-7 h-7 rounded-lg bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
                          {letters[idx]}
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium leading-snug">{opt}</span>
                      </div>
                      {hasAnswered && isThisCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-label="Đáp án đúng" />
                      )}
                      {hasAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle className="w-5 h-5 text-rose-700 shrink-0" aria-label="Đáp án chưa đúng" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Next */}
              {hasAnswered && (
                <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className={`text-sm font-semibold flex items-center gap-1.5 ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          Chính xác!
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 shrink-0" />
                          Chưa đúng rồi — Đáp án đúng là {currentQuestion.options[currentQuestion.correctIndex]}.
                        </>
                      )}
                    </p>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 rounded-xl bg-[#5B21B6] text-white text-sm font-semibold hover:bg-[#4C1D95] transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2"
                  >
                    {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Câu tiếp theo' : 'Xem kết quả'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-5 max-w-lg mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-[#5B21B6]/10 text-[#5B21B6] flex items-center justify-center mx-auto">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <p className="font-mono text-sm font-semibold text-[#5B21B6] tabular-nums">
                  Kết quả: {score} / {QUIZ_QUESTIONS.length} câu đúng
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mt-1">
                  {getRankInfo(score).title}
                </h3>
                <p className="text-stone-600 text-[15px] mt-2 leading-relaxed">
                  {getRankInfo(score).desc}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Chơi lại từ đầu
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
