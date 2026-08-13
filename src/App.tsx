import './App.css'
import NavBar from './components/NavBar';

function App() {
  return (
    <div className='relative min-h-screen text-white overflow-x-hidden'>
      <div className='absolute overflow-hidden pointer-events-none top-0 left-0 w-[200vw] h-full bg-radial-[at_52%_100%] from-bg-1 via-bg-2 to-bg-1 -z-10'></div>
      <header className='h-[128px] flex z-10'>
        <NavBar />
      </header>
      <main className='z-10'>
        <section id='home'></section>
        <section id='about-me'></section>
        <section id='projects'></section>
        <section id='skills'></section>
        <section id='experiences'></section>
        <section id='education'></section>
        <section id='contact-me'></section>
      </main>
      <footer>

      </footer>
    </div>
  )
}

export default App;