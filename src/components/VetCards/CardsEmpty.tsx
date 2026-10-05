"use client";

import Image from "next/image";
import { Button } from "@heroui/react";
import Icon from "@/components/Icon";

interface CardsEmptyProps {
  onAddCard: () => void;
}

export default function CardsEmpty({ onAddCard }: CardsEmptyProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[24px] px-[16px]">
      <Image
        src="/CardsEmpty.svg"
        alt=""
        aria-hidden="true"
        width={128}
        height={128}
        className="h-[88px] w-[88px] md:h-[128px] md:w-[128px]"
      />

      <div className="flex flex-col items-center gap-[32px]">
        <div className="flex w-full max-w-[441px] flex-col items-center gap-[8px] text-center text-gray-900">
          <p className="text-[20px] font-[500] leading-normal md:text-[24px]">
            Ви ще не додали жодної картки :(
          </p>
          <p className="text-[16px] font-[400] leading-normal">
            Додавайте картку, для зарахування коштів за консультації
          </p>
        </div>

        <Button
          type="button"
          onPress={onAddCard}
          startContent={
            <Icon
              sprite="/sprites/sprite-sistem.svg"
              id="icon-plus"
              width="20px"
              height="20px"
              className="stroke-primary-700 text-primary-700"
            />
          }
          className="h-[48px] w-[216px] rounded-[8px] border-[1px] border-primary-700 bg-background px-[24px] text-[16px] font-[500] text-primary-700">
          Додати картку
        </Button>
      </div>
    </div>
  );
}
