"use client";

import { useState } from "react";
import { SITE } from "@/lib/site-config";

const sizeOptions = [
  "전용 24~30평형",
  "전용 30~50평형",
  "전용 50~100평형",
  "전용 100~200평형",
  "한 층 단독 (500평+)",
  "기타 / 미정",
];

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [size, setSize] = useState("");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!agree) return setError("개인정보 수집·이용에 동의해주세요.");
    if (!name || !phone) return setError("이름과 연락처를 입력해주세요.");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      // 키가 없는 경우(개발용) — 화면상으로 접수 처리만
      setSent(true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[성남 아이파크 디어반] 상담 신청 — ${name}`,
          from_name: `${SITE.name} 홈페이지`,
          replyto: phone,
          이름: name,
          연락처: phone,
          희망_평형: size || "(선택 안 함)",
          문의_내용: message || "(없음)",
          접수_시간: new Date().toLocaleString("ko-KR", {
            timeZone: "Asia/Seoul",
          }),
        }),
      });

      const data = await res.json();
      if (data?.success) {
        setSent(true);
      } else {
        setError(
          data?.message || "전송에 실패했습니다. 잠시 후 다시 시도해주세요.",
        );
      }
    } catch (err) {
      setError("네트워크 오류가 발생했습니다. 직접 전화로 문의해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSent(false);
    setName("");
    setPhone("");
    setSize("");
    setMessage("");
    setAgree(false);
    setError(null);
  };

  return (
    <div className="bg-cream-50 rounded-2xl shadow-card border border-cream-200 p-7 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-bronze-300 via-bronze-400 to-bronze-300" />
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-xl font-extrabold text-navy-900">상담 신청</h3>
        <a
          href={SITE.phoneTel}
          className="text-sm font-bold text-bronze-500 hover:text-bronze-600"
        >
          ☎ {SITE.phone}
        </a>
      </div>
      <p className="text-sm text-navy-500 mb-5">
        남겨주신 연락처로 신속하게 회신드립니다.
      </p>

      {sent ? (
        <div className="bg-cream-100 rounded-xl p-6 text-center border border-cream-200">
          <div className="text-3xl mb-2">✅</div>
          <p className="font-bold text-navy-800">문의가 정상 접수되었습니다</p>
          <p className="text-sm text-navy-600 mt-1">
            빠른 상담을 원하시면 {SITE.phone} 으로 전화주세요.
          </p>
          <button
            onClick={reset}
            className="mt-3 text-xs text-navy-500 underline"
          >
            새 문의 작성
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 rounded-lg bg-cream-50 border border-cream-200 focus:border-bronze-300 focus:ring-2 focus:ring-bronze-100 outline-none text-navy-900 transition disabled:opacity-60"
          />
          <input
            type="tel"
            placeholder="연락처 (010-0000-0000)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 rounded-lg bg-cream-50 border border-cream-200 focus:border-bronze-300 focus:ring-2 focus:ring-bronze-100 outline-none text-navy-900 transition disabled:opacity-60"
          />
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 rounded-lg bg-cream-50 border border-cream-200 focus:border-bronze-300 focus:ring-2 focus:ring-bronze-100 outline-none text-navy-900 transition disabled:opacity-60"
          >
            <option value="">희망 평형 선택 (선택사항)</option>
            {sizeOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <textarea
            placeholder="문의 내용 (입주 시기, 사용 용도 등)"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 rounded-lg bg-cream-50 border border-cream-200 focus:border-bronze-300 focus:ring-2 focus:ring-bronze-100 outline-none text-navy-900 resize-none transition disabled:opacity-60"
          />
          <label className="flex items-start gap-2 text-xs text-navy-600 cursor-pointer">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              disabled={loading}
              className="mt-0.5 accent-bronze-400"
            />
            <span>
              개인정보 수집·이용에 동의합니다 (수집 항목: 이름·연락처·문의내용 / 목적: 상담 회신).
            </span>
          </label>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-navy-700 to-navy-600 hover:from-navy-800 hover:to-navy-700 text-cream-50 font-bold py-3.5 rounded-lg transition shadow-soft disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            )}
            {loading ? "전송 중..." : "문의 남기기"}
          </button>
        </form>
      )}
    </div>
  );
}
