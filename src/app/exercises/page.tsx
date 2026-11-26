
import Navbar from "../components/Navbar";

const exercises = [
    {
        name: "Flat Bench Press",
        description: "A basic upper body exercise to strengthen your chest, shoulders, and triceps.",
        video: "/videos/Flatbench -video.mp4"
    },
    {
        name: "Squats",
        description: "A lower body exercise that targets your quads, hamstrings, and glutes.",
        video: "/videos/squat-video.mp4"
    },
    {
        name: "Deadlifts",
        description: "A compound exercise that targets your lower back, glutes, hamstrings, and core.",
        video: "/videos/deadlift-video.mp4"
    },
    {
        name: "Incline Bench Press",
        description: "An upper body exercise that targets your chest, shoulders, and triceps.",
        video: "/videos/incline-bench-video.mp4"
    },
    {
        name: "Bent over Rows",
        description: "An upper body exercise that targets your back, shoulders, and biceps.",
        video: "/videos/bent-over-row-v2.mp4"
    }
];

export default function ExercisesPage() {
    return (
        <main className="app-shell text-slate-800">
            <div className="px-4">
                <Navbar />
            </div>

            <div className="mx-auto max-w-6xl px-4 pb-16">
                <header className="py-10 text-center">
                    <p className="mb-4 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-emerald-700">
                        Exercise library
                    </p>
                    <h1 className="text-4xl font-bold text-slate-900 md:text-6xl">Exercises</h1>
                    <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-700 md:text-xl">
                        Explore a variety of exercises to help you stay fit and healthy.
                    </p>
                </header>

                <section className="mt-4">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {exercises.map((exercise) => (
                            <article
                                key={exercise.name}
                                className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-[0_18px_35px_-30px_rgba(15,23,42,0.8)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_38px_-28px_rgba(16,185,129,0.5)]"
                            >
                                <h2 className="text-2xl font-semibold text-slate-900">{exercise.name}</h2>
                                <p className="mt-3 text-slate-700">{exercise.description}</p>
                                <video controls className="mt-4 w-full rounded-2xl border border-slate-200 bg-slate-100" loop>
                                    <source src={exercise.video} type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}