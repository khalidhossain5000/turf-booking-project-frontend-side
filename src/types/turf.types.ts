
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




 type TSportType = "FOOTBALL" | "CRICKET" | "BADMINTON";

// Data needed to create a turf
export interface ICreateTurf {
  data:{
    name: string;
  city: string;
  area: string;
  address: string;
  description?: string;
  sportTypes: TSportType[];
  pricePerHour: number;
  openHour: number;
  closeHour: number;
  },
  image:File
}

// Data for updating a turf: any field can be skipped
export type IUpdateTurfPayload = Partial<ICreateTurf>;