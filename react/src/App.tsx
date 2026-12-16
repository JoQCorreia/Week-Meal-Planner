import { useState } from 'react'
import './App.css'
import { Menu } from '../components/ui/menu'

function App() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)


  if (menuOpen) {
    return < Menu menu={setMenuOpen} />
  } else {
    return (
      <main className='flex h-dvh justify-center items-center bg-gray-100'>
        <div className='grid grid-cols-3 grid-rows-4 m-px w-dvw h-dvh max-w-120 max-h-260 overflow-clip  rounded-xl outline-7 outline-[#e2dbc3] '>

          <img src="./GUIbg.png" className='flex grow col-span-full row-span-full h-dvh w-dvw max-w-120 max-h-260' />
          <div className='bg-[#7b912d] row-span-full row-start-4 row-end-4 col-start-1 col-end-4 h-7/10 self-end'>

            <div className='flex self-start bg-[#ccc5b0] h-3/10 border-[#bd972e] border-y-4 justify-center'>
              <Button onClick={() => setMenuOpen(true)}></Button>
            </div>

          </div>

        </div>
      </main>
    )
  }
}

function Button({ onClick }: any) {

  return <button type="button" onClick={onClick} className='-mt-6 mb-5 rounded-full shadow-lg border-2 border-[#bee630] hover:border-[#7c9620] bg-radial from-[#bee630] to-[#8db92eff] active:bg-[#7c9620] min-w-40 min-h-20 text-2xl font-mono text-[#fff9e5] font-extrabold text-wrap' ><p>Criar</p> <p>Ementa</p></button >
}


export default App
