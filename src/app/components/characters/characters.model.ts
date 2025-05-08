import { ILocation } from "../location/location.model";
import { IPagination } from "../utils/pagination.model";

export interface ICharacter {
    id: string;
    type: string;
    attributes: {
      name: string;
      house: string;
      born: string;
      species: string;
      gender: string;
      image: string;
      patronus: string;
      
    };
  }
  
  export interface ICharacterResponse {
    info: IPagination,
    results: ICharacter[]
  }