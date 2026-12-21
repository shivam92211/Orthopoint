"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImageIcon,
  Quote,
  Star,
  Store,
  X,
} from "lucide-react";

interface Review {
  name: string;
  meta: string;
  date: string;
  rating: number;
  text: string;
  ownerReply?: string;
  isLocalGuide?: boolean;
  avatarBg: string;
  screenshot: string;
}

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/ORTHOPOINT,+Gandhi+industrial+estate,+Bhayandar,+Kharegaon,+Bhayandar+East,+Thane,+Mira+Bhayandar,+Maharashtra+401105/data=!4m2!3m1!1s0x3be7b18d5d54ce85:0xd2f640d9609247f1?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI1LjMwLjQYACCIJypaLDk0MjY3NzI3LDk0Mjc1NDA3LDk0MjgwNTc2LDk0MjA3Mzk0LDk0MjA3NTA2LDk0MjA4NTA2LDk0MjE4NjUzLDk0MjI5ODM5LDk0Mjc1MTY4LDk0Mjc5NjE5QgJJTg%3D%3D&skid=ca0086bb-dc72-451e-ac18-985e4e7a6972&g_st=aw";

const reviews: Review[] = [
  {
    name: "Pyntngen Kharbamon",
    meta: "2 reviews",
    date: "a week ago",
    rating: 5,
    text: "Bought a PFN entry awl from orthopoint purchase was excellent with prompt responses. Delivery was quick with regular updates. About the instrument, I have used many awls previously but this has been the best. Very convenient in obese patients. Has made our surgeries very efficient. Build quality robust with good ergonomics",
    ownerReply: "Thankyou sir for your review",
    avatarBg: "bg-teal-600",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.33 (1).jpeg",
  },
  {
    name: "Dr. Pradeep anand",
    meta: "3 reviews",
    date: "9 months ago",
    rating: 5,
    text: "Good quality orthopaedic instruments. Service is good. Ordered cannulated awl with blue handled. Quality is good. I got the instruments couriered to my place",
    ownerReply: "Thankyou ❤️",
    avatarBg: "bg-emerald-800",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.33.jpeg",
  },
  {
    name: "lohar instruments",
    meta: "Google Review",
    date: "Today",
    rating: 5,
    text: "Received Good quality of instruments. On time response and delivery. Till last minute their support for delivery & tracking. Will definitely recommend their product & services",
    avatarBg: "bg-orange-500",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.34 (1).jpeg",
  },
  {
    name: "ananth vinjamuri",
    meta: "Local Guide · 8 reviews",
    date: "4 hours ago",
    rating: 5,
    text: "Purchased plate benders and osteotomes. Good product quality and responsive service.",
    ownerReply: "Thankyou sir for your review",
    isLocalGuide: true,
    avatarBg: "bg-indigo-600",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.31.jpeg",
  },
  {
    name: "Gokul C Ajay",
    meta: "Local Guide · 7 reviews",
    date: "9 months ago",
    rating: 5,
    text: "I ordered bone awl ..they delivered in time through courier...good service",
    ownerReply:
      "Thankyou so much sir for your order and very deeply grateful for taking time to review us from your busy schedule, hope we make our products and services even better in coming time.",
    isLocalGuide: true,
    avatarBg: "bg-blue-600",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.32 (1).jpeg",
  },
  {
    name: "suraj konka",
    meta: "Local Guide · 14 reviews",
    date: "9 months ago",
    rating: 5,
    text: "Ordered a canal reamer and PFN entry awl. Good quality.",
    ownerReply:
      "Thankyou so much Doctor for taking time to review us, hope we make our products as services even better",
    isLocalGuide: true,
    avatarBg: "bg-green-700",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.32 (2).jpeg",
  },
  {
    name: "Debashish Padhi",
    meta: "8 reviews",
    date: "4 months ago",
    rating: 5,
    text: "Good quality instruments provided. Quick and polite response from them.",
    ownerReply:
      "Thankyou sir for the review you small favour truly inspire us to make our products and services even better",
    avatarBg: "bg-purple-600",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.34.jpeg",
  },
  {
    name: "Vivek Ch",
    meta: "12 reviews",
    date: "5 days ago",
    rating: 5,
    text: "Good instruments..good service..overall excellent experience",
    ownerReply: "Thankyou sir for the review",
    avatarBg: "bg-sky-600",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.35.jpeg",
  },
  {
    name: "Abhiram Krishnan",
    meta: "9 reviews",
    date: "a day ago",
    rating: 5,
    text: "Goood quality instruments Ty",
    ownerReply: "Thankyou sir",
    avatarBg: "bg-pink-600",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.32.jpeg",
  },
  {
    name: "vennapusa varaprasad",
    meta: "5 reviews",
    date: "5 days ago",
    rating: 5,
    text: "Very good quality",
    ownerReply: "Thankyou sir for the review",
    avatarBg: "bg-amber-600",
    screenshot: "/reviews/WhatsApp Image 2026-12-17 at 22.37.35 (1).jpeg",
  },
];

function GoogleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function StarRow({ count = 5, size = "h-4 w-4" }: { count?: number; size?: string }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className={`${size} fill-amber-400 text-amber-400`} />
      ))}
    </div>
  );
}

function getInitial(name: string) {
  const cleaned = name.replace(/^Dr\.?\s*/i, "").trim();
  return (cleaned[0] || name[0] || "C").toUpperCase();
}

export default function CustomerReviews() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const openModal = (index: number) => setSelectedIndex(index);
  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const prevModal = useCallback(() => {
    setSelectedIndex((i) => (i === null ? 0 : (i - 1 + reviews.length) % reviews.length));
  }, []);

  const nextModal = useCallback(() => {
    setSelectedIndex((i) => (i === null ? 0 : (i + 1) % reviews.length));
  }, []);

  // Keyboard navigation for modal
  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") prevModal();
      if (e.key === "ArrowRight") nextModal();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, closeModal, prevModal, nextModal]);

  const scrollCarousel = useCallback((direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : 360;

    if (direction === "next") {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 20) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (el.scrollLeft <= 20) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  }, []);

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    setActiveDot(index);
  };

  // Track active card dot on scroll
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : 360;
    const idx = Math.round(el.scrollLeft / step);
    setActiveDot(Math.max(0, Math.min(idx, reviews.length - 1)));
  };

  // Gentle auto-scroll that pauses on hover or when modal is open
  useEffect(() => {
    if (isPaused || selectedIndex !== null) return;
    const interval = setInterval(() => {
      scrollCarousel("next");
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, selectedIndex, scrollCarousel]);

  const activeReview = selectedIndex !== null ? reviews[selectedIndex] : null;

  return (
    <section
      className="py-16 md:py-20 bg-gradient-to-b from-white via-gray-50/70 to-white border-t border-gray-100"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-full mb-4 tracking-wide">
            <BadgeCheck className="h-4 w-4" />
            VERIFIED GOOGLE REVIEWS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground mt-3 text-base max-w-2xl mx-auto">
            Real 5-star feedback from doctors, dealers, and distributors across India
          </p>

          {/* Rating Summary Card */}
          <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-white rounded-2xl border border-gray-200 shadow-sm px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                <GoogleIcon className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-gray-900 leading-none">5.0</span>
                  <StarRow count={5} size="h-4 w-4" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Based on {reviews.length} featured Google reviews
                </p>
              </div>
            </div>

            <div className="hidden sm:block h-10 w-px bg-gray-200" />

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
            >
              <span>View on Google</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Carousel Controls & Track */}
        <div className="relative">
          {/* Desktop Prev / Next Buttons */}
          <button
            type="button"
            onClick={() => scrollCarousel("prev")}
            aria-label="Previous review"
            className="hidden md:flex absolute -left-4 lg:-left-5 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md text-gray-700 hover:text-primary hover:border-primary/40 hover:scale-105 transition-all"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollCarousel("next")}
            aria-label="Next review"
            className="hidden md:flex absolute -right-4 lg:-right-5 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md text-gray-700 hover:text-primary hover:border-primary/40 hover:scale-105 transition-all"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Scrollable Review Cards */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="relative flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-4 pt-2 px-1"
          >
            {reviews.map((review, index) => {
              const isLong = review.text.length > 165;
              return (
                <article
                  key={`${review.name}-${index}`}
                  onClick={() => openModal(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openModal(index);
                    }
                  }}
                  className="snap-center shrink-0 w-[86%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm hover:shadow-lg hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group text-left"
                >
                  {/* Top Header: Reviewer Info + Google Icon */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative shrink-0">
                        <div
                          className={`w-11 h-11 rounded-full ${review.avatarBg} text-white font-semibold flex items-center justify-center text-base shadow-sm`}
                        >
                          {getInitial(review.name)}
                        </div>
                        {review.isLocalGuide && (
                          <span
                            title="Google Local Guide"
                            className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-amber-500 border-2 border-white flex items-center justify-center"
                          >
                            <Star className="h-2.5 w-2.5 fill-white text-white" />
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate group-hover:text-primary transition-colors">
                          {review.name}
                        </h3>
                        <p className="text-xs text-muted-foreground truncate">{review.meta}</p>
                      </div>
                    </div>
                    <GoogleIcon className="h-5 w-5 shrink-0 mt-0.5" />
                  </div>

                  {/* Rating + Date */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <StarRow count={review.rating} size="h-4 w-4" />
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <Quote className="h-5 w-5 text-primary/20 shrink-0" />
                  </div>

                  {/* Review Text */}
                  <div className="flex-1 mb-5">
                    <p className="text-gray-700 text-sm sm:text-[15px] leading-relaxed line-clamp-5">
                      &ldquo;{review.text}&rdquo;
                    </p>
                    {isLong && (
                      <span className="inline-block mt-1.5 text-xs font-medium text-primary group-hover:underline">
                        Read full review
                      </span>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                      <BadgeCheck className="h-4 w-4 text-emerald-600" />
                      Verified on Google
                    </span>
                    <span className="inline-flex items-center gap-1 text-gray-500 group-hover:text-primary font-medium transition-colors">
                      <ImageIcon className="h-3.5 w-3.5" />
                      View proof
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Mobile Controls + Pagination Dots */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={() => scrollCarousel("prev")}
              aria-label="Previous review"
              className="md:hidden h-9 w-9 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-700 shadow-sm active:scale-95 transition-transform"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {reviews.map((review, index) => (
                <button
                  key={review.name}
                  type="button"
                  onClick={() => scrollToIndex(index)}
                  aria-label={`Go to review ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${activeDot === index
                    ? "w-6 bg-primary"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollCarousel("next")}
              aria-label="Next review"
              className="md:hidden h-9 w-9 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-700 shadow-sm active:scale-95 transition-transform"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Review Detail & Screenshot Proof Modal */}
      {activeReview && selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={`Review by ${activeReview.name}`}
        >
          <div
            className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close review modal"
              className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid md:grid-cols-2 gap-0">
              {/* Original Google Screenshot Proof */}
              <div className="bg-gray-50 p-4 sm:p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-100">
                <div className="relative w-full max-w-[320px] aspect-[3/4] rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                  <Image
                    src={activeReview.screenshot}
                    alt={`Google review screenshot by ${activeReview.name}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 90vw, 320px"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Original Google review screenshot
                </p>
              </div>

              {/* Full Readable Review + Owner Reply */}
              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 pr-8 mb-5">
                    <div
                      className={`w-12 h-12 rounded-full ${activeReview.avatarBg} text-white font-semibold flex items-center justify-center text-lg shrink-0`}
                    >
                      {getInitial(activeReview.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-900 text-lg truncate">
                        {activeReview.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">{activeReview.meta}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <StarRow count={activeReview.rating} size="h-5 w-5" />
                    <span className="text-sm text-muted-foreground">{activeReview.date}</span>
                  </div>

                  <p className="text-gray-800 text-base leading-relaxed mb-6">
                    &ldquo;{activeReview.text}&rdquo;
                  </p>

                  {activeReview.ownerReply && (
                    <div className="bg-gray-50 border-l-4 border-primary rounded-r-xl p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-gray-900 mb-1">
                        <Store className="h-3.5 w-3.5 text-primary" />
                        <span>ORTHOPOINT (Owner)</span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {activeReview.ownerReply}
                      </p>
                    </div>
                  )}
                </div>

                {/* Modal Navigation */}
                <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={prevModal}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>

                  <span className="text-xs font-medium text-muted-foreground">
                    {selectedIndex + 1} / {reviews.length}
                  </span>

                  <button
                    type="button"
                    onClick={nextModal}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
