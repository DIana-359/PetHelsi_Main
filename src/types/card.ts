export interface ICard {
  id: number;
  surname: string;
  name: string;
  patronymic: string;
  iban: string;
  tin: string;
  isPrimary: boolean;
}

export type CardPayload = Omit<ICard, "id">;
