import Counter from "@/components/Counter";
import Header from "@/components/Header";

export default function Home() {
  console.log("Header Component")
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <p>Next.js Rendering</p>
      <Header></Header>
      <Counter></Counter>
    </div>
  );
}
