function CardPokemon({ pokemon }) {
  // Pega a arte oficial do Pokémon ou o sprite padrão caso a oficial não exista
  const imagem =
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.front_default

  return (
    <div className="bg-white rounded-lg shadow p-6 text-center">
      <span className="inline-block bg-gray-100 text-gray-600 text-sm font-bold px-3 py-1 rounded-full mb-2">
        #{pokemon.id}
      </span>

      {imagem && (
        <img
          src={imagem}
          alt={pokemon.name}
          className="w-40 h-40 mx-auto my-2"
        />
      )}

      <h2 className="text-2xl font-bold capitalize text-gray-800 mb-3">
        {pokemon.name}
      </h2>

      {/* Lista de tipos do Pokémon */}
      <div className="flex justify-center gap-2 mb-4">
        {pokemon.types.map((item) => (
          <span
            key={item.type.name}
            className="bg-red-100 text-red-700 text-xs font-semibold uppercase px-3 py-1 rounded-full"
          >
            {item.type.name}
          </span>
        ))}
      </div>

      {/* Altura (convertida para metros) e Peso (convertido para kg) */}
      <div className="grid grid-cols-2 gap-3 bg-gray-50 rounded-lg p-3 text-sm">
        <div>
          <p className="text-gray-500">Altura</p>
          <p className="font-bold text-gray-800">{pokemon.height / 10} m</p>
        </div>
        <div>
          <p className="text-gray-500">Peso</p>
          <p className="font-bold text-gray-800">{pokemon.weight / 10} kg</p>
        </div>
      </div>
    </div>
  )
}

export default CardPokemon
