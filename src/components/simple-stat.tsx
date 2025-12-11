import { SmallStat } from "@/types/small-stat";

export default function SimpleStat({ stats }: { stats: SmallStat[] }) {
  const splitTextIntoTwoLines = (text: string) => {
    const words = text.split(" ");
    const midPoint = Math.ceil(words.length / 2);
    const firstLine = words.slice(0, midPoint).join(" ");
    const secondLine = words.slice(midPoint).join(" ");
    return { firstLine, secondLine };
  };

  return (
    <div className="flex justify-between items-center mt-3 w-5/6">
      {stats.map((stat, index) => {
        const { firstLine, secondLine } = splitTextIntoTwoLines(stat.details);
        return (
          <div key={index}>
            <div className="text-[30px] text-black">{stat.value}</div>
            <div className="text-[20px] font-medium text-black">
              {firstLine}
              <br />
              {secondLine}
            </div>
          </div>
        );
      })}
    </div>
  );
}
