
export type TTurf = {
  id: string;
  name: string;
  city: string;
  area: string;
  imageUrl: string | null;
  sportTypes: string[];
  pricePerHour: number;
  openHour: number;
  closeHour: number;
};




 export type TSportType = "FOOTBALL" | "CRICKET" | "BADMINTON";

 export interface ITurfData {
   name: string;
  city: string;
  area: string;
  address: string;
  description?: string;
  sportTypes: TSportType[];
  pricePerHour: number;
  openHour: number;
  closeHour: number;
}

 export interface ICreateTurf {
   data: ITurfData;
   image: File;
 }

 export interface ITurfDetails {
   id: string;
   name: string;
   city: string;
   area: string;
   address: string;
   description: string | null;
   sportTypes: TSportType[];
   pricePerHour: number;
   openHour: number;
   closeHour: number;
   imageUrl: string | null;
   isActive: boolean;
 }

 export type IUpdateTurfPayload = {
   data: Partial<ITurfData>;
   image?: File;
 };