import Header from "@/components/Header";
import TextToSpeechPanel from "@/components/TextToSpeechPanel";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
          The most realistic voice AI platform
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
          AI voice models and products powering millions of developers, creators, and enterprises.
        </p>

        <div className="mt-8">
          <TextToSpeechPanel />
        </div>
      </section>
    </main>
  );
}
