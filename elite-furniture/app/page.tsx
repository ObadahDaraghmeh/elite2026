import HeroPortal from "@/components/HeroPortal";
import EliteMeaning from "@/components/EliteMeaning";
import WeeklyMarquee from "@/components/WeeklyMarquee";

export default function HomePage() {
  return (
    <div className="pb-28">
      <HeroPortal />

      <div className="mx-auto max-w-7xl px-4 py-12">
        <EliteMeaning />
        <WeeklyMarquee />
      </div>
    </div>
  );
}
