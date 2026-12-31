import Link from "next/link";
import { ArrowUpRight, Clock, Image as ImageIcon, Video } from "lucide-react";
import { HUB_TOOLS } from "@/lib/tools";

const TOOL_ICONS = {
  cardnews: ImageIcon,
  youtube: Video,
} as const;

export default function HomePage() {
  return (
    <div className="space-y-10 py-4 sm:py-8">
      <section className="max-w-2xl space-y-3">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#2E3327] bg-[#161813] px-3.5 py-1 text-xs font-medium tracking-wide text-[#A8C18A]">
          @thinker_farmer · soliforest.com
        </p>
        <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#F4F1E8] sm:text-4xl">
          maker-hub
        </h1>
        <p className="text-sm leading-relaxed text-[#B8B4A7] sm:text-base">
          현장의 기록을 스레드·유튜브 콘텐츠로 빠르게 정리하는 제작 도구
          허브입니다. 필요한 도구를 골라 바로 작업하거나, 추후 새 메이커를
          별도 라우트로 확장할 수 있습니다.
        </p>
      </section>

      <section
        className="grid gap-5 md:grid-cols-2"
        aria-label="콘텐츠 제작 도구 목록"
      >
        {HUB_TOOLS.map((tool) => {
          const Icon =
            TOOL_ICONS[tool.id as keyof typeof TOOL_ICONS] ?? ImageIcon;

          if (tool.status === "coming-soon") {
            return (
              <div
                key={tool.id}
                aria-disabled="true"
                className="flex flex-col justify-between rounded-2xl border border-[#23261E] bg-[#121410] p-6 opacity-70 sm:p-8"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2A2E24] bg-[#181A15] text-[#7D8074]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2C3026] bg-[#171914] px-3 py-1 text-xs font-medium text-[#8B8E82]">
                      <Clock className="h-3.5 w-3.5" />
                      {tool.badge}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-serif text-2xl font-semibold text-[#C9C6BA]">
                      {tool.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#85877C]">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#1F221B] pt-4 text-xs text-[#6F7267]">
                  <span>{tool.meta}</span>
                  <span>추가 예정</span>
                </div>
              </div>
            );
          }

          return (
            <Link
              key={tool.id}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#2E3327] bg-[#161813] p-6 transition-all hover:border-[#8BA870]/60 hover:bg-[#1B1E17] sm:p-8"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B4231] bg-[#1F221B] text-[#B8D19A] transition-colors group-hover:border-[#8BA870]/60">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#3F4B31] bg-[#22281C] px-3 py-1 text-xs font-medium text-[#B8D19A]">
                    {tool.badge}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-2xl font-semibold text-[#F4F1E8]">
                    {tool.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#B8B4A7]">
                    {tool.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#262A20] pt-4 text-xs text-[#A6A396]">
                <span>{tool.meta}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#F4F1E8] transition-transform group-hover:translate-x-0.5">
                  열기
                  <ArrowUpRight className="h-4 w-4 text-[#A8C18A]" />
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
