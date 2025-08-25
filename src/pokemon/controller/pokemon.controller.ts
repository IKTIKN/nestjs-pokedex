import { Controller, Get, Post, Param, Body, Delete } from '@nestjs/common';
import { PokemonService } from '../service/pokemon.service';
import { Pokemon } from '../schema/pokemon.schema';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get()
  async findAll(): Promise<Pokemon[]> {
    return this.pokemonService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Pokemon | null> {
    return this.pokemonService.findOne(+id);
  }

  @Post()
  async create(@Body() pokemon: Pokemon): Promise<Pokemon> {
    return this.pokemonService.create(pokemon);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.pokemonService.remove(+id);
  }
}
