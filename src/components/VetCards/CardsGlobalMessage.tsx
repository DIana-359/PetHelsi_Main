"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { GlobalMessage } from "@/components/MyPet/GlobalMessage";

type GlobalMessageType = {
  message: string;
  variant?: "success" | "warning";
};

const MESSAGES: Record<string, GlobalMessageType> = {
  created: { message: "Нову картку успішно додано!", variant: "success" },
  updated: { message: "Ваші дані успішно збережені", variant: "success" },
  deleted: { message: "Картку успішно видалено", variant: "success" },
};

export default function CardsGlobalMessage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [globalMessage, setGlobalMessage] = useState<GlobalMessageType | null>(
    null,
  );
  const paramsString = searchParams.toString();

  useEffect(() => {
    const key = Object.keys(MESSAGES).find((k) => searchParams.get(k) === "1");
    if (!key) return;

    setGlobalMessage(MESSAGES[key]);
    router.replace("/vet/cards");
  }, [paramsString, router, searchParams]);

  if (!globalMessage) return null;

  return (
    <GlobalMessage
      visible
      onClose={() => setGlobalMessage(null)}
      message={globalMessage.message}
      variant={globalMessage.variant}
    />
  );
}
