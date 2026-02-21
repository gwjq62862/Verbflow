import {
    BookOpen,
    Layers,
    MessageSquareText,
    Bookmark,

    LayoutDashboard,
    Mic,
} from "lucide-react";

const features = [
    {
        icon: Layers,
        title: "Topic-Based Structure",
        description:
            "Phrasal verbs organized by real-life topics like Work, Travel, and Relationships.",
    },
    {
        icon: BookOpen,
        title: "Clear Meanings",
        description:
            "Simple explanations and natural example sentences you can actually use.",
    },
    {
        icon: MessageSquareText,
        title: "Real-Life Context",
        description:
            "Examples inspired by everyday conversations and movies.",
    },
    {
        icon: Mic,
        title: "Natural English",
        description:
            "Learn how native speakers really use phrasal verbs in daily speech.",
    },
    {
        icon: Bookmark,
        title: "Save for Review",
        description:
            "Bookmark verbs and build your own personal study list.",
    },
    {
        icon: LayoutDashboard,
        title: "Clean Interface",
        description:
            "Fast, focused design without distractions.",
    },
];


const Features = () => {
    return (
        <div className="flex min-h-screen items-center justify-center py-12">
            <div>
                <h2 className="text-center font-semibold text-4xl tracking-tight sm:text-5xl">
                    Unleash Your Creativity
                </h2>
                <div className="mx-auto mt-10 grid max-w-(--breakpoint-lg) gap-6 px-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                        <div
                            className="flex flex-col rounded-xl border px-5 py-6"
                            key={feature.title}
                        >
                            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                                <feature.icon className="size-5" />
                            </div>
                            <span className="font-semibold text-lg">{feature.title}</span>
                            <p className="mt-1 text-[15px] text-foreground/80">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Features;
