import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

const AboutCharts = () => {
  const strategyData = [
    { name: "Software & Web Engineering", value: 32, color: "#00D9FF" },
    { name: "Client Growth & Marketing", value: 24, color: "#35E6FF" },
    { name: "UI/UX & Brand Systems", value: 18, color: "#3478F6" },
    { name: "Business Setup & Advisory", value: 14, color: "#C7D2DE" },
    { name: "Cloud & Security Audits", value: 12, color: "#1C3452" },
  ];

  const metrics = [
    { metric: "50+", label: "Projects Delivered" },
    { metric: "30+", label: "Happy Clients" },
    { metric: "100%", label: "Quality & Support" },
    { metric: "7", label: "Core Business Pillars" },
  ];

  const CustomTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{ name?: string; value?: number }>;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="z-50 rounded-xl border border-[#00D9FF]/45 bg-[#071525] px-4 py-2.5 shadow-xl">
          <p className="text-xs font-semibold text-white">{payload[0].name}</p>
          <p className="font-display text-lg font-bold tabular-nums text-[#35E6FF]">
            {payload[0].value}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <Card className="border-0 bg-transparent shadow-none">
        <CardHeader className="px-2 text-center sm:px-4">
          <CardTitle className="font-display text-xl font-bold text-white sm:text-2xl">
            360° Delivery{" "}
            <span className="font-editorial font-normal italic text-[#35E6FF]">
              Allocation
            </span>
          </CardTitle>
          <CardDescription className="text-xs text-[#C7D2DE] sm:text-sm">
            Illustrative delivery capability mix showing how our multidisciplinary engineering, design, and advisory teams balance client engagements
          </CardDescription>
        </CardHeader>
        <CardContent className="px-1 sm:px-4">
          <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-14">
            <div className="h-[230px] w-full max-w-[260px] sm:h-[270px] sm:max-w-[290px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={strategyData}
                    cx="50%"
                    cy="50%"
                    outerRadius="82%"
                    innerRadius="48%"
                    dataKey="value"
                    label={false}
                    labelLine={false}
                    paddingAngle={3}
                    stroke="#071525"
                    strokeWidth={2}
                  >
                    {strategyData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        className="cursor-pointer transition-opacity hover:opacity-85"
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid w-full max-w-[440px] grid-cols-1 gap-2.5 sm:grid-cols-2 lg:max-w-[340px] lg:grid-cols-1">
              {strategyData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 rounded-xl border border-[#14283D] bg-[#071525] px-4 py-2.5"
                >
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-sm"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="flex-1 text-xs font-medium text-[#FFFFFF] sm:text-sm">
                    {item.name}
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-[#35E6FF] sm:text-sm">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {metrics.map((item) => (
          <Card
            key={item.label}
            className="pts-glass-dark relative overflow-hidden border-[#14283D] bg-[#071525] text-center transition-colors hover:border-[#00D9FF]/75"
          >
            <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
            <CardContent className="p-5">
              <div className="font-display text-2xl font-extrabold tabular-nums text-[#35E6FF] sm:text-3xl">
                {item.metric}
              </div>
              <div className="mt-1.5 text-xs font-medium text-[#C7D2DE] sm:text-sm">
                {item.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-4 text-center font-mono text-[11px] text-[#94A3B8]">
        Note: Percentage breakdown reflects illustrative practice allocation across typical multidisciplinary PTS engagements.
      </p>
    </div>
  );
};

export default AboutCharts;