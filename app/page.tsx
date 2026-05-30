import ScrollLine from "@/components/ScrollLine";

export default function HomePage() {
  return (
    <main>
      <div className="flex items-center justify-center bg-black min-h-screen text-green-200 text-3xl ">
        Scroll down to see the indecator 👻
      </div>

      <ScrollLine />
      <div className="h-140 text-2xl flex items-center justify-center">
        👻👻 End here 👻👻
      </div>
    </main>
  );
}
