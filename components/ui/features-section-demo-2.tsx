import { cn } from "@/lib/utils";
import {
  IconAdjustmentsBolt,
  IconRouteAltLeft,
  IconVideo,
  IconPlug,
  IconTrendingUp,
  IconRocket,
} from "@tabler/icons-react";

export default function FeaturesSectionDemo() {
  const features = [
    {
      title: "Offer & ICP Alignment",
      description: "We define who you should be attracting and who should be filtered out.",
      icon: <IconAdjustmentsBolt />,
    },
    {
      title: "Content Strategy",
      description: "A clear roadmap of SEO videos, authority pieces, and conversion assets.",
      icon: <IconRouteAltLeft />,
    },
    {
      title: "Nurture Video Library",
      description: "Strategic videos that answer objections, show proof, and warm prospects.",
      icon: <IconVideo />,
    },
    {
      title: "Funnel Integration",
      description: "Your YouTube content plugs directly into your sales process: Website, Calendly, Email, LinkedIn, Retargeting.",
      icon: <IconPlug />,
    },
    {
      title: "Optimisation",
      description: "We double down on what actually drives booked calls.",
      icon: <IconTrendingUp />,
    },
    {
      title: "Scale & Growth",
      description: "Expand your reach and continuously improve your YouTube presence for long-term success.",
      icon: <IconRocket />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative z-10 py-10 gap-4 w-full">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature border-border",
        (index === 0 || index === 3) && "lg:border-l border-border"
      )}
    >
      {index < 3 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-muted/50 dark:from-muted/30 to-transparent pointer-events-none" />
      )}
      {index >= 3 && index < 6 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-muted/50 dark:from-muted/30 to-transparent pointer-events-none" />
      )}

      <div className="mb-4 relative z-10 px-10 text-muted-foreground [&>svg]:w-7 [&>svg]:h-7">
        {icon}
      </div>

      <div className="text-lg md:text-xl font-bold mb-3 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-muted group-hover/feature:bg-primary transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-foreground">
          {title}
        </span>
      </div>

      <p className="text-sm md:text-base text-muted-foreground max-w-sm relative z-10 px-10 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

