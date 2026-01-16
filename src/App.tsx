import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./pages/Login/Login" ;
import ProtectedRoute from "./components/ProtectedRoute";
import ResumeForm from "./pages/ResumeForm/ResumeForm";
import ResumePreview from "./pages/ResumePreview/ResumePreview";
import TemplateSelection from "./pages/TemplateSelection/TemplateSelection";
import LoginProtectedRoute from "./components/LoginProtectedRoute";

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginProtectedRoute>
          <Login/>
        </LoginProtectedRoute>} />
        <Route path='/resumeform' element={<ProtectedRoute>
          <ResumeForm/>
        </ProtectedRoute>} />
        <Route path='/resumepreview' element={<ProtectedRoute>
          <ResumePreview/>
        </ProtectedRoute>} />
        <Route path='/templateselection' element={<ProtectedRoute>
          <TemplateSelection/>
        </ProtectedRoute>} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
