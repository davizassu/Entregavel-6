import { useState, useEffect } from 'react'
import CardPokemon from './components/CardPokemon'
import TelaNaoEncontrado from './components/TelaNaoEncontrado'

function App() {
  const [busca, setBusca] = useState('')
  const [termoBuscado, setTermoBuscado] = useState('pikachu')
  const [pokemon, setPokemon] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [naoEncontrado, setNaoEncontrado] = useState(false)

  async function buscarPokemon(nomeOuId) {
    const termoFormatado = String(nomeOuId).toLowerCase().trim()
    if (!termoFormatado) return

    setTermoBuscado(termoFormatado)
    setCarregando(true)
    setErro('')
    setNaoEncontrado(false)

    // O bloco try/catch/finally tenta buscar na API, captura falhas de rede/servidor e encerra o loading no final
    try {
      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(termoFormatado)}`
      )

      // Tratamento especial para status 404 (Pokémon não existe na PokeAPI)
      if (resposta.status === 404) {
        setPokemon(null)
        setNaoEncontrado(true)
        return
      }

      // Validação obrigatória de HTTP: o fetch só cai no catch sozinho em erro de rede, então checamos resposta.ok
      if (!resposta.ok) {
        throw new Error('Erro inesperado no servidor da PokeAPI.')
      }

      const dados = await resposta.json()
      setPokemon(dados)
    } catch (erroCapturado) {
      setPokemon(null)
      setErro('Falha na conexão com a PokeAPI. Verifique sua internet e tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  // O useEffect com array vazio [] roda apenas uma vez quando a página abre, carregando o Pokémon inicial
  useEffect(() => {
    buscarPokemon('pikachu')
  }, [])

  function enviarBusca(evento) {
    evento.preventDefault()
    const termoLimpo = busca.toLowerCase().trim()
    if (!termoLimpo) return
    buscarPokemon(termoLimpo)
  }

  function limparBusca() {
    setBusca('')
    setErro('')
    setNaoEncontrado(false)
    buscarPokemon('pikachu')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-red-600 mb-2">
          Buscador de Pokémon
        </h1>
        <p className="text-center text-gray-600 mb-6 text-sm">
          Digite o nome ou o número do Pokémon na Pokédex
        </p>

        {/* Formulário de busca */}
        <form onSubmit={enviarBusca} className="flex gap-2 mb-6">
          <input
            type="text"
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
            placeholder="Ex: pikachu ou 25"
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-gray-800 focus:outline-none focus:border-red-500"
          />
          <button
            type="submit"
            disabled={carregando}
            className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-semibold px-4 py-2 rounded cursor-pointer"
          >
            Buscar
          </button>
        </form>

        {/* Estado de Carregamento (Loading) */}
        {carregando && (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600 font-medium">Carregando Pokémon...</p>
          </div>
        )}

        {/* Estado de Erro de Conexão ou Servidor (Error) */}
        {!carregando && erro && (
          <div className="bg-red-100 border border-red-300 text-red-800 rounded-lg p-5 text-center">
            <p className="font-bold mb-1">Erro na conexão</p>
            <p className="text-sm mb-4">{erro}</p>
            <button
              type="button"
              onClick={() => buscarPokemon(termoBuscado)}
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded cursor-pointer"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {/* Estado de Não Encontrado (404) */}
        {!carregando && naoEncontrado && (
          <TelaNaoEncontrado
            termoBuscado={termoBuscado}
            limparBusca={limparBusca}
          />
        )}

        {/* Estado de Sucesso (Card do Pokémon) */}
        {!carregando && !erro && !naoEncontrado && pokemon && (
          <CardPokemon pokemon={pokemon} />
        )}
      </div>
    </div>
  )
}

export default App
