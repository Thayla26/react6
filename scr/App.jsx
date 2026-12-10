
import { useEffect, useState } from 'react'
import PokemonCard from './components/PokemonCard.jsx'

export default function App() {
  const [busca, setBusca] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [status, setStatus] = useState('idle') // idle | loading | error | notfound | success

  // Parte 1: função assíncrona com async/await
  async function buscarPokemon(nome) {
    setStatus('loading')
    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase().trim()}`)

      // Parte 3: a API retorna 404 quando o Pokémon não existe
      if (resposta.status === 404) {
        setStatus('notfound')
        return
      }
      // fetch não dá erro sozinho em 404/500, então conferimos o response.ok
      if (!resposta.ok) throw new Error('Erro na requisição')

      const dados = await resposta.json()
      setPokemon(dados)
      setStatus('success')
    } catch (erro) {
      console.error(erro)
      setStatus('error')
    }
  }

  // Parte 1: chamada dentro do useEffect, ao abrir a página
  useEffect(() => {
    buscarPokemon('pikachu')
  }, [])

  // Parte 2: a busca do formulário fica no evento de submit
  function handleSubmit(e) {
    e.preventDefault()
    if (!busca.trim()) return
    buscarPokemon(busca)
  }

  // Parte 3: botão Limpar reseta a busca
  function limpar() {
    setBusca('')
    setPokemon(null)
    setStatus('idle')
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-md">
        <h1 className="text-center text-3xl font-bold text-slate-800">Buscador de Pokémon</h1>
        <p className="mt-1 text-center text-slate-500">Dados da PokeAPI</p>

        <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Ex.: charmander ou 25"
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-red-500"
          />
          <button type="submit" className="rounded-lg bg-red-500 px-4 py-2 font-semibold text-white hover:bg-red-600">
            Buscar
          </button>
        </form>

        <div className="mt-8">
          {status === 'loading' && (
            <div className="flex flex-col items-center gap-3 text-slate-500">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-red-500"></div>
              <p>Carregando...</p>
            </div>
          )}

          {status === 'error' && (
            <div className="rounded-xl bg-red-100 p-6 text-center text-red-700">
              <p className="font-semibold">Erro na conexão.</p>
              <p className="text-sm">Verifique sua internet e tente de novo.</p>
            </div>
          )}

          {status === 'notfound' && (
            <div className="rounded-xl bg-white p-6 text-center shadow">
              <p className="text-4xl">🔍</p>
              <p className="mt-2 font-semibold text-slate-800">Pokémon não encontrado</p>
              <p className="text-sm text-slate-500">Confira o nome e tente outra vez.</p>
              <button onClick={limpar} className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-white hover:bg-slate-700">
                Limpar
              </button>
            </div>
          )}

          {status === 'success' && pokemon && <PokemonCard pokemon={pokemon} />}

          {status === 'idle' && (
            <p className="text-center text-slate-500">Digite o nome de um Pokémon para começar.</p>
          )}
        </div>
      </div>
    </div>
  )
}