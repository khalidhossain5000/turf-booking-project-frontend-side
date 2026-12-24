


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