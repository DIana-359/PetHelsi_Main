"use client";

import { Button, Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/react";
import ModalCloseButton from "@/components/ModalCloseButton";
import { getButtonClasses } from "@/utils/buttonClasses/buttonClasses";

interface DeleteCardModalProps {
  isOpen: boolean;
  isLoading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteCardModal({
  isOpen,
  isLoading,
  onClose,
  onConfirm,
}: DeleteCardModalProps) {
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
            Видалити картку?
          </h2>
        </ModalHeader>

        <ModalBody className="items-center gap-[24px] text-center">
          <p className="max-w-[400px] text-[14px] font-[400] leading-[1.4] text-gray-900 md:text-[16px]">
            Після видалення поточної картки ви можете додати нову
          </p>

          {/* The design puts the destructive action first and primary-styled,
              unlike DeletePetModal where cancel leads. */}
          <div className="flex w-full max-w-[304px] flex-col gap-[8px]">
            <Button
              type="button"
              isLoading={isLoading}
              onPress={onConfirm}
              className={`${getButtonClasses("primary", false)} h-[48px] text-[16px] font-[400]`}>
              Видалити картку
            </Button>

            <Button
              type="button"
              onPress={onClose}
              className={`${getButtonClasses("secondary", false)} h-[48px] text-[16px] font-[400]`}>
              Скасувати
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
