"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { ICard } from "@/types/card";
import { maskIban } from "@/utils/maskIban";

interface CardItemProps {
  card: ICard;
  onMakePrimary: (card: ICard) => void;
}

export default function CardItem({ card, onMakePrimary }: CardItemProps) {
  const fullName = [card.surname, card.name, card.patronymic]
    .filter(Boolean)
    .join(" ");

  return (
    <li className="flex flex-col gap-[12px] rounded-[8px] border-[1px] border-primary-200 bg-background p-[16px]">
      <p className="text-[16px] font-[400] leading-[1.4] text-gray-900">
        {fullName}
      </p>

      <p className="flex items-center gap-[8px] text-[14px] font-[400] leading-[1.4]">
        <span className="text-gray-500">IBAN</span>
        <span className="text-gray-900">{maskIban(card.iban)}</span>
      </p>

      <div className="flex items-center justify-between gap-[8px]">
        <label className="flex cursor-pointer items-center gap-[8px] text-[14px] font-[400] leading-[1.4] text-gray-900">
          <input
            type="radio"
            name="primary-card"
            checked={card.isPrimary}
            onChange={() => onMakePrimary(card)}
            className="h-[16px] w-[16px] cursor-pointer accent-primary-700"
          />
          {card.isPrimary ? "Основна" : "Зробити основною"}
        </label>

        <Link
          href={`/vet/cards/edit-card/${card.id}`}
          aria-label="Редагувати картку"
          className="flex items-center">
          <Icon
            sprite="/sprites/sprite-sistem.svg"
            id="icon-pen"
            width="20px"
            height="20px"
            className="stroke-primary-700 text-primary-700 hover:stroke-primary-900"
          />
        </Link>
      </div>
    </li>
  );
}
