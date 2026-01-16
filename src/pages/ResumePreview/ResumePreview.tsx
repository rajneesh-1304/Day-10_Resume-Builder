import React from 'react'
import Template from '../../components/TemplateCard/Template'
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import './resumepreview.css'

const ResumePreview = () => {
   const resumeData = useSelector((state: RootState) => state.resume.resumeData);
  return (
    <div className="preview">
      <div className='templ'>
        {/* <div><Template data={resumeData}/></div> */}
      </div>
    </div>
  )
}

export default ResumePreview
