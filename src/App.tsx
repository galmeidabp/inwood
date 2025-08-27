import { Categories } from "./components/Categories/Categories";
import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import "./index.css";

export function App() {
  return (
    <div>
      <Header />

      <Hero />
      <Categories />
    </div>
  )
}
