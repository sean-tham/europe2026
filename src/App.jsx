import { CitySection } from './components/CitySection'

export default function App() {
  return (
    <main className="content">
      <CitySection cityName="London" />
      <CitySection cityName="Edinburgh" />
    </main>
  )
}
