import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ICharacter, ICharacterResponse } from './characters.model';

@Injectable({
  providedIn: 'root'
})
export class CharacterService {
  resourceUrl = 'https://api.potterdb.com';

  constructor(private http: HttpClient) {}

  getAllCharacters(page: number): Observable<HttpResponse<ICharacterResponse>> {
    return this.http.get<ICharacterResponse>(`${this.resourceUrl}/v1/characters?page=${page}`, {observe: 'response'});
  }
  getCharacter(id: number): Observable<HttpResponse<ICharacter>> {
    return this.http.get<ICharacter>(`${this.resourceUrl}/v1/characters/${id}`, {observe: 'response'});
  }
} 
