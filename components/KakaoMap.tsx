"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { SITE } from "@/lib/site-config";

declare global {
  interface Window {
    kakao: any;
  }
}

export default function KakaoMap() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const apiKey = process.env.NEXT_PUBLIC_KAKAO_MAP_KEY;

  const init = () => {
    if (!window.kakao || !mapRef.current) return;
    window.kakao.maps.load(() => {
      const center = new window.kakao.maps.LatLng(SITE.geo.lat, SITE.geo.lng);
      const map = new window.kakao.maps.Map(mapRef.current!, {
        center,
        level: 4,
      });
      const marker = new window.kakao.maps.Marker({ position: center });
      marker.setMap(map);

      const iw = new window.kakao.maps.InfoWindow({
        content: `<div style="padding:8px 12px;font-weight:700;color:#0a1d38;font-size:13px;line-height:1.4;">${SITE.name}<br/><span style="font-weight:400;color:#476fa9;">${SITE.address}</span></div>`,
      });
      iw.open(map, marker);

      // 주소로 정확한 좌표 보정 시도 (서비스 라이브러리 필요)
      if (window.kakao.maps.services?.Geocoder) {
        const geocoder = new window.kakao.maps.services.Geocoder();
        geocoder.addressSearch(SITE.address, (result: any, status: any) => {
          if (status === window.kakao.maps.services.Status.OK && result[0]) {
            const ll = new window.kakao.maps.LatLng(
              Number(result[0].y),
              Number(result[0].x),
            );
            map.setCenter(ll);
            marker.setPosition(ll);
          }
        });
      }
    });
  };

  useEffect(() => {
    if (ready) init();
  }, [ready]);

  if (!apiKey || apiKey === "YOUR_KAKAO_MAP_JS_KEY_HERE") {
    return (
      <div className="aspect-[16/9] rounded-2xl bg-cream-100 border border-dashed border-bronze-300 flex flex-col items-center justify-center text-center p-6">
        <div className="text-3xl">🗺️</div>
        <div className="mt-2 font-bold text-navy-700">
          카카오맵 API 키 설정 필요
        </div>
        <div className="mt-1 text-sm text-navy-500 max-w-md">
          <code>.env.local</code> 파일에{" "}
          <code className="px-1.5 py-0.5 bg-cream-50 rounded border border-cream-300 text-navy-800">
            NEXT_PUBLIC_KAKAO_MAP_KEY
          </code>
          를 입력하면 지도가 표시됩니다.
        </div>
        <a
          href={`https://map.kakao.com/?q=${encodeURIComponent(SITE.address)}`}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 bg-navy-700 hover:bg-navy-800 text-cream-50 px-4 py-2 rounded-full text-sm font-bold transition"
        >
          카카오맵 길찾기 →
        </a>
      </div>
    );
  }

  return (
    <>
      <Script
        src={`//dapi.kakao.com/v2/maps/sdk.js?appkey=${apiKey}&autoload=false&libraries=services`}
        strategy="afterInteractive"
        onReady={() => setReady(true)}
        onError={() => setError("지도를 불러오지 못했습니다.")}
      />
      {error ? (
        <div className="aspect-[16/9] rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center text-red-700">
          {error}
        </div>
      ) : (
        <div
          ref={mapRef}
          className="aspect-[16/9] rounded-2xl overflow-hidden border border-cream-200 shadow-card"
        />
      )}
      <a
        href={`https://map.kakao.com/?q=${encodeURIComponent(SITE.address)}`}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 text-navy-700 hover:text-bronze-500 text-sm font-bold transition"
      >
        카카오맵에서 길찾기 →
      </a>
    </>
  );
}
