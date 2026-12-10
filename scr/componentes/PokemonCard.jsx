export default function PokemonCard({ pokemon }) {
  return (
    <div className="rounded-2xl bg-white p-6 text-center shadow-lg">
      <img
        src={pokemon.sprites.other['official-artwork'].front_default}
        alt={pokemon.name}
        className="mx-auto h-40 w-40"
      />
      <p className="text-sm text-slate-400">#{pokemon.id}</p>
      <h2 className="text-2xl font-bold capitalize text-slate-800">{pokemon.name}</h2>

      <div className="mt-3 flex justify-center gap-2">
        {pokemon.types.map((t) => (
          <span key={t.type.name} className="rounded-full bg-red-100 px-3 py-1 text-sm capitalize text-red-700">
            {t.type.name}
          </span>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg bg-slate-100 p-3">
          <p className="text-slate-400">Altura</p>
          <p className="font-semibold">{pokemon.height / 10} m</p>
        </div>
        <div className="rounded-lg bg-slate-100 p-3">
          <p className="text-slate-400">Peso</p>
          <p className="font-semibold">{pokemon.weight / 10} kg</p>
        </div>
      </div>
    </div>
  )
}