"use client";
import { Shell } from "@/components/Shell";
import { useApp } from "@/lib/store";
import { ScrollProgress } from "@/components/ui";
import Aurora from "@/components/templates/Aurora";
import Glass from "@/components/templates/Glass";
import Neon from "@/components/templates/Neon";
import Bento from "@/components/templates/Bento";
import Terminal from "@/components/templates/Terminal";
import Soft from "@/components/templates/Soft";

function View() {
  const { tpl } = useApp();
  return (
    <main>
      {tpl === "aurora" && <Aurora />}
      {tpl === "glass" && <Glass />}
      {tpl === "neon" && <Neon />}
      {tpl === "bento" && <Bento />}
      {tpl === "terminal" && <Terminal />}
      {tpl === "soft" && <Soft />}
    </main>
  );
}

export default function Page() {
  return (
    <Shell>
      <ScrollProgress />
      <View />
    </Shell>
  );
}
