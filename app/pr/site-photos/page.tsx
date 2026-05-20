import PageHero from "@/components/PageHero";
import CallToActionBand from "@/components/CallToActionBand";
import PhotoGallery from "./PhotoGallery";

export const metadata = {
  title: "현장 사진 | 성남 아이파크 디어반",
  description:
    "성남 아이파크 디어반 현장 사진 갤러리 — 외관, 내부, 호실 실사 사진",
};

export default function SitePhotosPage() {
  return (
    <>
      <PageHero
        eyebrow="04. PR CENTER"
        title="현장 사진"
        subtitle="실제 현장에서 촬영한 사진 — 호실 실사를 원하시면 사전예약 부탁드립니다."
        breadcrumbs={[{ label: "홍보센터" }, { label: "현장 사진" }]}
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <PhotoGallery />

          <p className="mt-8 text-xs text-navy-500">
            ※ 본 홈페이지에 사용된 사진 및 이미지 등은 소비자의 이해를 돕기
            위한 것으로 실제와 차이가 있을 수 있습니다. 호실 실사를 통해 직접
            확인해보시길 권장드립니다.
          </p>
        </div>
      </section>

      <CallToActionBand
        title="현장에서 직접 확인해보세요"
        subtitle="평형, 향, 동선까지 호실 실사 시 한 번에 확인하실 수 있습니다."
      />
    </>
  );
}
