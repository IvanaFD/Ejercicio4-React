import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './pages/Layout'
import Home from './pages/Home'
import BreedList from './pages/BreedList'
import BreedDetail from './pages/BreedDetail'
import NotFound from './pages/NotFound'

function App() {
  
return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
          <Route path="breeds" element={<BreedList />} />
          <Route path="breeds/:id" element={<BreedDetail />} />
          <Route path="*" element={<NotFound />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
