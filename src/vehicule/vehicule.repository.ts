import { Injectable } from '@nestjs/common';
import { PhareRepository } from '../phare/phare.repository';
import { AudioRepository } from '../audio/audio.repository';

@Injectable()
export class VehiculeRepository {
  constructor(
    private readonly phareRepository: PhareRepository,
    private readonly audioRepository: AudioRepository,
  ) {}

  operate() {
    this.phareRepository.turnOn();
    this.audioRepository.playMusic();
    console.log('Véhicule en fonctionnement');
  }
}