import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pokemon, PokemonDocument } from '../schema/pokemon.schema';

@Injectable()
export class PokemonService {
  constructor(
    @InjectModel(Pokemon.name) private pokemonModel: Model<PokemonDocument>,
  ) {}

  async findAll(): Promise<Pokemon[]> {
    return this.pokemonModel.find().exec();
  }

  async findOne(id: number): Promise<Pokemon | null> {
    return this.pokemonModel.findOne({ id }).exec();
  }

  async create(pokemon: Pokemon): Promise<Pokemon> {
    const created = new this.pokemonModel(pokemon);
    return created.save();
  }

  async remove(id: number): Promise<void> {
    await this.pokemonModel.deleteOne({ id }).exec();
  }
}
