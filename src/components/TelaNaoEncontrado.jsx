function TelaNaoEncontrado({ termoBuscado, limparBusca }) {
  return (
    <div className="bg-white border border-yellow-300 rounded-lg p-6 text-center shadow">
      <h2 className="text-lg font-bold text-gray-800 mb-2">
        Pokémon não encontrado
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Nenhum Pokémon foi encontrado com o nome ou número{' '}
        <strong>"{termoBuscado}"</strong>.
      </p>
      <button
        type="button"
        onClick={limparBusca}
        className="bg-gray-800 hover:bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded cursor-pointer"
      >
        Limpar
      </button>
    </div>
  )
}

export default TelaNaoEncontrado
