"use client";

import { Button, Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/react";
import ModalCloseButton from "@/components/ModalCloseButton";
import { getButtonClasses } from "@/utils/buttonClasses/buttonClasses";
import { ICard } from "@/types/card";
import { maskIban } from "@/utils/maskIban";

interface PrimaryCardModalProps {
  card: ICard | null;
  isOpen: boolean;
  isLoading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function PrimaryCardModal({
  card,
  isOpen,
  isLoading,
  onClose,
  onConfirm,
}: PrimaryCardModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      placement="center"
      hideCloseButton>
      <ModalContent className="max-w-[560px] rounded-[16px] px-[24px] pb-[40px] pt-[48px]">
        <div className="text-primary">
          <ModalCloseButton onClose={onClose} className="right-4 top-4" />
        </div>

        <ModalHeader className="pb-[8px] text-center">
          <h2 className="w-full text-[20px] font-[600] leading-[1.4] text-gray-900 md:text-[24px]">
            Змінити основну картку?
          </h2>
        </ModalHeader>

        <ModalBody className="items-center gap-[24px] text-center">
          <p className="max-w-[400px] text-[14px] font-[400] leading-[1.4] text-gray-900 md:text-[16px]">
            З цього моменту ви будете отримувати кошти на обрану картку{" "}
            {maskIban(card?.iban)}
          </p>

          <Button
            type="button"
            isLoading={isLoading}
            onPress={onConfirm}
            className={`${getButtonClasses("primary", false)} h-[48px] max-w-[304px] text-[16px] font-[400]`}>
            Зберегти зміни
          </Button>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
