import { useState } from 'react'
import './App.css'
import { Menu } from '../components/ui/menu'
import { useMediaQuery } from 'react-responsive'
import bgImg from './assets/GUIf2.png'
import chefeSilva from './assets/GUI2.svg'

function App() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const isDesktopOrLaptop = useMediaQuery({
    query: '(min-width: 480px)'
  })

  const bgFormat = format(isDesktopOrLaptop)




  if (menuOpen) {
    return < Menu menu={setMenuOpen} mediaQuery={bgFormat} />
  } else {
    return (
      <main className='flex h-dvh justify-center items-center bg-gray-100'>
        <div className={`grid grid-cols-3 grid-rows-4 m-px ${bgFormat} overflow-clip`}>

          <img src={bgImg} className={`flex col-span-full row-span-full ${bgFormat}`} />
          <div className='bg-[#7b912d] row-span-full row-start-4 row-end-4 col-start-1 col-end-4 h-7/10 self-end'>

            <div className='flex self-start bg-[#ccc5b0] h-3/10 border-[#bd972e] border-y-4 justify-center'>
              <Button onClick={() => setMenuOpen(true)}></Button>
            </div>

          </div>
          <img src={chefeSilva} className='flex row-start-1 row-end-2 col-start-3 col-end-3 w-25/10 min-h-64 min-w-64 max-w-dvw max-h-dvh justify-self-end' />

        </div>

      </main >
    )
  }
}

function Button({ onClick }: any) {

  return <button type="button" onClick={onClick} className='-mt-6 mb-5 rounded-full shadow-lg border-2 border-[#bee630] hover:border-[#7c9620] bg-radial from-[#bee630] to-[#8db92eff] active:bg-[#7c9620] min-w-40 min-h-20 text-2xl font-mono text-[#fff9e5] font-extrabold text-wrap' ><p>Criar</p> <p>Ementa</p></button >
}

function format(query: boolean) {

  if (query) {
    return ('max-h-[1200px] max-w-[570px] h-[98dvh] w-[47.5dvh] rounded-xl outline-7 outline-[#e2dbc3]')
  } else {
    return ('w-dvw h-dvh max-w-120 max-h-260')
  }

}

export default App
