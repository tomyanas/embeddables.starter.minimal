import { EmbeddablesProvider } from '@embeddables/core/react'
import { Route, Routes } from 'react-router'

import { embeddablesConfig, modules, publishableKey } from '@/embeddables.ts'
import { ForcePage } from '@/ForcePage.tsx'
import {
  CompaniaPage,
  ContactoHumanoPage,
  DescansoCasaPage,
  DescansoRutinaPage,
  EnergiaPage,
  GraciasPage,
  HogarPage,
  MatchPage,
  NoElegiblePage,
  ReservaPage,
  SalidaPage,
  WelcomePage,
} from '@/funnel/screens.tsx'

export default function App() {
  return (
    <EmbeddablesProvider
      config={embeddablesConfig}
      modules={modules}
      publishableKey={publishableKey}
    >
      <ForcePage />
      <Routes>
        <Route index element={<WelcomePage />} />
        <Route path="quiz/energia" element={<EnergiaPage />} />
        <Route path="quiz/descanso-rutina" element={<DescansoRutinaPage />} />
        <Route path="quiz/hogar" element={<HogarPage />} />
        <Route path="quiz/compania" element={<CompaniaPage />} />
        <Route path="quiz/descanso-casa" element={<DescansoCasaPage />} />
        <Route path="match" element={<MatchPage />} />
        <Route path="reserva" element={<ReservaPage />} />
        <Route path="gracias" element={<GraciasPage />} />
        <Route path="no-elegible" element={<NoElegiblePage />} />
        <Route path="contacto" element={<ContactoHumanoPage />} />
        <Route path="salida" element={<SalidaPage />} />
      </Routes>
    </EmbeddablesProvider>
  )
}
