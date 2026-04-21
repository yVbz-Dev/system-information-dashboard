import { useEffect, useState } from 'react'
import './App.css'
import Background from './Components/Background'
import Card from './Components/card'

function App() {
  const [data, setData] = useState(null)
  useEffect(() => {
      const FetchData = async () => {
        const response = await fetch('http://localhost:3333/stats')
        const data = await response.json()
        setData(data)
      }

      FetchData();

      const Interval = setInterval(() => {
        FetchData();
      }, 2000);

      return () => clearInterval(Interval)
    },
  [setData])

  // html (jsx)
  return (
    <>
      <Background></Background>
      <p className='
        font-bold text-5xl text-center mt-10 tracking-tighter
        font-inter text-shadow-[0_0_6px_rgba(255,255,255,0.35)]
        bg-clip-text text-transparent bg-linear-to-b from-white to-white/40
      '
      >Informações do sistema</p>
      <div className='
        flex justify-center items-center flex-col flex-wrap gap-4 mt-10 w-full h-full
      '>
        <Card
          title='Uso da cpu'
          text={data?.cpuUsage ? `${data.cpuUsage.currentLoad.toFixed(1)}%` : "Carregando..."}
        ></Card>
        <Card
          title='Uso da memoria
          '
          text={data?.memory ? `${(data.memory.used / (1024 ** 3)).toFixed(1)}GB 
          / ${(data.memory.total / (1024 ** 3)).toFixed(1)}GB` : "Carregando..."}
        ></Card>
        <Card 
          title='Uso do disco'
          text={data?.disk ? `${(data.disk.used / (1024 ** 3)).toFixed(1)}GB / 
              ${(data.disk.size / (1024 ** 3)).toFixed(1)}GB
          ` : "Carregando..."}
        >
        </Card>
      </div>
      <hr className='
        mt-8
        border-white shadow-[0_0_4px_rgba(255,255,255,0.2)]
      ' />
      <p className='
        font-bold text-5xl text-center mt-10 tracking-tighter font-inter text-shadow-[0_0_6px_rgba(255,255,255,0.2)]
        bg-clip-text text-transparent bg-linear-to-b from-white to-white/40
      '
      >Processos mais usados</p>
      <div className='
        flex justify-center items-center flex-col gap-4 mt-10 w-full h-full pb-15
      '>
        {data?.processes?.map((process) => (
          <Card key={process.name}
              title={process.name ? process.name : "Carregando..."}
              text={process.cpu ? `${process.cpu}% de uso da cpu` : "Carregando..."}
          ></Card>
        ))}
      </div>
    </>
  )
}

export default App
