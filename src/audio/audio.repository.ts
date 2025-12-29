import { Injectable } from '@nestjs/common';
import { GenerateurRepository } from '../generateur/generateur.repository';

@Injectable()
export class AudioRepository {
  constructor(private readonly generateurRepository: GenerateurRepository) {}

  playMusic() {
    this.generateurRepository.generatePower();
    console.log('Musique en lecture');
  }
}