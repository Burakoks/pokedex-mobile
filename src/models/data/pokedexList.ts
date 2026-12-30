interface Pokemon{
    id:number,
    name:string,
    types:string[]
}
interface PokedexList{
    pokedexList:Pokemon[]
}

export type {PokedexList,Pokemon}