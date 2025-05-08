import { Component, OnInit } from '@angular/core';
import { ICharacter } from './characters.model';
import { IPagination } from 'C:/Users/borra/OneDrive/Escritorio/Curso 1 DAW/Entornos/Angular/proyectofinal-HP/HarryPotter/src/app/components/utils/pagination.model';
import { CharacterService } from './character.service';
import { NgIf } from '@angular/common';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CharacterDetailModalComponent } from '../shared/character-detail-modal/character-detail-modal.component';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [NgIf, PaginatorModule],
  templateUrl: './characters.component.html',
  styleUrl: './characters.component.scss',
  providers: [DialogService]
})
export class CharactersComponent implements OnInit{
  characters: ICharacter[] = [];
  info: IPagination | null = null;
  currentPage: number = 1;
  totalRecords = 0;
  rows = 20;
  first = 0;

  modalRef: DynamicDialogRef | undefined;  

  constructor(private characterService: CharacterService, private dialogService: DialogService){}

  ngOnInit(): void {
    this.getAllCharacters(); 
  }
  getAllCharacters(): void {
    this.characterService.getAllCharacters(this.currentPage).subscribe({
      next: (res) => {
        this.characters = res.body!.results;
        this.info = res.body!.info;
        this.totalRecords = this.info.count;
        // console.log('llamada completada');
        // console.log(this.characters);
      }
    });
  }
  onPageChange(event: PaginatorState): void {
    this.currentPage = (event.page ?? 0) + 1;
    this.getAllCharacters();
  }

  showDetails(characterId: number): void {
    this.modalRef = this.dialogService.open(CharacterDetailModalComponent, {
      data: {
        id: characterId
    },
    width: '50vw',
    showHeader: false,
    focusOnShow: false
    });
  }
}
