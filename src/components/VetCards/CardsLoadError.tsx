"use client";

import { Button } from "@heroui/react";
import { getButtonClasses } from "@/utils/buttonClasses/buttonClasses";

interface CardsLoadErrorProps {
  onRetry: () => void;
}

export default function CardsLoadError({ onRetry }: CardsLoadErrorProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[8px] px-[16px] text-center">
      <p className="text-[16px] font-[500] leading-[1.4] text-gray-900">
        Не вдалося завантажити картки
      </p>

      <p className="max-w-[441px] text-[14px] font-[400] leading-[1.4] text-gray-500">
        Ваші дані на місці — не вдалося лише їх отримати. Перевірте підключення
        та спробуйте ще раз.
      </p>

      <Button
        type="button"
        onPress={onRetry}
        className={`${getButtonClasses("secondary", false)} mt-[16px] h-[48px] w-[216px] text-[16px] font-[500]`}>
        Спробувати ще раз
      </Button>
    </div>
  );
}
