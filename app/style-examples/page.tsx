import type { Metadata } from "next";
import { CityTriggerExamples } from "@/components/city-trigger-examples";
import { FooterExamples } from "@/components/footer-examples";

export const metadata: Metadata = {
  title: "Right-edge triggers",
  robots: { index: false, follow: false },
};

export default function StyleExamplesPage() {
  return (
    <>
    <div className="mx-auto max-w-[880px] px-6 py-16">
      <p className="text-[12px] uppercase tracking-[0.16em] text-stone">样式示例</p>
      <h1 className="mt-3 max-w-[12em] text-[clamp(40px,5vw,64px)] leading-[0.96]">右侧触发器</h1>
      <p className="mt-5 max-w-[36rem] text-[17px] leading-relaxed text-ink-soft">
        同一张街景。往下到第 10 条是一组书脊、琴键和树形风琴。点一条主题，名单在旁边打开。再往下是页脚的另外四种收法。
      </p>
      <CityTriggerExamples />
    </div>
    <FooterExamples />
    </>
  );
}
