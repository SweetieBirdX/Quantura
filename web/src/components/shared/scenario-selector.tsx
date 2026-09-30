import { scenarios } from '@/data/catalog'
import { useDemoSelector } from '@/app/use-demo'

export function ScenarioSelector() {
  const selected = useDemoSelector(state => state.selectedScenario)
  const setScenario = useDemoSelector(state => state.setScenario)
  return <div className="scenario-selector" role="group" aria-label="Senaryo görünümü">{scenarios.map(item => <button type="button" key={item.id} aria-pressed={selected === item.id} onClick={() => setScenario(item.id)}><span>{item.number}</span>{item.label}</button>)}</div>
}
